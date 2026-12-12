"use client";
import Link from "next/link";
import { paperLabel } from "@/lib/branch/current";

import { GUEST_MAX_QUESTIONS } from "@/store/use-exam-store";
import { SourceMixer, useForgeOk, useSourceMix } from "@/components/exam/source-mixer";
import { useOtherBranchStore } from "@/store/use-other-branch-store";
import { OtherBranchToggle } from "@/components/branch/other-branch-toggle";
import { PaperChip } from "@/components/branch/paper-chip";
import { foreignBranch } from "@/lib/branch/other-branch";
import { getCurrentBranch } from "@/lib/branch/current";
import { assembleBlend, planBlend } from "@/lib/exam/blend-plan";
import { loadForgeQuestions } from "@/lib/forge/forge-question";
import type { RenderableQuestion } from "@/types/question.types";
import { SparkGenerator } from "@/components/exam/spark-generator";
import { ForgeHub } from "@/components/forge/forge-hub";
import { Flashcards } from "@/components/exam/flashcards";
import { Segmented } from "@/components/ui/folder-tabs";
import { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { useRouter, useSearchParams } from "next/navigation";
import { NumberStepper } from "@/components/ui/number-stepper";
import { useDataStore } from "@/store/use-data-store";
import { useExamStore } from "@/store/use-exam-store";
import { useExamRuntimeStore } from "@/store/use-exam-runtime-store";
import { QuestionRepository } from "@/lib/repository/question-repository";
import { ExamType, TestConfig, ExamSessionDraft } from "@/types/exam.types";
import { CustomTestBuilder, CustomTestBuilderHandle } from "@/components/exam/custom-test-builder";
import { Settings, Play, ServerCog, Target, FileText, CheckCircle2, Sparkles, GraduationCap, Anvil, Shuffle, ChevronDown, ChevronUp, ChevronRight, Search, X, ArrowRight , ShieldCheck, Loader2 } from "lucide-react";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { AstNodeRenderer } from "@/components/exam/ast-node-renderer";
import { motion, AnimatePresence } from "motion/react";
import { MathJaxContext } from "better-react-mathjax";
import { useGoalSliderStore, GOAL_SLIDER_DEFAULT_PERCENT } from "@/store/use-goal-slider-store";
import { computeGoalSliderResult, filterOfficialQuestions } from "@/lib/analytics/goal-slider-engine";
import { GoalTagBadge } from "@/components/ui/goal-tag-badge";
import { useAuthStore } from "@/store/use-auth-store";
import { useAuthModalStore } from "@/store/use-auth-modal-store";
import { useToastStore } from "@/store/use-toast-store";
import { VsScreen } from "@/components/battles/vs-screen";
import { DatePicker } from "@/components/ui/date-picker";
import { TimePicker } from "@/components/ui/time-picker";
import { istDateStr } from "@/lib/time/ist";

import { formatNatAnswer } from "@/lib/grading";
const mathJaxConfig = {
  loader: { load: ["input/tex", "output/chtml"] },
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
  },
};


export default function ExamSetupPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [toggleRipple, setToggleRipple] = useState<{ key: number; value: string }>({ key: 0, value: "" });
  const deepLinkAppliedRef = useRef(false);
  const customBuilderRef = useRef<CustomTestBuilderHandle>(null);
  const [customTotal, setCustomTotal] = useState(0);
  const { isInitialized, totalQuestions } = useDataStore();
  // The "other branches' questions" switch changes every pool below, so everything that reads the repository depends on it.
  const includeOther = useOtherBranchStore((st) => st.include);
  const { createDraft, currentDraft } = useExamStore();
  // After the person taps Generate, glide to the blueprint card (it sits below the form on phones).
  const blueprintRef = useRef<HTMLDivElement>(null);
  const scrollToBlueprint = useRef(false);
  useEffect(() => {
    if (!scrollToBlueprint.current || !currentDraft) return;
    scrollToBlueprint.current = false;
    const t = setTimeout(() => blueprintRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    return () => clearTimeout(t);
  }, [currentDraft]);
  const { targetPercent: goalTargetPercent, load: loadGoalSlider } = useGoalSliderStore();
  const guestUser = useAuthStore((s) => s.user);
  const openAuthModal = useAuthModalStore((s) => s.open);

  const [examType, setExamType] = useState<ExamType>("YEAR_PAPER");
  const [sourceMix, setSourceMix] = useSourceMix(searchParams.get("source"));
  // Build a test (all sources) / Questions (Forge, Spark) / Flashcards (all sources). /forge opens Forge questions.
  const [setupView, setSetupView] = useState<"build" | "questions" | "flash">(() => (searchParams.get("source") === "forge" ? "questions" : searchParams.get("view") === "flashcards" ? "flash" : "build"));
  // On a statically built page the query string only arrives after hydration, so apply the deep links (/forge, Flashcards door) here too.
  const deepSource = searchParams.get("source"), deepView = searchParams.get("view");
  useEffect(() => {
    // Runs whenever the link changes (the menu and the hub navigate within this same screen), so Flashcards and Build a test always switch the view.
    if (deepSource === "forge") setSetupView("questions");
    else if (deepView === "flashcards") setSetupView("flash");
    else setSetupView("build");
  }, [deepSource, deepView]);

  const [availablePapers, setAvailablePapers] = useState<string[]>([]);
  const [availableSubjects, setAvailableSubjects] = useState<string[]>([]);
  const [availableTopics, setAvailableTopics] = useState<string[]>([]);
  const [availableSections, setAvailableSections] = useState<string[]>([]);
  // Which subjects belong to each section, so the Subject picker only lists subjects from the chosen Section.
  const [sectionSubjects, setSectionSubjects] = useState<Record<string, string[]>>({});

  const [selectedPaper, setSelectedPaper] = useState<string>("");
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [selectedSection, setSelectedSection] = useState<string>("");
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [maxAvailable, setMaxAvailable] = useState<number>(0);
  const [sourceType, setSourceType] = useState<"standard" | "ai_generated">("standard");
  useEffect(() => {
    if (deepSource === "spark") setSourceType("ai_generated");
    else if (deepSource === "pyq" || deepSource === "mix") { setSourceType("standard"); setSourceMix({ ...sourceMix, mode: deepSource }); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deepSource]);
  const [deploying, setDeploying] = useState(false);
  // Challenging a friend: play now (they get a live prompt if they are on the site) or at a set time (IST).
  const [chWhen, setChWhen] = useState<"now" | "later">("now");
  const [chDate, setChDate] = useState(() => istDateStr());
  const [chTime, setChTime] = useState("20:00");
  const [vs, setVs] = useState<{ done: () => void } | null>(null);

  // Live stats for the selected Official Year Paper — the Volume field only shows for
  // non-YEAR_PAPER modes, so this was the one deployment type with no feedback at all
  // about what "73 questions" actually meant until you'd already generated the blueprint.
  const paperPreviewStats = useMemo(() => {
    if (!isInitialized || examType !== "YEAR_PAPER" || !selectedPaper) return null;
    const questions = QuestionRepository.getPaper(selectedPaper);
    if (questions.length === 0) return null;
    const totalMarks = questions.reduce((sum, q) => sum + q.marks, 0);
    const estimatedMinutes = Math.round(questions.reduce((sum, q) => sum + (q.marks === 2 ? 216 : 108), 0) / 60);
    return { count: questions.length, totalMarks, estimatedMinutes };
  }, [isInitialized, examType, selectedPaper]);

  const [generationTimeMs, setGenerationTimeMs] = useState<number | null>(null);

  // AI-Generated Dashboard specific states
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSubject, setFilterSubject] = useState("ALL");
  const [filterTopic, setFilterTopic] = useState("ALL");
  const [filterDifficulty, setFilterDifficulty] = useState("ALL");
  const [selectedQIds, setSelectedQIds] = useState<Set<string>>(new Set());
  const [testName, setTestName] = useState("");
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const [expandedSetupQId, setExpandedSetupQId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  // Compute AI metrics dynamically
  const [sparkMade, setSparkMade] = useState(0); // bumps after Spark saves a set, to refresh the AI list
  const aiQuestionsList = useMemo(() => {
    if (!isInitialized) return [];
    return QuestionRepository.getAllQuestions().filter(q => (q as any).isAiGenerated === true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInitialized, totalQuestions, sparkMade, includeOther]);
  // Official PYQs for flashcards; the Questions view exists only for Forge and Spark.
  const pyqList = useMemo(() => {
    if (!isInitialized) return [];
    return QuestionRepository.getAllQuestions().filter(q => !(q as any).isAiGenerated);
  }, [isInitialized, totalQuestions, includeOther]);
  // Forge questions released to this account, for Blend (loaded when Blend is chosen).
  const forgeAllowed = useForgeOk();
  const [forgePool, setForgePool] = useState<RenderableQuestion[] | null>(null);
  useEffect(() => {
    if (sourceMix.mode !== "mix" || sourceType !== "standard" || !forgeAllowed || forgePool) return;
    let live = true;
    void loadForgeQuestions().then((qs) => { if (live) setForgePool(qs); });
    return () => { live = false; };
  }, [sourceMix.mode, sourceType, forgeAllowed, forgePool]);
  // Dropdown rows with a count, and how many of them were asked in other branches' papers (the pools already follow the switch).
  const sourcedOption = (bank: RenderableQuestion[], label: string, value: string) => {
    const cur = getCurrentBranch();
    const from = new Map<string, number>();
    for (const q of bank) { const f = foreignBranch(q, cur); if (f) from.set(f.code, (from.get(f.code) ?? 0) + 1); }
    const n = [...from.values()].reduce((a, b) => a + b, 0);
    return { label, value, count: bank.length, subLabel: n ? `${n} from other branches' papers (${[...from.keys()].join(", ")})` : undefined };
  };
  const canBrowse = sourceType === "ai_generated" || sourceMix.mode === "forge";
  // Blend has no flashcards: a Blend test is built, not flipped through, so a stored "flash" view falls back to Build a test.
  const isBlend = sourceType === "standard" && sourceMix.mode === "mix";
  const view: "build" | "questions" | "flash" = isBlend && setupView === "flash" ? "build" : setupView;
  // Blend: the Forge and Spark questions that exist for the chosen subject, topic or section (so "available" is never the whole bank).
  const blendScoped = useMemo(() => {
    const inScope = (q: { subject?: string; topic?: string }) =>
      examType === "SUBJECT_TEST" ? q.subject === selectedSubject
        : examType === "TOPIC_TEST" ? q.topic === selectedTopic && (!selectedSubject || q.subject === selectedSubject)
        : examType === "SECTION_TEST" ? (sectionSubjects[selectedSection] ?? []).includes(q.subject ?? "")
        : true;
    return { forge: forgeAllowed ? (forgePool ?? []).filter(inScope) : [], ai: aiQuestionsList.filter(inScope) };
  }, [examType, selectedSubject, selectedTopic, selectedSection, sectionSubjects, forgePool, forgeAllowed, aiQuestionsList]);
  // An official year paper is the real paper, so it exists only for the GATE PYQs source; Spark, Forge and Blend build by subject, topic, section or custom.
  const pyqOnly = sourceType === "standard" && sourceMix.mode === "pyq";
  // eslint-disable-next-line react-hooks/set-state-in-effect -- leaving the PYQ source moves off the year-paper deployment
  useEffect(() => { if (!pyqOnly && examType === "YEAR_PAPER") setExamType("SUBJECT_TEST"); }, [pyqOnly, examType]);
  // Released Forge questions for this account's paper (null until loaded); Forge tests are taken on the Forge page, not built from PYQs.
  const [forgeCount, setForgeCount] = useState<number | null>(null);
  useEffect(() => {
    if (sourceMix.mode !== "forge" || sourceType !== "standard") return;
    void fetch("/api/forge/items?set=practice", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((j: { items?: unknown[]; locked?: unknown[] } | null) => setForgeCount(j ? (j.items?.length ?? 0) + (j.locked?.length ?? 0) : 0)).catch(() => setForgeCount(0));
  }, [sourceMix.mode, sourceType]);

  const aiSubjects = useMemo(() => {
    return Array.from(new Set(aiQuestionsList.map(q => q.subject).filter(Boolean))).sort();
  }, [aiQuestionsList]);

  const aiTopics = useMemo(() => {
    const list = filterSubject && filterSubject !== "ALL"
      ? aiQuestionsList.filter(q => q.subject === filterSubject)
      : aiQuestionsList;
    return Array.from(new Set(list.map(q => q.topic).filter(Boolean))).sort();
  }, [aiQuestionsList, filterSubject]);

  useEffect(() => {
    loadGoalSlider();
  }, [loadGoalSlider]);

  // Topics currently prioritized by the app-wide Goal Slider (Topbar), so the Topic
  // Spotlight picker below can surface the same recommendation instead of a flat list.
  const isGoalSliderActive = goalTargetPercent < GOAL_SLIDER_DEFAULT_PERCENT;
  // Topic opened from a link (browse, dashboard): kept even if the Focus Target would hide it.
  const deepTopicRef = useRef<string | null>(null);
  const goalSliderResult = useMemo(() => {
    if (!isInitialized || !isGoalSliderActive) return null;
    const officialQuestions = filterOfficialQuestions(QuestionRepository.getAllQuestions());
    return computeGoalSliderResult(officialQuestions, goalTargetPercent);
  }, [isInitialized, isGoalSliderActive, goalTargetPercent, totalQuestions]);

  const goalRecommendedTopics = useMemo(
    () => new Set((goalSliderResult?.includedTopics || []).map((t) => t.topic)),
    [goalSliderResult]
  );

  // Rank of each in-goal topic by importance (0 = most important) — used to order a
  // Focus-Target-scoped test's questions by priority within each difficulty tier.
  const goalTopicPriorityRank = useMemo(() => {
    const rank = new Map<string, number>();
    (goalSliderResult?.includedTopics || []).forEach((t, idx) => rank.set(t.topic, idx));
    return rank;
  }, [goalSliderResult]);

  // Compute dynamic grouped mapped layout tree
  const groupedAIQuestions = useMemo(() => {
    let list = [...aiQuestionsList];
    if (filterSubject && filterSubject !== "ALL") {
      list = list.filter(q => q.subject === filterSubject);
    }
    if (filterTopic && filterTopic !== "ALL") {
      list = list.filter(q => q.topic === filterTopic);
    }
    if (filterDifficulty && filterDifficulty !== "ALL") {
      list = list.filter(q => q.difficulty === filterDifficulty);
    }
    if (searchQuery.trim()) {
      const sQuery = searchQuery.toLowerCase();
      list = list.filter(q => 
        (q.questionTextRaw || "").toLowerCase().includes(sQuery) || 
        (q.topic || "").toLowerCase().includes(sQuery)
      );
    }

    // Group hierarchy: Section -> Subject -> Topic
    const sectionsMap = new Map<string, Map<string, Map<string, typeof aiQuestionsList>>>();
    for (const q of list) {
      const section = q.section || "AI Custom Practice";
      const subject = q.subject || "General Subject";
      const topic = q.topic || "General Topic";

      if (!sectionsMap.has(section)) {
        sectionsMap.set(section, new Map());
      }
      const subjectsMap = sectionsMap.get(section)!;

      if (!subjectsMap.has(subject)) {
        subjectsMap.set(subject, new Map());
      }
      const topicsMap = subjectsMap.get(subject)!;

      if (!topicsMap.has(topic)) {
        topicsMap.set(topic, []);
      }
      topicsMap.get(topic)!.push(q);
    }
    return sectionsMap;
  }, [aiQuestionsList, filterSubject, filterTopic, filterDifficulty, searchQuery]);

  // Helper selectors
  const toggleSelectQuestion = (qId: string) => {
    setSelectedQIds(prev => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  const toggleSelectTopic = (topicName: string, topicQsList: any[]) => {
    setSelectedQIds(prev => {
      const next = new Set(prev);
      const qIds = topicQsList.map(q => q.question_id);
      const allSelected = qIds.every(id => next.has(id));
      if (allSelected) {
        qIds.forEach(id => next.delete(id));
      } else {
        qIds.forEach(id => next.add(id));
      }
      return next;
    });
  };

  const toggleSelectSubject = (subjectName: string, subjectQsList: any[]) => {
    setSelectedQIds(prev => {
      const next = new Set(prev);
      const qIds = subjectQsList.map(q => q.question_id);
      const allSelected = qIds.every(id => next.has(id));
      if (allSelected) {
        qIds.forEach(id => next.delete(id));
      } else {
        qIds.forEach(id => next.add(id));
      }
      return next;
    });
  };

  const toggleSelectSection = (sectionName: string, sectionQsList: any[]) => {
    setSelectedQIds(prev => {
      const next = new Set(prev);
      const qIds = sectionQsList.map(q => q.question_id);
      const allSelected = qIds.every(id => next.has(id));
      if (allSelected) {
        qIds.forEach(id => next.delete(id));
      } else {
        qIds.forEach(id => next.add(id));
      }
      return next;
    });
  };

  const handleStartAITest = async () => {
    if (selectedQIds.size === 0) return;
    const selectedQs = Array.from(selectedQIds)
      .map(id => QuestionRepository.getQuestionById(id))
      .filter(Boolean) as any[];

    const examQuestions = selectedQs.map((q, idx) => ({
      questionId: q.question_id,
      sequence: idx + 1
    }));

    const draft: ExamSessionDraft = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      config: {
        examType: "CUSTOM_TEST",
        isAiGenerated: true,
        questionCount: examQuestions.length,
      },
      questions: examQuestions,
      createdAt: new Date().toISOString()
    };

    // Keep useExamStore's currentDraft in sync too — this is a hand-built draft (an
    // explicit user-picked question list, which ExamBuilder's pool-selection can't express),
    // not one built via createDraft(), so anything still reading useExamStore().currentDraft
    // elsewhere doesn't see a stale/null draft for this session.
    useExamStore.getState().loadDraft(draft.id, draft);
    await useExamRuntimeStore.getState().startSession(draft);
    router.push("/exam/session");
  };

  useEffect(() => {
    if (isInitialized) {
      useDataStore.getState().refreshAIGeneratedQuestions();
    }
  }, [isInitialized, sourceType, includeOther]);

  useEffect(() => {
    if (isInitialized) {
      const repo = QuestionRepository;
      let allQs = repo.getAllQuestions().filter(q => sourceType === "ai_generated" ? (q as any).isAiGenerated === true : !(q as any).isAiGenerated);

      // Focus Target scopes the pickers themselves, not just the resulting counts: at a
      // 5% target only a handful of topics are in-goal, so every Subject / Topic / Section
      // that has nothing in-goal left is dropped from its dropdown entirely instead of
      // being offered and then silently resolving to "Available: 0".
      if (isGoalSliderActive && sourceType === "standard") {
        allQs = allQs.filter(q => goalRecommendedTopics.has(q.topic));
      }

      const papers = Array.from(new Set(allQs.filter(q => !q.origin_branch).map(q => q.year_shift).filter(Boolean)));
      const subjects = Array.from(new Set(allQs.map(q => q.subject).filter(Boolean)));
      const topics = Array.from(new Set(allQs.map(q => q.topic).filter(Boolean)));
      const sections = Array.from(new Set(allQs.map(q => q.section).filter(Boolean)));

      // Newest paper first; forenoon before afternoon within a year.
      const shiftRank = (x: string) => (x === "FN" ? 0 : x === "AN" ? 1 : 2);
      setAvailablePapers(papers.sort((a, b) => {
        const [ya, sa = ""] = a.split("-");
        const [yb, sb = ""] = b.split("-");
        return Number(yb) - Number(ya) || shiftRank(sa) - shiftRank(sb) || a.localeCompare(b);
      }));
      setAvailableSubjects(subjects.sort());
      setAvailableTopics(topics.sort());
      setAvailableSections(sections.sort());
      const bySection: Record<string, Set<string>> = {};
      for (const q of allQs) if (q.section && q.subject) (bySection[q.section] ??= new Set()).add(q.subject);
      setSectionSubjects(Object.fromEntries(Object.entries(bySection).map(([k, v]) => [k, [...v].sort()])));

      // Deep-link from Dashboard's Today's Focus cards (?subject=X or ?topic=Y) — applied
      // once, so it pre-selects the right dropdown instead of silently landing on a blank
      // Setup page. Only consumed on the very first load of this effect.
      const topicParam = !deepLinkAppliedRef.current ? searchParams.get("topic") : null;
      const subjectParam = !deepLinkAppliedRef.current ? searchParams.get("subject") : null;
      deepLinkAppliedRef.current = true;

      const topicOwnerSubject = topicParam ? allQs.find(q => q.topic === topicParam)?.subject : undefined;

      // A topic link must open THAT topic, even when the Focus Target filter would hide it or the
      // topic only exists in the shared pool.
      const topicExists = !!topicParam && (topics.includes(topicParam) || QuestionRepository.getQuestionsByTopic(topicParam).length > 0);
      if (topicParam && topicExists) {
        deepTopicRef.current = topicParam;
        const owner = topicOwnerSubject ?? QuestionRepository.getQuestionsByTopic(topicParam)[0]?.subject ?? subjectParam ?? "";
        if (owner && !subjects.includes(owner)) { subjects.push(owner); setAvailableSubjects([...subjects].sort()); }
        setExamType("TOPIC_TEST");
        setSelectedSubject(owner || (subjects[0] || ""));
        setSelectedTopic(topicParam);
      } else if (subjectParam && subjects.includes(subjectParam)) {
        setExamType("SUBJECT_TEST");
        setSelectedSubject(subjectParam);
        setSelectedTopic(topics.length > 0 ? topics[0] : "");
      } else {
        setSelectedSubject(subjects.length > 0 ? subjects[0] : "");
        setSelectedTopic(topics.length > 0 ? topics[0] : "");
      }

      setSelectedPaper(papers.length > 0 ? papers[0] : "");
      setSelectedSection(sections.length > 0 ? sections[0] : "");
    }
  }, [isInitialized, sourceType, totalQuestions, searchParams, isGoalSliderActive, goalRecommendedTopics, includeOther]);

  useEffect(() => {
    if (isInitialized && selectedSubject && (examType === "TOPIC_TEST" || examType === "SUBJECT_TEST")) {
      const repo = QuestionRepository;
      let allQs = repo.getSubjectBank(selectedSubject).filter(q => sourceType === "ai_generated" ? (q as any).isAiGenerated === true : !(q as any).isAiGenerated);
      // Same Focus Target scoping as the top-level lists — otherwise picking a subject
      // here would repopulate the Topic dropdown with that subject's full topic set and
      // quietly undo the filter.
      if (isGoalSliderActive && sourceType === "standard") {
        allQs = allQs.filter(q => goalRecommendedTopics.has(q.topic));
      }
      const filteredTopics = Array.from(new Set(allQs.map(q => q.topic).filter(Boolean)));

      setAvailableTopics(filteredTopics.sort());
      if (selectedTopic && selectedTopic === deepTopicRef.current) { if (!filteredTopics.includes(selectedTopic)) setAvailableTopics([...filteredTopics, selectedTopic].sort()); }
      else if (filteredTopics.length > 0 && !filteredTopics.includes(selectedTopic)) setSelectedTopic(filteredTopics[0]);
    }
  }, [selectedSubject, isInitialized, examType, selectedTopic, sourceType, isGoalSliderActive, goalRecommendedTopics, includeOther]);

  // If the chosen subject isn't in the chosen section (for example after a deep link), move the Section to the subject's own.
  useEffect(() => {
    if (examType !== "SUBJECT_TEST" && examType !== "TOPIC_TEST") return;
    if (!selectedSubject || (sectionSubjects[selectedSection] ?? []).includes(selectedSubject)) return;
    const owner = Object.keys(sectionSubjects).find((sec) => sectionSubjects[sec].includes(selectedSubject));
    if (owner) setSelectedSection(owner);
  }, [examType, selectedSubject, selectedSection, sectionSubjects]);

  useEffect(() => {
    if (isInitialized) {
      const repo = QuestionRepository;
      let count = 0;
      const focusFilterActive = isGoalSliderActive && sourceType === "standard" &&
        (examType === "SUBJECT_TEST" || examType === "SECTION_TEST" || examType === "CUSTOM_TEST" || (examType === "TOPIC_TEST" && selectedTopic !== deepTopicRef.current));
      const applyFocusFilter = (qs: any[]) =>
        focusFilterActive ? qs.filter((q: any) => goalRecommendedTopics.has(q.topic)) : qs;

      if (examType === "SUBJECT_TEST" && selectedSubject) {
        count = applyFocusFilter(repo.getSubjectBank(selectedSubject).filter(q => sourceType === "ai_generated" ? (q as any).isAiGenerated === true : !(q as any).isAiGenerated)).length;
      } else if (examType === "TOPIC_TEST" && selectedTopic) {
        count = applyFocusFilter(repo.getQuestionsByTopic(selectedTopic).filter(q => sourceType === "ai_generated" ? (q as any).isAiGenerated === true : !(q as any).isAiGenerated)).length;
      } else if (examType === "SECTION_TEST" && selectedSection) {
        count = applyFocusFilter(repo.getQuestionsBySection(selectedSection).filter(q => sourceType === "ai_generated" ? (q as any).isAiGenerated === true : !(q as any).isAiGenerated)).length;
      }
      setMaxAvailable(count);
      // Default Volume to the full available pool whenever the scope changes (subject/topic/
      // section switch) — the student can still dial it down manually afterward.
      if (count > 0) {
        setQuestionCount(count);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examType, selectedSubject, selectedTopic, selectedSection, isInitialized, sourceType, isGoalSliderActive, goalRecommendedTopics, includeOther]);

  // Easy -> Medium -> Hard, so a Focus-Target-scoped test warms up before getting harder.
  const DIFFICULTY_RANK: Record<string, number> = { Easy: 0, Moderate: 1, Medium: 1, Hard: 2 };

  const handleGenerate = () => {
    // Master plan Module 4D: full mock exams (a complete, timed, official-paper replica)
    // are the one deployment type reserved for signed-in students — everything else
    // (Section/Subject/Topic Sprint, Custom) stays open as the guest's "capped sample
    // set" of practice. Gated only at the moment they actually try to generate one
    // ("never a wall on arrival") — a guest can still browse the dropdown, pick a year,
    // and see the stats/preview freely before hitting this.
    if (examType === "YEAR_PAPER" && !guestUser) {
      useToastStore.getState().show("Sign in to start a full mock exam and save your results.", "info");
      openAuthModal("login");
      return;
    }

    const config: TestConfig = {
      examType,
      isAiGenerated: sourceType === "ai_generated"
    };

    if (examType === "YEAR_PAPER") {
      config.yearShift = selectedPaper;
    } else if (examType === "SUBJECT_TEST") {
      config.subject = selectedSubject;
      config.questionCount = questionCount;
    } else if (examType === "TOPIC_TEST") {
      config.subject = selectedSubject;
      config.topics = [selectedTopic];
      config.questionCount = questionCount;
    } else if (examType === "SECTION_TEST") {
      config.section = selectedSection;
      config.questionCount = questionCount;
    } else if (examType === "CUSTOM_TEST") {
      config.questionCount = questionCount;
    }

    const start = performance.now();

    // When Focus Target is active, every deployment type except YEAR_PAPER respects it:
    // restrict the pool to in-goal topics and order questions easy -> medium -> hard (within
    // a tier, higher-priority topics first) instead of a random shuffle. Only YEAR_PAPER is
    // excluded, since it must stay a true, unmodified replica of that year's real exam.
    // TOPIC_TEST is included now that the Topic picker itself only offers in-goal topics —
    // the old worry (a hand-picked out-of-goal topic filtering down to an empty pool) can no
    // longer happen.
    const applyFocusTarget = isGoalSliderActive && sourceType === "standard" &&
      (examType === "SUBJECT_TEST" || examType === "SECTION_TEST" || examType === "CUSTOM_TEST" || (examType === "TOPIC_TEST" && selectedTopic !== deepTopicRef.current));

    if (applyFocusTarget) {
      let pool = examType === "SUBJECT_TEST"
        ? QuestionRepository.getSubjectBank(selectedSubject)
        : examType === "SECTION_TEST"
          ? QuestionRepository.getQuestionsBySection(selectedSection)
          : examType === "TOPIC_TEST"
            ? QuestionRepository.getQuestionsByTopic(selectedTopic)
            : QuestionRepository.getAllQuestions();
      pool = pool.filter(q => !(q as any).isAiGenerated);
      pool = pool.filter(q => goalRecommendedTopics.has(q.topic));

      const sorted = [...pool].sort((a, b) => {
        const diffDelta = (DIFFICULTY_RANK[a.difficulty] ?? 1) - (DIFFICULTY_RANK[b.difficulty] ?? 1);
        if (diffDelta !== 0) return diffDelta;
        const rankA = goalTopicPriorityRank.get(a.topic) ?? 999;
        const rankB = goalTopicPriorityRank.get(b.topic) ?? 999;
        return rankA - rankB;
      });

      const finalCount = Math.min(questionCount, sorted.length);
      const selected = sorted.slice(0, finalCount);
      const draft: ExamSessionDraft = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        config: {
          ...config,
          questionCount: finalCount,
          topics: Array.from(new Set(selected.map(q => q.topic))),
          goalTag: goalSliderResult ? {
            targetPercent: goalTargetPercent,
            topicsCount: goalSliderResult.includedTopics.length,
            totalTopics: goalSliderResult.totalTopics,
            marksCaptured: goalSliderResult.marksCaptured,
          } : undefined,
        },
        questions: selected.map((q, idx) => ({ questionId: q.question_id, sequence: idx + 1 })),
        createdAt: new Date().toISOString(),
      };
      useExamStore.getState().loadDraft(draft.id, draft);
    } else {
      createDraft(config);
    }

    // Blend: lay the draft out as PYQs, Forge and Spark by the shares, limited to what exists for this subject, topic or section.
    // Shortfalls are filled with PYQs (see lib/exam/blend-plan.ts, tested by scripts/test-blend.ts).
    if (isBlend && examType !== "YEAR_PAPER") {
      const d = useExamStore.getState().currentDraft;
      if (d && d.questions.length) {
        const plan = planBlend({ total: d.questions.length, forgePct: sourceMix.forgePct, aiPct: sourceMix.aiPct, avail: { pyq: d.questions.length, forge: blendScoped.forge.length, ai: blendScoped.ai.length }, forgeOk: forgeAllowed });
        let seed = 0; for (const ch of d.id) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
        const mix = <T,>(a: T[]) => { const r = [...a]; for (let k = r.length - 1; k > 0; k--) { seed = (seed * 1664525 + 1013904223) >>> 0; const m = seed % (k + 1); [r[k], r[m]] = [r[m], r[k]]; } return r; };
        const forgeQs = mix(blendScoped.forge).slice(0, plan.forge);
        const aiQs = mix(blendScoped.ai).slice(0, plan.ai);
        forgeQs.forEach((q) => QuestionRepository.registerForgeQuestion(q));
        const ids = assembleBlend(d.questions.map((q) => q.questionId), forgeQs.map((q) => q.question_id), aiQs.map((q) => q.question_id), plan);
        const blended: ExamSessionDraft = { ...d, config: { ...d.config, questionCount: ids.length }, questions: ids.map((questionId, k) => ({ questionId, sequence: k + 1 })) };
        useExamStore.getState().loadDraft(blended.id, blended);
      }
    }

    setGenerationTimeMs(performance.now() - start);
  };

  // Compute specific blueprint statistics from actual selected questions
  const draftStats = useMemo(() => {
    if (!currentDraft) return null;
    
    let totalMarks = 0;
    const diffs: Record<string, number> = { Easy: 0, Medium: 0, Hard: 0 };
    const types: Record<string, number> = { MCQ: 0, MSQ: 0, NAT: 0 };
    const sections = new Set<string>();
    const subjects = new Set<string>();
    const topics = new Set<string>();
    
    currentDraft.questions.forEach((q) => {
      const qData = QuestionRepository.getQuestionById(q.questionId);
      if (qData) {
        totalMarks += (qData.marks || 1);
        diffs[qData.difficulty || 'Medium'] = (diffs[qData.difficulty || 'Medium'] || 0) + 1;
        types[qData.question_type || 'MCQ'] = (types[qData.question_type || 'MCQ'] || 0) + 1;
        if (qData.section) sections.add(qData.section);
        if (qData.subject) subjects.add(qData.subject);
        if (qData.topic) topics.add(qData.topic);
      }
    });

    return {
      totalMarks,
      diffs,
      types,
      sections: sections.size,
      subjects: subjects.size,
      topics: topics.size,
      estimatedMinutes: Math.round((totalMarks * 108) / 60) // same rule as the exam timer: GATE pacing, 180 min per 100 marks
    };
  }, [currentDraft]);

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <ServerCog className="w-12 h-12 text-indigo-500 animate-spin-slow" />
          <div className="text-indigo-600 dark:text-indigo-400 font-bold tracking-normal">
            Initializing Engine
          </div>
        </div>
      </div>
    );
  }


  return (
    <MathJaxContext config={mathJaxConfig}>
    <div className="w-full h-full flex justify-center" data-fill-height>
      <div className="w-full h-full min-h-0 flex flex-col gap-3">

        <motion.div
          initial={{ opacity: 0, y: 72 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="shrink-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-[var(--border)] pb-2.5"
        >
          <div className="flex flex-wrap items-center gap-3 max-sm:w-full">
            <div className="p-2.5 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-xl">
               <Settings className="w-5 h-5" />
            </div>
            <div>
               <h1 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight">{searchParams.get("challenge") === "1" ? "New challenge" : "Configuration Engine"}</h1>
               <p className="text-sm font-medium text-[var(--text-secondary)]">{searchParams.get("challenge") === "1" ? "Build any test, take it, then send the same questions to friends as a challenge." : "Design your perfect test environment."}</p>
            </div>
            {/* View: Build a test (all sources) / Forge or Spark questions / Flashcards (all sources). */}
            <div className="mt-3 w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-0 sm:ml-2 sm:w-auto sm:shrink-0 sm:overflow-visible">
              <Segmented label="View" value={canBrowse ? view : view === "questions" ? "build" : view}
            onChange={setSetupView}
            options={[
              { id: "build", label: "Build a test" },
              ...(canBrowse ? [{ id: "questions" as const, label: sourceType === "ai_generated" ? "Spark questions" : "Forge questions" }] : []),
              ...(isBlend ? [] : [{ id: "flash" as const, label: "Flashcards" }]),
            ]} />
            </div>
          </div>

          {view !== "flash" && <div className="flex flex-wrap items-center justify-end gap-3"><OtherBranchToggle compact /></div>}

          {/* Source toggle: comet border, a gradient pill that springs between the
              options with a recurring light sweep, a ripple on click, and icons that
              pop when their option becomes active. */}
          <div role="tablist" aria-label="Question source" className="relative flex flex-wrap gap-1 rounded-2xl border border-[var(--border)] bg-[var(--tint-lilac)] p-1">
            {/* Four ways to fill a test, in this order: official PYQs, Forge, Spark (AI-made, generate here), Blend (all three by share). */}
            {([
              { value: "standard", mode: "pyq", key: "pyq", label: "GATE PYQs", icon: GraduationCap, tint: "sky" },
              { value: "standard", mode: "forge", key: "forge", label: "Forge", icon: Anvil, tint: "peach" },
              { value: "ai_generated", mode: null, key: "ai", label: "Spark", icon: Sparkles, tint: "butter" },
              { value: "standard", mode: "mix", key: "mix", label: "Blend", icon: Shuffle, tint: "mint" },
            ] as const).map((opt) => {
              const active = opt.value === "ai_generated" ? sourceType === "ai_generated" : sourceType === "standard" && sourceMix.mode === opt.mode;
              return (
                <motion.button
                  key={opt.key}
                  role="tab"
                  aria-selected={active}
                  whileTap={{ scale: 0.95 }}
                  style={{ color: active ? "#fff" : undefined }}
                  onClick={() => { setSourceType(opt.value); if (opt.mode) setSourceMix({ ...sourceMix, mode: opt.mode }); setToggleRipple((r) => ({ key: r.key + 1, value: opt.value })); }}
                  className={`group relative z-10 flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold rounded-xl transition-colors duration-300 cursor-pointer overflow-hidden ${
                    active ? "text-[var(--text-primary)] font-bold" : "text-[var(--text-secondary)] hover:bg-[var(--surface)]/50"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="setup-source-pill"
                      className="absolute inset-0 rounded-[13px] -z-10 shadow-[0_6px_14px_-8px_rgba(12,34,75,.45)] overflow-hidden" style={{ background: `var(--tint-${opt.tint}-ink)` }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <AnimatePresence>
                    {active && toggleRipple.value === opt.value && toggleRipple.key > 0 && (
                      <motion.span
                        key={toggleRipple.key}
                        aria-hidden="true"
                        initial={{ scale: 0, opacity: 0.5 }}
                        animate={{ scale: 3, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="absolute left-1/2 top-1/2 -ml-6 -mt-6 w-12 h-12 rounded-full bg-white/50 pointer-events-none -z-0"
                      />
                    )}
                  </AnimatePresence>
                  <motion.span
                    animate={active ? { rotate: [0, -14, 10, 0], scale: [1, 1.25, 1] } : { rotate: 0, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative flex group-hover:-translate-y-px transition-transform"
                  >
                    <opt.icon className="w-4 h-4" />
                  </motion.span>
                  <span className="relative whitespace-nowrap">{opt.label}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>


        {view === "flash" ? (
          <div className="flash-area flex-1 min-h-0 overflow-y-auto custom-scrollbar pb-12">
            <Flashcards source={sourceType === "ai_generated" ? "ai" : sourceMix.mode} pyq={pyqList} ai={aiQuestionsList} />
          </div>
        ) : sourceType === "ai_generated" && view === "questions" ? (
          <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar space-y-6 -mx-4 px-4 pt-1 pb-12">
            <SparkGenerator onMade={(n) => setSparkMade((x) => x + n)} />
            <div className="card-glass rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1 flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={testName}
                    onChange={(e) => setTestName(e.target.value)}
                    placeholder="Enter custom test name (e.g. AI Practice Session #1)"
                    className="px-4 py-3 bg-[var(--surface-secondary)] border border-[var(--border)] rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-[var(--text-primary)] flex-1 min-w-[200px]"
                  />
                  
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by keyword or topic..."
                      className="pl-10 pr-4 py-3 w-full bg-[var(--surface-secondary)] border border-[var(--border)] rounded-xl text-xs font-semibold text-[var(--text-primary)] search-input"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-3 w-5 h-5 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer bg-transparent border-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

              </div>

              <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[var(--border-subtle)]">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black tracking-normal text-[var(--text-muted)]">Subject:</span>
                  <CustomDropdown
                    value={filterSubject}
                    onChange={(val) => {
                      setFilterSubject(val);
                      setFilterTopic("ALL");
                    }}
                    options={[{ label: "All Subjects", value: "ALL" }, ...aiSubjects.map(s => ({ label: s, value: s }))]}
                    className="w-40 text-xs font-bold"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-black tracking-normal text-[var(--text-muted)]">Topic:</span>
                  <CustomDropdown
                    value={filterTopic}
                    onChange={setFilterTopic}
                    options={[{ label: "All Topics", value: "ALL" }, ...aiTopics.map(t => ({ label: t, value: t }))]}
                    className="w-44 text-xs font-bold"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-black tracking-normal text-[var(--text-muted)]">Difficulty:</span>
                  <CustomDropdown
                    value={filterDifficulty}
                    onChange={setFilterDifficulty}
                    options={[
                      { label: "All Difficulties", value: "ALL" },
                      { label: "Easy", value: "Easy" },
                      { label: "Medium", value: "Medium" },
                      { label: "Hard", value: "Hard" }
                    ]}
                    className="w-40 text-xs font-bold"
                  />
                </div>
              </div>
            </div>

            {groupedAIQuestions.size === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 card-glass rounded-3xl text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-extrabold text-base text-[var(--text-primary)]">No AI practice questions found</h3>
                  <p className="text-xs text-[var(--text-muted)] max-w-md font-semibold leading-relaxed">
                    {aiQuestionsList.length === 0 
                      ? 'Visit the AI Tutor workspace, select any question, click "Generate Set" to compile custom practice questions!'
                      : 'No generated questions match your active filter settings. Try relaxing your filters or search query!'}
                  </p>
                </div>
                <button
                  onClick={() => router.push("/ai-tutor")}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black tracking-normal transition cursor-pointer shadow-md"
                >
                  Go to AI Tutor Workspace
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {Array.from(groupedAIQuestions.entries()).map(([sectionName, subjectsMap], sectionIdx) => {
                  const sectionQs: any[] = [];
                  subjectsMap.forEach(topicsMap => {
                    topicsMap.forEach(qs => sectionQs.push(...qs));
                  });

                  const isAllSectionSelected = sectionQs.every(q => selectedQIds.has(q.question_id));
                  const isSomeSectionSelected = sectionQs.some(q => selectedQIds.has(q.question_id)) && !isAllSectionSelected;

                  return (
                    <motion.div
                      key={sectionName}
                      initial={{ opacity: 0, y: 72 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                      className="card-glass rounded-2xl p-6 shadow-sm space-y-4"
                    >
                      <div className="flex justify-between items-center border-b border-[var(--border-subtle)] pb-3 bg-[var(--surface-secondary)]/10 px-3 py-2 rounded-xl">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => toggleSelectSection(sectionName, sectionQs)}
                            className={`w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition ${
                              isAllSectionSelected 
                                ? "bg-indigo-600 border-indigo-600 text-white" 
                                : isSomeSectionSelected 
                                  ? "bg-indigo-600/30 border-indigo-600 text-indigo-600" 
                                  : "border-[var(--border-strong)] hover:bg-[var(--surface-secondary)] bg-[var(--surface)]"
                            }`}
                          >
                            {isAllSectionSelected && <span className="text-[10px] font-black leading-none">✓</span>}
                            {isSomeSectionSelected && <span className="text-[10px] font-black leading-none">-</span>}
                          </button>
                          <h2 className="text-sm font-extrabold text-[var(--text-primary)] tracking-normal">{sectionName}</h2>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 bg-[var(--surface-secondary)] border border-[var(--border-subtle)] text-[var(--text-muted)] font-black rounded-lg">
                          {sectionQs.length} Questions
                        </span>
                      </div>

                      <div className="space-y-4 pl-4 border-l border-[var(--border-subtle)]/60">
                        {Array.from(subjectsMap.entries()).map(([subjectName, topicsMap]) => {
                          const subjectQs: any[] = [];
                          topicsMap.forEach(qs => subjectQs.push(...qs));

                          const isAllSubjectSelected = subjectQs.every(q => selectedQIds.has(q.question_id));
                          const isSomeSubjectSelected = subjectQs.some(q => selectedQIds.has(q.question_id)) && !isAllSubjectSelected;

                          return (
                            <div key={subjectName} className="space-y-3">
                              <div className="flex justify-between items-center bg-[var(--surface-secondary)]/30 border border-[var(--border-subtle)]/40 p-3 rounded-xl">
                                <div className="flex items-center gap-3">
                                  <button
                                    type="button"
                                    onClick={() => toggleSelectSubject(subjectName, subjectQs)}
                                    className={`w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition ${
                                      isAllSubjectSelected 
                                        ? "bg-indigo-600 border-indigo-600 text-white" 
                                        : isSomeSubjectSelected 
                                          ? "bg-indigo-600/30 border-indigo-600 text-indigo-600" 
                                          : "border-[var(--border-strong)] hover:bg-[var(--surface-secondary)] bg-[var(--surface)]"
                                    }`}
                                  >
                                    {isAllSubjectSelected && <span className="text-[10px] font-black leading-none">✓</span>}
                                    {isSomeSubjectSelected && <span className="text-[10px] font-black leading-none">-</span>}
                                  </button>
                                  <h3 className="text-xs font-extrabold text-[var(--text-primary)]">{subjectName}</h3>
                                </div>
                                <span className="text-[9px] px-2 py-0.5 bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] font-bold rounded">
                                  {subjectQs.length} Qs
                                </span>
                              </div>

                              <div className="space-y-3 pl-4 border-l border-[var(--border-subtle)]/40">
                                {Array.from(topicsMap.entries()).map(([topicName, questionsList]) => {
                                  const isAllTopicSelected = questionsList.every(q => selectedQIds.has(q.question_id));
                                  const isSomeTopicSelected = questionsList.some(q => selectedQIds.has(q.question_id)) && !isAllTopicSelected;
                                  const groupKey = `${sectionName}_${subjectName}_${topicName}`;
                                  const isGroupCollapsed = expandedGroups[groupKey] === false;

                                  return (
                                    <div key={topicName} className="border border-[var(--border-subtle)]/30 rounded-xl overflow-hidden">
                                      <div className="flex justify-between items-center bg-[var(--surface-secondary)]/10 p-2.5 border-b border-[var(--border-subtle)]/20">
                                        <div className="flex items-center gap-2.5">
                                          <button
                                            type="button"
                                            onClick={() => toggleSelectTopic(topicName, questionsList)}
                                            className={`w-3.5 h-3.5 rounded border flex items-center justify-center cursor-pointer transition ${
                                              isAllTopicSelected 
                                                ? "bg-indigo-600 border-indigo-600 text-white" 
                                                : isSomeTopicSelected 
                                                  ? "bg-indigo-600/30 border-indigo-600 text-indigo-600" 
                                                  : "border-[var(--border-strong)] hover:bg-[var(--surface-secondary)] bg-[var(--surface)]"
                                            }`}
                                          >
                                            {isAllTopicSelected && <span className="text-[9px] font-black leading-none">✓</span>}
                                            {isSomeTopicSelected && <span className="text-[9px] font-black leading-none">-</span>}
                                          </button>
                                          <span className="text-[11px] font-bold text-[var(--text-secondary)]">{topicName}</span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                          <span className="text-[9px] text-[var(--text-muted)] font-bold">{questionsList.length} items</span>
                                          <button
                                            type="button"
                                            onClick={() => setExpandedGroups(prev => ({ ...prev, [groupKey]: !isGroupCollapsed }))}
                                            className="p-1 hover:bg-[var(--surface-secondary)] rounded cursor-pointer text-[var(--text-muted)] hover:text-[var(--text-primary)] transition"
                                          >
                                            {isGroupCollapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
                                          </button>
                                        </div>
                                      </div>

                                      {!isGroupCollapsed && (
                                        <div className="divide-y divide-[var(--border-subtle)]/20">
                                          {questionsList.map((q) => {
                                            const isSelected = selectedQIds.has(q.question_id);
                                            const isQExpanded = expandedSetupQId === q.question_id;

                                            return (
                                              <div key={q.question_id} className="p-3 bg-[var(--surface)] hover:bg-[var(--surface-secondary)]/10 transition-colors">
                                                <div className="flex items-center justify-between gap-3">
                                                  <div className="flex items-center gap-3 flex-1 min-w-0">
                                                    <button
                                                      type="button"
                                                      onClick={() => toggleSelectQuestion(q.question_id)}
                                                      className={`w-3.5 h-3.5 rounded border flex items-center justify-center cursor-pointer transition ${
                                                        isSelected 
                                                          ? "bg-indigo-600 border-indigo-600 text-white" 
                                                          : "border-[var(--border-strong)] bg-[var(--surface)]"
                                                      }`}
                                                    >
                                                      {isSelected && <span className="text-[9px] font-black leading-none">✓</span>}
                                                    </button>
                                                    
                                                    <button
                                                      type="button"
                                                      onClick={() => setExpandedSetupQId(isQExpanded ? null : q.question_id)}
                                                      className="flex-1 text-left flex items-center justify-between min-w-0 group cursor-pointer"
                                                    >
                                                      <div className="min-w-0 flex-1">
                                                        <div className="flex items-center gap-2">
                                                          <span className="text-[9px] font-black text-indigo-500 uppercase font-num tracking-wider">Q{q.question_no}</span>
                                                          <span className="text-[9px] px-1.5 py-0.5 bg-[var(--surface-secondary)] text-[var(--text-muted)] font-black uppercase rounded-md">{q.question_type}</span>
                                                          <PaperChip q={q} />
                                                          <span className={`text-[9px] px-1.5 py-0.5 font-bold uppercase rounded-md ${
                                                            q.difficulty === "Hard" 
                                                              ? "bg-rose-500/10 text-rose-500" 
                                                              : q.difficulty === "Moderate" 
                                                                ? "bg-amber-500/10 text-amber-500" 
                                                                : "bg-emerald-500/10 text-emerald-500"
                                                          }`}>{q.difficulty}</span>
                                                          <span className="text-[9px] text-[var(--text-muted)] font-bold">{q.marks} Mark{q.marks !== 1 && "s"}</span>
                                                        </div>
                                                        <p className="text-xs font-semibold text-[var(--text-secondary)] mt-1 truncate leading-relaxed group-hover:text-[var(--text-primary)] transition-colors">
                                                          {q.questionTextRaw}
                                                        </p>
                                                      </div>
                                                      <span className="text-[var(--text-muted)] ml-2 shrink-0 group-hover:text-[var(--text-primary)] transition-colors">
                                                        {isQExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                                                      </span>
                                                    </button>
                                                  </div>
                                                </div>

                                                <AnimatePresence initial={false}>
                                                {isQExpanded && (
                                                  <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="overflow-hidden"
                                                  >
                                                  <div className="mt-3.5 pl-6 border-l-2 border-indigo-500 space-y-4 text-xs font-medium text-[var(--text-secondary)]">
                                                    <div className="p-3.5 bg-[var(--surface-secondary)]/30 border border-[var(--border-subtle)] rounded-xl leading-relaxed whitespace-pre-wrap">
                                                      <AstNodeRenderer nodes={q.contentAst || []} />
                                                    </div>

                                                    {q.options && q.options.length > 0 && (
                                                      <div className="space-y-2">
                                                        <span className="text-xs font-black tracking-normal text-[var(--text-muted)] block">Option list</span>
                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                                          {q.options.map((opt: any) => {
                                                            const isOptCorrect = !!opt.is_correct;
                                                            return (
                                                              <div 
                                                                key={opt.option_id}
                                                                className={`p-3 border rounded-xl flex items-start gap-2.5 ${
                                                                  isOptCorrect 
                                                                    ? "bg-green-500/5 border-green-500/20 text-green-700 dark:text-green-400 font-bold" 
                                                                    : "bg-[var(--surface-secondary)]/20 border-[var(--border-subtle)]/40 text-[var(--text-secondary)]"
                                                                }`}
                                                              >
                                                                <span className="font-extrabold shrink-0">{opt.option_id}.</span>
                                                                <div className="flex-1 overflow-hidden">
                                                                  <AstNodeRenderer nodes={opt.contentAst || []} />
                                                                </div>
                                                              </div>
                                                            );
                                                          })}
                                                        </div>
                                                      </div>
                                                    )}

                                                    {q.nat_answer_range && (
                                                      <div className="p-3 bg-green-500/5 border border-green-500/20 rounded-xl text-green-700 dark:text-green-400 font-bold flex justify-between max-w-sm">
                                                        <span className="text-xs font-black tracking-normal text-[var(--text-muted)]">Correct answer range</span>
                                                        <span className="font-num">{formatNatAnswer(q.nat_answer_range)}</span>
                                                      </div>
                                                    )}
                                                  </div>
                                                  </motion.div>
                                                )}
                                                </AnimatePresence>
                                              </div>
                                            );
                                          })}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Persistent floating action bar — keeps the selection count and Start Test
                action visible while scrolling through a long section/subject/topic list,
                instead of only living in the top toolbar where it scrolled out of view. */}
            {mounted && createPortal(
              <AnimatePresence>
                {selectedQIds.size > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 40 }}
                    transition={{ duration: 0.2 }}
                    className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 px-5 py-3.5 bg-[var(--surface)] border border-[var(--border)] rounded-2xl shadow-2xl"
                  >
                    <div>
                      <span className="text-[9px] font-black uppercase text-[var(--text-muted)] block tracking-wide">Selected</span>
                      <span className="text-lg font-black text-indigo-500 font-num leading-none">{selectedQIds.size}</span>
                    </div>
                    <button
                      onClick={() => setSelectedQIds(new Set())}
                      className="px-3 py-2 text-xs font-black tracking-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-secondary)] rounded-lg transition cursor-pointer"
                    >
                      Clear
                    </button>
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={handleStartAITest}
                      className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black tracking-normal transition cursor-pointer shadow-md shadow-emerald-600/20"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Start Test</span>
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>,
              document.body
            )}
          </div>
        ) : sourceType === "standard" && sourceMix.mode === "forge" && view === "questions" ? (
          // Forge source: the Forge hub (Daily Forge, Practice, Forge Mocks, Bookmarks) lives here.
          <div className="forge-fill flex-1 min-h-0"><ForgeHub /></div>
        ) : (
          <div className="w-full flex-1 min-h-0 flex flex-col lg:flex-row gap-5">
            <div className="flex-1 min-h-0 flex flex-col card-glass rounded-2xl shadow-sm relative overflow-hidden">
              {/* This header used to be `sticky top-0` inside the same scrolling element
                  as the content below it — which meant the scrollbar (styled to be
                  visible while active) was still owned by that same element, so its
                  thumb rendered right through/behind this bar as if it started at the
                  very top. Same fix as the topbar/main scroll split in client-layout.tsx:
                  the header is now a real, non-scrolling flex child, and only the
                  content below it (a separate div) owns the scroll — so the scrollbar's
                  box can never extend up into this region no matter how it's styled.
                  Bleeds to the card's edges (negative margins cancel the card's own
                  padding) and carries its own glass background + blur + shadow, matching
                  the topbar's treatment, so it reads as a deliberate floating bar rather
                  than bare buttons with nothing behind them. "Generate" now sits beside
                  the dropdown for every deployment type, not just Custom — a fixed-width
                  dropdown plus a flex-1 button means the button fills the rest of the
                  row's width instead of leaving dead space next to it. The invisible
                  spacer label above the button exists purely so its top edge lines up
                  with the dropdown's top edge (matching the real "Deployment Type"
                  label's height+margin exactly) — items-end then aligns both controls'
                  bottom edges too, so the whole row reads as one deliberate unit instead
                  of two mismatched pieces. */}
              <div className="shrink-0 z-10 px-5 md:px-6 pt-5 md:pt-6 pb-4 bg-[var(--surface)]/85 backdrop-blur-xl border-b border-[var(--border-subtle)] shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-end gap-3">
                  <div className="w-full sm:w-64 shrink-0">
                    <label className="block text-sm font-bold text-[var(--text-secondary)] mb-2">
                      Deployment Type
                    </label>
                    <CustomDropdown
                      value={examType}
                      onChange={(val) => setExamType(val as ExamType)}
                      options={[
                        ...(pyqOnly ? [{ label: "Official Year Paper", value: "YEAR_PAPER" }] : []),
                        { label: "Section Sprint", value: "SECTION_TEST" },
                        { label: "Subject Mastery", value: "SUBJECT_TEST" },
                        { label: "Topic Spotlight", value: "TOPIC_TEST" },
                        { label: "Custom Advanced Generator", value: "CUSTOM_TEST" }
                      ]}
                      className="w-full text-sm font-medium"
                    />
                  </div>
                  {/* Sized to its label and pinned to the right of the row (full width
                      only on phones) — stretched across the whole row it read as a
                      banner rather than a button. */}
                  <div className="sm:ml-auto flex flex-col">
                    <span aria-hidden="true" className="hidden sm:block text-sm font-bold mb-2 opacity-0 select-none">·</span>
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      whileHover={{ y: -1 }}
                      onClick={() => { scrollToBlueprint.current = true; if (examType === "CUSTOM_TEST") customBuilderRef.current?.generate(); else handleGenerate(); }}
                      className="btn-main w-full sm:w-auto justify-center flex items-center justify-center gap-2.5 cursor-pointer border-0 whitespace-nowrap"
                    >
                      {/* light sweep on hover */}
                      
                      <Sparkles className="relative w-4 h-4" />
                      <span className="relative">
                        {examType === "CUSTOM_TEST" ? <>Generate custom draft <span className="font-num opacity-80">· {customTotal} Qs</span></> : "Generate blueprint"}
                      </span>
                      <span className="relative flex items-center justify-center w-6 h-6 rounded-lg bg-white/15 transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </motion.button>
                  </div>
                </div>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
              {sourceType === "standard" && sourceMix.mode === "forge" && (
                <div className="mx-5 md:mx-6 mt-4 rounded-2xl bg-[var(--surface)] p-5">
                  <p className="font-display text-lg font-extrabold text-[var(--text-primary)]">{forgeCount === null ? "Checking Forge…" : forgeCount > 0 ? `${forgeCount} Forge questions ready for GATE ${paperLabel()}` : `Forge for GATE ${paperLabel()} isn't out yet`}</p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{forgeCount ? "Forge questions are original, not past papers, and are practised and marked on the Forge page with their worked solutions and traps." : "Forge is live for GATE CS first. Your paper is next; until then, build tests from GATE PYQs or generate Spark questions."}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {forgeCount ? <Link href="/forge" className="btn-main">Practise Forge</Link> : null}
                    <button type="button" onClick={() => setSourceMix({ ...sourceMix, mode: "pyq" })} className="pill-soft">Use GATE PYQs</button>
                  </div>
                </div>
              )}
              {!(sourceType === "standard" && sourceMix.mode === "forge") && (<>
              {sourceType === "standard" && sourceMix.mode === "mix" && <div className="px-5 md:px-6 pt-4"><SourceMixer mix={sourceMix} onChange={setSourceMix} yearPaper={examType === "YEAR_PAPER"} total={questionCount} capped={guestUser ? undefined : GUEST_MAX_QUESTIONS}
                available={{ pyq: maxAvailable, forge: blendScoped.forge.length, ai: blendScoped.ai.length }} loading={forgeAllowed && forgePool === null} /></div>}
              {examType === "CUSTOM_TEST" ? (
                <div className="px-5 md:px-6 pb-5 md:pb-6 pt-4">
                   <CustomTestBuilder
                      ref={customBuilderRef}
                      onTotalChange={setCustomTotal}
                      focusTopics={isGoalSliderActive ? Array.from(goalRecommendedTopics) : undefined}
                      onGenerate={(config) => {
                        const start = performance.now();
                        createDraft(goalSliderResult ? {
                          ...config,
                          goalTag: {
                            targetPercent: goalTargetPercent,
                            topicsCount: goalSliderResult.includedTopics.length,
                            totalTopics: goalSliderResult.totalTopics,
                            marksCaptured: goalSliderResult.marksCaptured,
                          },
                        } : config);
                        setGenerationTimeMs(performance.now() - start);
                      }}
                   />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start px-5 md:px-6 pb-5 md:pb-6 pt-4">

                  {examType === "YEAR_PAPER" && (
                    <div>
                      <label className="block text-sm font-bold text-[var(--text-secondary)] mb-2">Target Year & Shift</label>
                      <div className="relative">
                        <CustomDropdown
                          value={selectedPaper}
                          onChange={(v) => setSelectedPaper(v)}
                          options={availablePapers.map((p) => ({ label: p, value: p }))}
                        />
                      </div>
                    </div>
                  )}

                  {examType === "SECTION_TEST" && (
                    <div>
                      <label className="block text-sm font-bold text-[var(--text-secondary)] mb-2">Target section</label>
                      <div className="relative">
                        <CustomDropdown
                          value={selectedSection}
                          onChange={(v) => setSelectedSection(v)}
                          options={availableSections.map((s) => ({ label: s, value: s }))}
                        />
                      </div>
                    </div>
                  )}

                  {(examType === "SUBJECT_TEST" || examType === "TOPIC_TEST") && (
                    <>
                      <div>
                        <label className="block text-sm font-bold text-[var(--text-secondary)] mb-2">Section</label>
                        <div className="relative">
                          <CustomDropdown
                            value={selectedSection}
                            onChange={(v) => { setSelectedSection(v); const first = sectionSubjects[v]?.[0]; if (first) setSelectedSubject(first); }}
                            options={availableSections.map((s) => ({ label: s, value: s }))}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-[var(--text-secondary)] mb-2">Target subject</label>
                        <div className="relative">
                          <CustomDropdown
                            value={selectedSubject}
                            onChange={(v) => setSelectedSubject(v)}
                            options={(sectionSubjects[selectedSection] ?? availableSubjects).map((s) => sourcedOption(QuestionRepository.getSubjectBank(s).filter((q) => sourceType === "ai_generated" ? (q as unknown as { isAiGenerated?: boolean }).isAiGenerated === true : !(q as unknown as { isAiGenerated?: boolean }).isAiGenerated), s, s))}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {examType === "TOPIC_TEST" && (
                    <div>
                      <label className="block text-sm font-bold text-[var(--text-secondary)] mb-2 flex items-center gap-1.5">
                        Target Topic
                        {isGoalSliderActive && (
                          <span className="flex items-center gap-1 text-xs font-black tracking-normal text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                            <Target className="w-2.5 h-2.5" /> Focus Target: {goalTargetPercent}%
                          </span>
                        )}
                      </label>
                      <div className="relative">
                        {isGoalSliderActive && selectedTopic && !goalRecommendedTopics.has(selectedTopic) && (
                          <p role="status" className="mb-2 flex flex-wrap items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200">
                            <Target className="w-3.5 h-3.5 shrink-0" />
                            <span className="min-w-0 flex-1">&ldquo;{selectedTopic}&rdquo; is outside your {goalTargetPercent}% Focus Target. You can still practise it, but it isn&apos;t one of your priority topics.</span>
                          </p>
                        )}
                        <CustomDropdown
                          value={selectedTopic}
                          onChange={(v) => setSelectedTopic(v)}
                          options={[...availableTopics]
                            .sort((a, b) => {
                              const aRec = goalRecommendedTopics.has(a) ? 0 : 1;
                              const bRec = goalRecommendedTopics.has(b) ? 0 : 1;
                              return aRec - bRec || a.localeCompare(b);
                            })
                            .map((t) => sourcedOption(QuestionRepository.getQuestionsByTopic(t).filter((q) => q.subject === selectedSubject && (sourceType === "ai_generated" ? (q as unknown as { isAiGenerated?: boolean }).isAiGenerated === true : !(q as unknown as { isAiGenerated?: boolean }).isAiGenerated)), goalRecommendedTopics.has(t) ? `★ ${t}` : t, t))}
                        />
                      </div>
                      {isGoalSliderActive && (
                        <p className="text-[10px] text-[var(--text-muted)] font-semibold mt-1.5">
                          ★ starred topics are prioritized by your Focus Target goal (Topbar) — sorted first.
                        </p>
                      )}
                    </div>
                  )}

                  {examType !== "YEAR_PAPER" && (
                    <div>
                      <label className="flex justify-between text-sm font-bold text-[var(--text-secondary)] mb-2">
                        <span>Volume (Questions)</span>
                        <span className="text-[var(--text-muted)] font-medium">Available: {maxAvailable}</span>
                      </label>
                      <NumberStepper
                        ariaLabel="Number of questions"
                        min={Math.min(5, maxAvailable > 0 ? maxAvailable : 5)}
                        max={maxAvailable > 0 ? maxAvailable : 100}
                        value={questionCount}
                        onChange={setQuestionCount}
                      />
                    </div>
                  )}

                  {isGoalSliderActive && (
                    <p className={`md:col-span-2 text-[11px] font-bold rounded-lg px-3 py-2 leading-relaxed ${
                      examType === "YEAR_PAPER"
                        ? "text-amber-600 dark:text-amber-400 bg-amber-500/10"
                        : "text-indigo-600 dark:text-indigo-400 bg-indigo-500/10"
                    }`}>
                      {examType === "YEAR_PAPER"
                        ? "Focus Target is on, but an Official Year Paper is an exact replica of that year's paper, so it's never filtered."
                        : "Focus Target is on — the pickers above only list options that still have in-goal questions."}
                    </p>
                  )}

                  {examType === "YEAR_PAPER" && paperPreviewStats && (
                    <div className="md:col-span-2 flex items-center gap-6 text-sm">
                      <span className="font-semibold text-[var(--text-secondary)]">
                        <span className="font-black font-num text-[var(--text-primary)]">{paperPreviewStats.count}</span> questions
                      </span>
                      <span className="font-semibold text-[var(--text-secondary)]">
                        <span className="font-black font-num text-[var(--text-primary)]">{paperPreviewStats.totalMarks}</span> marks
                      </span>
                      <span className="font-semibold text-[var(--text-secondary)]">
                        <span className="font-black font-num text-[var(--text-primary)]">{paperPreviewStats.estimatedMinutes}</span> min
                      </span>
                    </div>
                  )}

                  {/* "Generate Blueprint" now lives in the sticky bar above, beside
                      the Deployment Type dropdown, for every exam type — no longer
                      duplicated down here. */}
                </div>
              )}
              </>)}
              </div>
            </div>

            <div ref={blueprintRef} className="w-full lg:w-[420px] shrink-0 lg:h-full lg:min-h-0 scroll-mt-4">
               <motion.div
                 layout
                 data-tint="mint" className={`card-glass ${currentDraft ? '!border-emerald-200 dark:!border-emerald-900/50' : ''} rounded-3xl shadow-sm overflow-hidden transition-colors flex flex-col lg:h-full`}
               >
                  <div className="flex items-center gap-3 p-4 pb-2.5 shrink-0">
                    <div className={`p-2 rounded-lg ${currentDraft ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400' : 'bg-[var(--surface-secondary)] text-[var(--text-muted)]'}`}>
                       <FileText className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg text-[var(--text-primary)]">Generated blueprint</h3>
                    {currentDraft?.config?.goalTag && <GoalTagBadge tag={currentDraft.config.goalTag} />}
                  </div>

                  <AnimatePresence mode="wait">
                  {currentDraft && draftStats ? (
                    <motion.div
                      key="stats"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex-1 min-h-0 flex flex-col"
                    >
                      <div className="flex-1 min-h-0 px-5 space-y-2.5 overflow-y-auto custom-scrollbar pb-1">

                      <div className="grid grid-cols-2 gap-3">
                         <div className="p-3 bg-gradient-to-br from-indigo-500/10 to-indigo-500/5 rounded-2xl border border-indigo-500/20">
                            <span className="blueprint-stat-label text-indigo-500 tracking-normal block">Questions</span>
                            <div className="text-2xl font-extrabold leading-tight text-[var(--text-primary)]">{currentDraft.questions.length}</div>
                         </div>
                         <div className="p-3 bg-gradient-to-br from-purple-500/10 to-purple-500/5 rounded-2xl border border-purple-500/20">
                            <span className="blueprint-stat-label text-purple-500 tracking-normal block">Marks</span>
                            <div className="text-2xl font-extrabold leading-tight text-[var(--text-primary)]">{draftStats.totalMarks}</div>
                         </div>
                      </div>

                      {/* Compact tiles, same visual language as the Questions/Marks
                          cards above (tinted gradient, uppercase label, bold number)
                          just denser — one row of four rather than stacked rows or a
                          2x2 grid, which is both more polished and noticeably shorter,
                          most of what actually made this panel need its own scroll
                          before. */}
                      <div className="grid grid-cols-4 gap-2">
                         <div className="p-2.5 bg-gradient-to-br from-blue-500/10 to-blue-500/5 rounded-xl border border-blue-500/20">
                            <span className="blueprint-stat-label text-blue-500 tracking-normal mb-1 block truncate">Sections</span>
                            <div className="text-base font-extrabold text-[var(--text-primary)] leading-tight">{draftStats.sections}</div>
                         </div>
                         <div className="p-2.5 bg-gradient-to-br from-fuchsia-500/10 to-fuchsia-500/5 rounded-xl border border-fuchsia-500/20">
                            <span className="blueprint-stat-label text-fuchsia-500 tracking-normal mb-1 block truncate">Subjects</span>
                            <div className="text-base font-extrabold text-[var(--text-primary)] leading-tight">{draftStats.subjects}</div>
                         </div>
                         <div className="p-2.5 bg-gradient-to-br from-amber-500/10 to-amber-500/5 rounded-xl border border-amber-500/20">
                            <span className="blueprint-stat-label text-amber-500 tracking-normal mb-1 block truncate">Topics</span>
                            <div className="text-base font-extrabold text-[var(--text-primary)] leading-tight">{draftStats.topics}</div>
                         </div>
                         <div className="p-2.5 bg-gradient-to-br from-teal-500/10 to-teal-500/5 rounded-xl border border-teal-500/20">
                            <span className="blueprint-stat-label text-teal-500 tracking-normal mb-1 block truncate">Duration</span>
                            <div className="text-base font-extrabold text-[var(--text-primary)] leading-tight truncate">{draftStats.estimatedMinutes}<span className="text-[10px] font-bold text-[var(--text-muted)] ml-0.5">min</span></div>
                         </div>
                      </div>

                      <div>
                         <span className="text-xs font-bold text-[var(--text-muted)] tracking-normal mb-2 block">Question types</span>
                         <div className="flex gap-2">
                            <div className="flex-1 flex items-center justify-between px-3 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20">
                               <span className="text-xs font-black tracking-normal text-blue-500">MCQ</span>
                               <span className="text-sm font-extrabold text-[var(--text-primary)]">{draftStats.types['MCQ'] || 0}</span>
                            </div>
                            <div className="flex-1 flex items-center justify-between px-3 py-2 rounded-xl bg-violet-500/10 border border-violet-500/20">
                               <span className="text-xs font-black tracking-normal text-violet-500">MSQ</span>
                               <span className="text-sm font-extrabold text-[var(--text-primary)]">{draftStats.types['MSQ'] || 0}</span>
                            </div>
                            <div className="flex-1 flex items-center justify-between px-3 py-2 rounded-xl bg-teal-500/10 border border-teal-500/20">
                               <span className="text-xs font-black tracking-normal text-teal-500">NAT</span>
                               <span className="text-sm font-extrabold text-[var(--text-primary)]">{draftStats.types['NAT'] || 0}</span>
                            </div>
                         </div>
                      </div>

                      <div className="pb-2">
                         <span className="text-xs font-bold text-[var(--text-muted)] tracking-normal mb-2 block">Difficulty split</span>
                         <div className="flex h-3 rounded-full overflow-hidden w-full gap-0.5">
                            {['Easy', 'Medium', 'Hard'].map(d => {
                               const count = draftStats.diffs[d] || 0;
                               if(count===0) return null;
                               const percent = (count/currentDraft.questions.length)*100;
                               const color = d === 'Hard' ? 'bg-rose-500' : d === 'Medium' ? 'bg-amber-400' : 'bg-emerald-400';
                               return <div key={d} style={{width: `${percent}%`}} className={color} title={`${d}: ${count}`} />
                            })}
                         </div>
                         <div className="flex justify-between text-[10px] uppercase font-bold text-[var(--text-muted)] mt-2">
                            <span>{draftStats.diffs['Easy']||0} Easy</span>
                            <span>{draftStats.diffs['Medium']||0} Med</span>
                            <span>{draftStats.diffs['Hard']||0} Hard</span>
                         </div>
                      </div>
                      </div>

                      <div className="px-5 pb-4 pt-2 shrink-0">
                      {(currentDraft.config.examType === "GRAND_MOCK" || currentDraft.config.examType === "YEAR_PAPER") && (
                        <p className="mb-2 flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)]/60 px-3 py-1.5 text-[11px] leading-snug text-[var(--text-secondary)]">
                          <ShieldCheck className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-500" />
                          <span>Graded paper: tab switches, leaving fullscreen and pauses are recorded with your attempt. They never change your score.</span>
                        </p>
                      )}
                      {searchParams.get("challenge") === "1" && searchParams.get("to") ? (
                        <div className="mb-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-secondary)] p-3" role="group" aria-label="When to play">
                          <p className="text-sm font-bold text-[var(--text-primary)]">Challenge {searchParams.get("name") ?? "your friend"}</p>
                          <div className="mt-2 flex gap-2">
                            {([["now", "Play now"], ["later", "Schedule"]] as const).map(([k, l]) => (
                              <button key={k} type="button" aria-pressed={chWhen === k} onClick={() => setChWhen(k)}
                                className={`flex-1 cursor-pointer rounded-full border px-3 py-1.5 text-sm font-bold ${chWhen === k ? "border-transparent bg-[var(--text-primary)] text-[var(--surface)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]"}`}>{l}</button>
                            ))}
                          </div>
                          {chWhen === "later" ? (
                            <div className="mt-3 grid grid-cols-2 gap-2">
                              <DatePicker value={chDate} onChange={setChDate} min={istDateStr()} placeholder="Day" />
                              <TimePicker value={chTime} onChange={setChTime} />
                            </div>
                          ) : null}
                          <p className="mt-2 text-xs text-[var(--text-muted)]">{chWhen === "now" ? "If they are on the site they get a prompt right away; otherwise it waits in their Battles." : "They see it in Battles at that time (IST) and get a reminder badge."}</p>
                        </div>
                      ) : null}
                      {vs ? <VsScreen me="You" opponent={searchParams.get("name") ?? "Friend"} title={currentDraft.config.title ?? "New challenge"} onDone={() => { vs.done(); setVs(null); }} /> : null}
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        disabled={deploying}
                        onClick={async () => {
                          // Immediate feedback: on a slow phone the session build + route
                          // load takes a moment, and a silent button looked broken.
                          setDeploying(true);
                          try {
                            // A new challenge exists the moment it starts: the questions are fixed, friends can join, and your score is added when you finish.
                            if (searchParams.get("challenge") === "1") {
                              const r = await fetch("/api/battles", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ question_ids: currentDraft.questions.map((q) => q.questionId), title: currentDraft.config.title ?? undefined }) });
                              const j = (await r.json().catch(() => ({}))) as { id?: string; error?: string };
                              if (!r.ok || !j.id) { setDeploying(false); useToastStore.getState().show(j.error ?? "Sign in to start a challenge.", "error"); return; }
                              // "Challenge" on a friend's row: send them the invite right away, so it shows in their "Challenges for you".
                              const to = searchParams.get("to");
                              if (to && /^[0-9a-f-]{36}$/i.test(to)) {
                                const when = chWhen === "later" ? new Date(`${chDate}T${chTime}:00+05:30`) : null;
                                await fetch(`/api/battles/${j.id}/invite`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ userIds: [to], ...(when && !Number.isNaN(when.getTime()) ? { scheduledAt: when.toISOString() } : { playNow: true }) }) }).catch(() => {});
                                if (chWhen === "now") await new Promise<void>((done) => setVs({ done }));
                              }
                              currentDraft.config = { ...currentDraft.config, battle: { id: j.id } } as typeof currentDraft.config;
                              try { sessionStorage.setItem("renyxera_new_challenge", j.id); } catch { /* private mode */ }
                            }
                            await useExamRuntimeStore.getState().startSession(currentDraft);
                            router.push("/exam/session");
                          } catch {
                            setDeploying(false);
                          }
                        }}
                        className="btn-main w-full justify-center disabled:opacity-80 disabled:cursor-wait cursor-pointer border-0"
                      >
                        {deploying ? <>Starting… <Loader2 className="w-5 h-5 animate-spin" /></> : <>{searchParams.get("challenge") === "1" ? "Start the challenge" : "Deploy Session"} <Play className="w-5 h-5 fill-current" /></>}
                      </motion.button>
                      </div>

                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex-1 min-h-0 flex flex-col items-center justify-center text-center border-2 border-dashed border-[var(--border)] rounded-2xl bg-[var(--surface-secondary)]/50 p-5 mx-5 mb-5"
                    >
                       <ServerCog className="w-10 h-10 text-gray-300 dark:text-gray-700 mb-3" />
                       <h4 className="font-bold text-[var(--text-primary)] text-sm mb-1">Awaiting configuration</h4>
                       <p className="text-xs font-medium text-[var(--text-muted)]">Set your parameters and hit Generate to compile the test.</p>
                    </motion.div>
                  )}
                  </AnimatePresence>
               </motion.div>
            </div>
          </div>
        )}

      </div>
    </div>
    </MathJaxContext>
  );
}
