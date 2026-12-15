"use client";

import { TutorHome } from "@/components/tutor/tutor-home";
import { useEffect, useState, useMemo, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSearchParams, useRouter } from "next/navigation";
import { useStudyStore } from "@/store/use-study-store";
import { QuestionRepository } from "@/lib/repository/question-repository";
import { AIService } from "@/lib/ai/AIService";
import { PracticeGenerator } from "@/lib/ai/practice-generator";
import { AstNodeRenderer } from "@/components/exam/ast-node-renderer";
import { MathJaxContext } from "better-react-mathjax";
import { MentorComposer, MenuSelect } from "@/components/mentor/mentor-composer";
import {
  Leaf as Sparkles, Loader2, Send, Bookmark, Star, ArrowLeft, ArrowRight,
  BookOpen, Lightbulb, Zap, HelpCircle, FileText, ChevronDown, ChevronUp,
  Download, Printer, Plus, CheckCircle, BrainCircuit, MessageSquare, ClipboardCheck, Trash2, AlertTriangle
} from "lucide-react";
import { IDBManager } from "@/lib/repository/storage/idb-manager";
import { AIPracticeQuestion, AIExplanation } from "@/types/ai.types";
import { AIResponseParser } from "@/lib/ai/ai-response-parser";
import { ConversationMemory } from "@/lib/ai/memory/ConversationMemory";
import { useToastStore } from "@/store/use-toast-store";
import { openUpgrade } from "@/store/use-upgrade-modal-store";
import { MentorThinking } from "@/components/mentor/mentor-thinking";
import { MentorLogo } from "@/components/brand/mentor-logo";
import { MentorSwitch, TutorHeaderTail } from "@/components/mentor/mentor-switch";
import { TutorHistoryMenu } from "@/components/mentor/tutor-history";
import { RateLimiter } from "@/lib/ai/rate-limiter";
import { Square, NotebookPen, ChevronRight } from "lucide-react";
import { DeskModal } from "@/components/desk/modal";
import { WideFrame, WideButton, useWide } from "@/components/desk/wide-frame";
import { ItemActions } from "@/components/desk/item-actions";
import { saveNote } from "@/lib/desk/stores";
import { addToRevision } from "@/lib/desk/revision";
import { PanelRightClose, PanelRightOpen } from "lucide-react";
import { useEntitlements } from "@/lib/billing/use-entitlements";

import { formatNatAnswer } from "@/lib/grading";
const EXPLAIN_MODES = ["Detailed", "Simple", "Exam Oriented"] as const;


export default function AITutorWorkspace() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { bookmarks, mistakes, loadStudyData } = useStudyStore();
  const qid = searchParams.get("qid") || "";
  const [questionMissing, setQuestionMissing] = useState(false);

  const [mounted, setMounted] = useState(false);
  const [question, setQuestion] = useState<any>(null);
  const [explainMode, setExplainMode] = useState<string>("Detailed");
  const personality = "Mentor"; // one voice: the Tutor is the Mentor teaching one question
  const [activeBookmarkEntry, setActiveBookmarkEntry] = useState<any>(null);
  const [isShortcutBookmarked, setIsShortcutBookmarked] = useState(false);

  // AI Response states
  const [explanation, setExplanation] = useState<AIExplanation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Conversational follow-up history
  const [history, setHistory] = useState<{ role: "user" | "model"; text: string; data?: TutorData }[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [restoredQid, setRestoredQid] = useState<string | null>(null);
  const skipAutoFetchRef = useRef(false);
  const skipSigRef = useRef("");
  const stoppedRef = useRef(false); // the student pressed Stop: no error message, the question stays so they can ask again
  const [fetchTick, setFetchTick] = useState(0); // bumped to ask for the explanation again after a Stop
  const stopEpoch = useRef(0); // bumped by Stop, so an answer that was already on its way is ignored instead of appearing after the student stopped it
  const stopNow = () => { stoppedRef.current = true; stopEpoch.current += 1; RateLimiter.cancelAll(); AIService.cancelRequest(`explain_${qid}_${explainMode}_${personality}`); setLoading(false); };

  // Cards layout states (collapsing/pinning)
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({
    overview: true,
    steps: true,
    shortcut: true,
    formulas: true,
    mistakes: true
  });
  const [pinnedCards, setPinnedCards] = useState<Record<string, boolean>>({});

  // Right panel custom assets
  const [practiceQuestions, setPracticeQuestions] = useState<AIPracticeQuestion[]>([]);
  const [generatingPractice, setGeneratingPractice] = useState(false);
  const ent = useEntitlements();
  const [personalNotes, setPersonalNotes] = useState("");
  const [notesPreviewMode, setNotesPreviewMode] = useState(false);
  const [generatingNotes, setGeneratingNotes] = useState(false);
  const [isRightPanelCollapsed, setIsRightPanelCollapsed] = useState(false);
  const { wide, toggle: toggleWide } = useWide();
  const [notesReady, setNotesReady] = useState(false); const [practiceReady, setPracticeReady] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false); const [practiceOpen, setPracticeOpen] = useState(false); const [reviseNote, setReviseNote] = useState(false);
  const notesOpenRef = useRef(false); const practiceOpenRef = useRef(false);
  useEffect(() => { notesOpenRef.current = notesOpen; practiceOpenRef.current = practiceOpen; });
  const [queueInfo, setQueueInfo] = useState<{ ids: string[]; at: number } | null>(null);
  // a line-up made on the question desk: shows where you are in it and moves through it
  useEffect(() => {
    try { const raw = sessionStorage.getItem("renyxera.tutor.queue"); const q = raw ? (JSON.parse(raw) as { ids: string[] }) : null; const at = q ? q.ids.indexOf(qid) : -1; setQueueInfo(q && at >= 0 ? { ids: q.ids, at } : null); } catch { setQueueInfo(null); }
  }, [qid]);
  const goQueue = (d: number) => { if (!queueInfo) return; const next = queueInfo.ids[queueInfo.at + d]; if (next) router.push(`/ai-tutor?qid=${encodeURIComponent(next)}`); };
  const [isOutlineCollapsed, setIsOutlineCollapsed] = useState(false);
  const [expandedPracticeId, setExpandedPracticeId] = useState<number | null>(null);

  const chatBottomRef = useRef<HTMLDivElement>(null);

  const handleAutoNotes = async () => {
    if (!qid) return;
    setGeneratingNotes(true); setNotesReady(false);
    try {
      const res = await AIService.chatFollowUp(
        qid,
        [],
        "Based on this question's concept, generate standard personal summary study notes. Keep it to a few concise bullet points outlining the core formula, main concept, and key trick. Do not output markdown headers or json. Just plain text.",
        true
      );
      if (res.success && res.data) {
        const notes = res.data.concept + "\n\n" + res.data.steps.join("\n");
        setPersonalNotes(notes);
        setNotesReady(true);
        if (!notesOpenRef.current) useToastStore.getState().show("Your notes are drafted. Open Notes to read them.", "success");
      } else {
        useToastStore.getState().show("Failed to auto-generate notes.", "error");
      }
    } catch {
      useToastStore.getState().show("Failed to auto-generate notes.", "error");
    } finally {
      setGeneratingNotes(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    QuestionRepository.initialize().then(async () => {
      if (!qid) return;
      let q = QuestionRepository.getQuestionById(qid);
      if (!q) {
        // Not in the official bank yet: it may be a Spark/AI question saved on this device that the data store has not
        // registered yet (a race on first load), or a mistake kept as a snapshot. Try both before giving up.
        try { for (const aq of await IDBManager.getAIGeneratedQuestions()) QuestionRepository.registerDynamicQuestion(aq); } catch { /* ignore */ }
        q = QuestionRepository.getQuestionById(qid);
        if (!q) {
          const snap = useStudyStore.getState().mistakes.find((m) => m.questionId === qid)?.questionSnapshot;
          if (snap && snap.contentAst) { QuestionRepository.registerDynamicQuestion(snap); q = QuestionRepository.getQuestionById(qid); }
        }
      }
      setQuestion(q);
      setQuestionMissing(!q);
    });
    loadStudyData();
  }, [qid, loadStudyData]);

  // Load bookmark entry mapping if it exists
  useEffect(() => {
    if (qid && bookmarks.length > 0) {
      const entry = bookmarks.find(b => b.questionId === qid);
      setActiveBookmarkEntry(entry || null);
      if (entry) {
        setPersonalNotes(entry.personalObservations || entry.notes || "");
        setIsShortcutBookmarked(entry.isShortcutOnly === true || !!entry.aiShortcut);
        if (entry.aiPracticeQuestions) {
          try {
            setPracticeQuestions(JSON.parse(entry.aiPracticeQuestions));
          } catch { }
        }
      } else {
        setIsShortcutBookmarked(false);
      }
    } else {
      setIsShortcutBookmarked(false);
    }
  }, [qid, bookmarks]);

  // Restore any previously saved conversation for this question before deciding
  // whether to auto-generate a fresh explanation.
  useEffect(() => {
    if (!qid) return;
    let active = true;

    (async () => {
      const saved = await ConversationMemory.getConversation(qid);
      if (!active) return;

      if (saved.length > 0) {
        setHistory(saved.map(({ role, text, data }) => ({ role, text, data: data as AIExplanation | undefined })));
        // The explanation is the original one (the first answer), not a later reply or a question the Tutor set: Save Shortcut and the outline use it.
        const original = saved.find(m => m.role === "model" && m.data && !(m.data as TutorData).practice);
        if (original?.data) {
          setExplanation(original.data as AIExplanation);
        }
        skipAutoFetchRef.current = true;
        skipSigRef.current = `${explainMode}|${personality}`;
      } else {
        setHistory([]);
        setExplanation(null);
      }
      setRestoredQid(qid);
    })();

    return () => {
      active = false;
    };
  }, [qid]);

  // Persist conversation history for this question whenever it changes.
  useEffect(() => {
    if (!qid || history.length === 0) return;
    ConversationMemory.saveConversation(
      qid,
      history.map(h => ({ role: h.role, text: h.text, data: h.data }))
    );
  }, [qid, history]);

  // Fetch initial AI explanation whenever learning mode or personality changes
  useEffect(() => {
    if (!qid || restoredQid !== qid) return; // wait for the restore attempt above to finish first

    if (skipAutoFetchRef.current && skipSigRef.current === `${explainMode}|${personality}`) return; // restored thread: carry on, do not explain again
    skipAutoFetchRef.current = false;

    let active = true;

    const fetchExplanation = async () => {
      const epoch = stopEpoch.current;
      setLoading(true);
      setError(null);
      try {
        // Mistake-aware explanations: when this question has a recorded mistake, pass
        // the student's actual wrong selection through so the AI directly addresses it
        // (see buildExplainPrompt) instead of generating a generic from-scratch walkthrough.
        // This is the same "mistake-aware" behavior across every entry point that deep-links
        // here with ?qid= — Mistakes, Bookmarks, Revision, and Review Mode all funnel through
        // this one auto-fetch effect.
        const priorMistakeForContext = mistakes.find(m => m.questionId === qid);
        const currentResponse = priorMistakeForContext
          ? {
              selectedOptions: priorMistakeForContext.selectedOptions || [],
              natValue: priorMistakeForContext.natValue,
              isCorrect: false,
              timeSpentSeconds: 0,
            }
          : undefined;
        const res = await AIService.explainQuestion(qid, currentResponse, explainMode, personality, false);
        if (!active || stopEpoch.current !== epoch) return;

        if (res.success && res.data) {
          setError(null);
          setExplanation(res.data);
          // Set initial explanation card in conversation history
          setHistory([{
            role: "model",
            text: `Conceptual overview for dynamic mode is initialized.`,
            data: res.data
          }]);

          // Save interaction in persistent LearningMemory log. This is an AI
          // consultation, not a graded attempt — only record real, known data
          // (e.g. from an existing mistake record for this question), never
          // fabricate isCorrect/timeSpent/confidence values.
          try {
            const { LearningMemory } = await import("@/lib/ai/memory/LearningMemory");
            const priorMistake = mistakes.find(m => m.questionId === qid);
            await LearningMemory.recordInteraction({
              questionId: qid,
              topic: question?.topic || "Unknown",
              subject: question?.subject || "Unknown",
              difficulty: question?.difficulty || "Medium",
              interactionType: "consultation",
              isCorrect: priorMistake ? false : undefined,
              confidenceBefore: priorMistake?.confidence,
              practiceGenerated: false
            });
          } catch (e) {
            console.warn("Failed to record learning interaction:", e);
          }
        } else {
          if (res.error !== "Request aborted") {
            setError(res.error || "Failed to generate conceptual overview.");
          }
        }
      } catch (err: any) {
        if (!active || stopEpoch.current !== epoch) return;
        if (err.message !== "Request aborted") {
          setError(err.message || "The Tutor did not answer. Check your connection and press Teach me again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchExplanation();

    return () => {
      active = false;
      AIService.cancelRequest(`explain_${qid}_${explainMode}_${personality}`);
    };
  }, [qid, explainMode, personality, question, restoredQid, fetchTick]);

  // Scroll to chat bottom whenever history updates
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, chatLoading]);

  // A record saved only for its shortcut is not a bookmark.
  const isRealBookmark = !!activeBookmarkEntry && !activeBookmarkEntry.isShortcutOnly;

  // Switch bookmark state
  const handleToggleBookmark = async () => {
    if (!question) return;
    if (isRealBookmark && activeBookmarkEntry) {
      if (activeBookmarkEntry.aiShortcut) {
        // Un-bookmark but keep the saved shortcut in the Shortcut Library.
        await IDBManager.saveBookmark({ ...activeBookmarkEntry, isShortcutOnly: true });
        await loadStudyData();
      } else {
        await useStudyStore.getState().removeBookmark(qid);
        setActiveBookmarkEntry(null);
      }
    } else if (activeBookmarkEntry) {
      // Only a shortcut was saved so far: promote the same record to a real bookmark.
      const folders = Array.from(new Set([...(activeBookmarkEntry.folders ?? []), "AI Tutor"]));
      await IDBManager.saveBookmark({ ...activeBookmarkEntry, isShortcutOnly: false, folders });
      await loadStudyData();
    } else {
      await useStudyStore.getState().addBookmark(
        qid,
        personalNotes,
        question.subject,
        question.topic,
        undefined,
        undefined,
        { folders: ["AI Tutor"] }
      );
    }
    await loadStudyData();
  };

  // Save notes locally to IndexedDB bookmark record
  const handleSaveNotes = async () => {
    if (!question) return;
    // Deliberately does NOT set aiShortcut here — that field is the sole signal the
    // Shortcut & Exam Trick Library (AI Mentor) uses to decide what counts as a saved
    // shortcut vs a plain note. Setting it as a side effect of every "Save Notes" click
    // (whenever an explanation happened to be loaded) polluted that library with regular
    // notes; only handleSaveShortcut below should ever write aiShortcut.
    if (!activeBookmarkEntry) {
      // Auto-create bookmark to store notes
      await useStudyStore.getState().addBookmark(
        qid,
        personalNotes,
        question.subject,
        question.topic,
        undefined,
        undefined,
        {
          folders: ["AI Tutor"],
          personalObservations: personalNotes,
          aiPracticeQuestions: JSON.stringify(practiceQuestions),
          aiExplanation: explanation?.concept,
          aiFormula: JSON.stringify(explanation?.formulas || [])
        }
      );
    } else {
      const updated = {
        ...activeBookmarkEntry,
        notes: personalNotes,
        personalObservations: personalNotes,
        aiPracticeQuestions: JSON.stringify(practiceQuestions),
        aiExplanation: explanation?.concept,
        aiFormula: JSON.stringify(explanation?.formulas || [])
      };
      await IDBManager.saveBookmark(updated);
      await loadStudyData();
    }
    const central = saveNote({ source: "tutor", refId: qid, title: question.topic ?? "", body: personalNotes, subject: question.subject, topic: question.topic, revise: reviseNote });
    if (reviseNote) addToRevision({ kind: "note", refId: central.id, source: "note", title: central.title || central.body.slice(0, 80), subject: central.subject, topic: central.topic });
    useToastStore.getState().show("Notes saved. They are also in Review, under Notes.");
  };

  const handleSaveShortcut = async () => {
    if (!question || !explanation || !explanation.shortcut) return;
    if (activeBookmarkEntry) {
      // Add the shortcut to the existing record — never overwrite a real bookmark or its notes.
      await IDBManager.saveBookmark({ ...activeBookmarkEntry, aiShortcut: explanation.shortcut });
      await loadStudyData();
      setIsShortcutBookmarked(true);
      const sc = saveNote({ source: "tutor", kind: "shortcut", refId: qid, title: `Shortcut · ${question.topic ?? ""}`, body: explanation.shortcut, subject: question.subject, topic: question.topic, revise: true });
      addToRevision({ kind: "note", refId: sc.id, source: "note", title: sc.title, subject: sc.subject, topic: sc.topic });
      useToastStore.getState().show("Shortcut saved to your Library and your revision queue.");
      return;
    }
    await useStudyStore.getState().addBookmark(
      qid,
      "",
      question.subject,
      question.topic,
      undefined,
      undefined,
      {
        folders: ["Shortcuts"],
        isShortcutOnly: true,
        aiShortcut: explanation.shortcut
      }
    );
    setIsShortcutBookmarked(true);
    useToastStore.getState().show("Shortcut trick saved to your Library!");
  };

  const scrollToCard = (cardKey: string) => {
    // Make sure the target card is expanded
    setExpandedCards(prev => ({ ...prev, [cardKey]: true }));
    
    // Smooth scroll to container element
    setTimeout(() => {
      const el = document.getElementById(`card-${cardKey}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 100);
  };

  // Submit follow-up message to Gemini
  // Questions requested in this chat ("Harder question", "Simpler question"): each one piles up in the left panel, the newest open and the
  // earlier ones collapsed. Derived from the saved thread, so they come back with the conversation.
  const asked = useMemo(() => {
    const out: { idx: number; label: string; practice: PracticeAsk; attempt?: Attempt }[] = [];
    history.forEach((m, i) => {
      if (m.role === "model" && m.data?.practice) out.push({ idx: i, label: m.data.practice.kind === "harder" ? "Harder question" : "Simpler question", practice: m.data.practice, attempt: m.data.attempt });
    });
    return out;
  }, [history]);
  const [openQ, setOpenQ] = useState<string>("orig");
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a new question opens, the others fold
  useEffect(() => { if (asked.length) setOpenQ(`q${asked[asked.length - 1].idx}`); }, [asked.length]);
  const origOpen = asked.length === 0 || openQ === "orig";


  // "Harder question" / "Simpler question": the Tutor sets ONE question and the student tries it first (left panel). Only after the attempt does the
  // Tutor reply, about that answer (checkPractice below), so the exchange is interactive instead of a lecture.
  const saveAsSpark = async (pq: AIPracticeQuestion, kind: "harder" | "simpler"): Promise<string> => {
    const qId = `ai_${Date.now()}_t`;
    const correctIds = new Set(pq.correctOptionIds || []);
    const renderableQ = {
      question_no: 1,
      question_id: qId,
      question_type: pq.questionType || "MCQ",
      marks: pq.questionType === "NAT" ? 2 : 1,
      section: "AI Generated",
      subject: question.subject,
      topic: question.topic,
      difficulty: (pq.difficulty ? (pq.difficulty === "Medium" ? "Moderate" : pq.difficulty) : kind === "harder" ? "Hard" : "Easy") as any,
      year: "AI",
      shift: "Gen",
      year_shift: "AI Generated",
      questionTextRaw: pq.questionText,
      contentAst: AIResponseParser.parse(pq.questionText),
      options: (pq.options || []).map((o) => ({ option_id: o.option_id, is_correct: correctIds.has(o.option_id), optionTextRaw: o.content, contentAst: AIResponseParser.parse(o.content) })),
      nat_answer_range: pq.natAnswerRange,
      isAiGenerated: true,
      has_image: false,
      requires_latex: pq.questionText.includes("\\(") || pq.questionText.includes("\\["),
    };
    await IDBManager.saveAIGeneratedQuestion(renderableQ);
    QuestionRepository.registerDynamicQuestion(renderableQ);
    return qId;
  };
  const requestQuestion = async (kind: "harder" | "simpler") => {
    if (chatLoading || !qid || !question) return;
    setHistory(prev => [...prev, { role: "user", text: kind === "harder" ? "Give me a harder question on this concept." : "Give me a simpler question on this concept." }]);
    setChatLoading(true);
    try {
      const res = await AIService.generatePracticeQuestions(question.topic, question.subject, 1, true, question, kind);
      const q = res.success ? res.data?.questions?.[0] : undefined;
      if (q && (q.questionType === "NAT" ? q.natAnswerRange : (q.options?.length && q.correctOptionIds?.length))) {
        let sparkId: string | undefined;
        try { sparkId = await saveAsSpark(q, kind); } catch (e) { console.warn("Couldn't save the question to Spark", e); }
        setHistory(prev => [...prev, { role: "model", text: "practice-question", data: { concept: "Try this one first. It is in the panel on the left, and it is saved to Spark so you can practise it again later. Answer it and check it, and then we will go through your answer together.", steps: [], formulas: [], practice: { ...q, kind, sparkId } } as TutorData }]);
      } else if (stoppedRef.current || /abort/i.test(res.error ?? "")) {
        stoppedRef.current = false;
      } else {
        setHistory(prev => [...prev, { role: "model", text: `Error: ${res.error || "I couldn't set a good question just now. Please try again."}` }]);
      }
    } catch (err: any) {
      if (stoppedRef.current || /abort/i.test(err?.message ?? "")) stoppedRef.current = false;
      else setHistory(prev => [...prev, { role: "model", text: `Error: ${err.message || "Failed to establish connection."}` }]);
    } finally {
      setChatLoading(false);
    }
  };
  // The student checked their answer: keep it with the question, then the Tutor reacts to exactly what they answered.
  const checkPractice = (idx: number, picked: string[], nat: string) => {
    const msg = history[idx]; const pr = msg?.data?.practice; if (!pr) return;
    const natNum = Number(nat);
    const right = pr.questionType === "NAT"
      ? Number.isFinite(natNum) && !!pr.natAnswerRange && natNum >= pr.natAnswerRange.min && natNum <= pr.natAnswerRange.max
      : (() => { const c = [...(pr.correctOptionIds ?? [])].sort().join(","); return [...picked].sort().join(",") === c; })();
    const mine = pr.questionType === "NAT" ? nat.trim() : [...picked].sort().join(", ");
    const key = pr.questionType === "NAT" ? `${pr.natAnswerRange?.min}${pr.natAnswerRange && pr.natAnswerRange.max !== pr.natAnswerRange.min ? " to " + pr.natAnswerRange.max : ""}` : (pr.correctOptionIds ?? []).join(", ");
    setHistory(prev => prev.map((h, i) => (i === idx && h.data ? { ...h, data: { ...h.data, attempt: { picked, nat, right } } } : h)));
    void sendMessage(
      `I tried the ${pr.kind} question you set: "${pr.questionText}". My answer: ${mine || "(none)"}. The correct answer is ${key}, so my answer is ${right ? "RIGHT" : "WRONG"}. ${right ? "Tell me what made this one harder or easier than the original and what to try next." : "Tell me exactly where my reasoning most likely went wrong given my answer, then show the correct route briefly."} Keep it short and specific to my answer.`,
      `My answer to the ${pr.kind} question: ${mine || "(none)"}`
    );
  };

  // One send path for the text box and the quick buttons: the message is added to THIS conversation.
  const sendMessage = async (text: string, display?: string) => {
    if (!text.trim() || chatLoading || !qid) return;

    const userMsg = text.trim();
    setHistory(prev => [...prev, { role: "user", text: display ?? userMsg }]);
    setChatInput("");
    setChatLoading(true);

    try {
      // Re-map messages to prompt-friendly formats
      const brief = (h: (typeof history)[number]) => {
        const d = h.data;
        if (d?.practice) return `Practice question you set (${d.practice.kind}): ${d.practice.questionText}${d.attempt ? ` The student answered: ${d.attempt.picked.join(", ") || d.attempt.nat}, which was ${d.attempt.right ? "right" : "wrong"}.` : ""}`;
        if (d) return `${d.concept ?? ""} ${(d.steps ?? []).slice(0, 3).join(" ")}`.trim().slice(0, 900);
        return h.text;
      };
      const conversationHistory = history.slice(-8).map(h => ({ role: h.role, text: brief(h) }));

      const res = await AIService.chatFollowUp(qid, conversationHistory, userMsg, false);
      if (res.success && res.data) {
        setHistory(prev => [...prev, { role: "model", text: "Answer generated", data: res.data }]);
      } else if (stoppedRef.current || /abort/i.test(res.error ?? "")) {
        stoppedRef.current = false;
      } else {
        setHistory(prev => [...prev, { role: "model", text: `Error: ${res.error || "Failed to generate follow-up answer."}` }]);
      }
    } catch (err: any) {
      if (stoppedRef.current || /abort/i.test(err?.message ?? "")) stoppedRef.current = false;
      else setHistory(prev => [...prev, { role: "model", text: `Error: ${err.message || "Failed to establish connection."}` }]);
    } finally {
      setChatLoading(false);
    }
  };

  // Generate 8 diverse practice questions via Gemini and save them to separate category
  const handleGeneratePractice = async () => {
    if (!question) return;
    // GATE-level practice sets are Plus (daily limit) and Pro (full); the server enforces it too.
    if (!ent.loading && ent.tier === "free") {
      useToastStore.getState().show("GATE-level practice sets come with Rank and Topper.", "info");
      openUpgrade("GATE-level practice sets are part of Rank and Topper");
      return;
    }
    setGeneratingPractice(true); setPracticeReady(false);
    try {
      // bypassCache: true — this is an explicit user click asking for a fresh set, not a
      // background prefetch, so a cached identical set from an earlier click would defeat
      // the point (this was the source of "not unique" repeated practice questions).
      const set = await PracticeGenerator.generateDiversePracticeSet(question.topic, question.subject, true, question);
      setPracticeQuestions(set);

      // Save each question to IndexedDB and register dynamically in repository
      for (let idx = 0; idx < set.length; idx++) {
        const pq = set[idx];
        const qId = `ai_${Date.now()}_${idx}`;

        const correctIds = new Set(pq.correctOptionIds || []);
        if (pq.questionType !== "NAT" && correctIds.size === 0) {
          console.warn(`AI-generated question ${idx} is missing correctOptionIds; no option will be marked correct.`);
        }
        const compiledOptions = pq.options?.map(o => ({
          option_id: o.option_id,
          is_correct: correctIds.has(o.option_id),
          optionTextRaw: o.content,
          // AI-generated content (LaTeX, markdown tables, bold/italic) needs the same
          // parser as everything else, not a raw text node — that left math and tables
          // unformatted in the AI Generated section.
          contentAst: AIResponseParser.parse(o.content)
        })) || [];

        const renderableQ = {
          question_no: idx + 1,
          question_id: qId,
          question_type: pq.questionType || "MCQ",
          marks: pq.questionType === "NAT" ? 2 : 1,
          section: "AI Generated",
          subject: question.subject,
          topic: question.topic,
          difficulty: pq.difficulty === "Medium" ? "Moderate" : pq.difficulty as any,
          year: "AI",
          shift: "Gen",
          year_shift: "AI Generated",
          questionTextRaw: pq.questionText,
          contentAst: AIResponseParser.parse(pq.questionText),
          options: compiledOptions,
          nat_answer_range: pq.natAnswerRange,
          isAiGenerated: true,
          has_image: false,
          requires_latex: pq.questionText.includes("\\(") || pq.questionText.includes("\\[")
        };

        // Save to IndexedDB
        await IDBManager.saveAIGeneratedQuestion(renderableQ);

        // Register in active QuestionRepository mapping
        QuestionRepository.registerDynamicQuestion(renderableQ);
      }

      setExpandedPracticeId(0);
      setPracticeReady(true);
      if (!practiceOpenRef.current) useToastStore.getState().show("Your practice set is ready. Open Practice set to start.", "success");
    } catch (err) {
      console.warn("Failed generating practice set", err);
    } finally {
      setGeneratingPractice(false);
    }
  };

  // Export current session workspace sheets
  const handleExportText = (format: "TXT" | "MD") => {
    if (!question) return;

    let content = "";
    if (format === "MD") {
      content += `# AI Tutor Session - ${question.subject}\n`;
      content += `**Topic:** ${question.topic}\n`;
      content += `**Question:** ${question.question_text || "Custom Question"}\n\n`;
      content += `## Learning Conversation History\n\n`;

      history.forEach((h, idx) => {
        content += `### ${h.role === "user" ? "Student" : "Tutor"} (Message #${idx + 1})\n`;
        content += `${h.text}\n\n`;
        if (h.data) {
          content += `#### Concept\n${h.data.concept}\n\n`;
          content += `#### Steps\n${h.data.steps.map(s => `- ${s}`).join("\n")}\n\n`;
          if (h.data.shortcut) {
            content += `#### Shortcut\n${h.data.shortcut}\n\n`;
          }
        }
      });
    } else {
      content += `AI Tutor Session - ${question.subject}\n`;
      content += `Topic: ${question.topic}\n\n`;
      history.forEach((h, idx) => {
        content += `${h.role === "user" ? "Student" : "Tutor"}:\n${h.text}\n`;
        if (h.data) {
          content += `Concept: ${h.data.concept}\n`;
          content += `Steps:\n${h.data.steps.join("\n")}\n`;
        }
        content += `----------------------------------------\n`;
      });
    }

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ai-session-${qid}.${format === "MD" ? "md" : "txt"}`;
    link.click();
  };

  if (!mounted) return null;

  // No question chosen yet: show the Tutor home (pick from mistakes, bookmarks or search) instead of an empty workspace.
  if (!qid) return <TutorHome />;

  return (
    <MathJaxContext config={{
      loader: { load: ["input/tex", "output/chtml"] },
      tex: {
        inlineMath: [["\\(", "\\)"]],
        displayMath: [["\\[", "\\]"]],
      },
    }}>
      <WideFrame wide={wide}>
      <div className="tutor-shell w-full flex-1 min-h-0 flex flex-col gap-2.5 overflow-hidden">

        {/* Sticky Command Bar */}
        <header className="flex-none rounded-2xl bg-[var(--surface)] border border-[var(--border)] px-4 py-3 sticky top-0 z-50 flex flex-wrap md:flex-nowrap justify-between items-center gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              onClick={() => router.back()}
              className="p-1.5 hover:bg-[var(--surface-secondary)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-secondary)] transition"
              title="Go Back"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            {queueInfo && (
              <div className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] px-1.5 py-1" role="group" aria-label="Your queue">
                <button type="button" disabled={queueInfo.at <= 0} onClick={() => goQueue(-1)} aria-label="Previous question in the queue" className="grid h-7 w-7 cursor-pointer place-items-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--surface)] disabled:opacity-40"><ArrowLeft className="h-4 w-4" /></button>
                <span className="px-1 font-num text-xs font-bold text-[var(--text-primary)]">Queue {queueInfo.at + 1} of {queueInfo.ids.length}</span>
                <button type="button" disabled={queueInfo.at >= queueInfo.ids.length - 1} onClick={() => goQueue(1)} aria-label="Next question in the queue" className="grid h-7 w-7 cursor-pointer place-items-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--surface)] disabled:opacity-40"><ChevronRight className="h-4 w-4" /></button>
              </div>
            )}
            <div className="flex min-w-0 flex-1 items-center gap-2">
              {question && (
                <span className="block min-w-0 truncate text-xs font-bold text-[var(--text-secondary)]" title={`${question.subject} • ${question.topic}`}>
                  {question.subject} • {question.topic}
                </span>
              )}
            </div>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 md:w-auto md:shrink-0 md:flex-nowrap">
            {qid && <ItemActions questionId={qid} subject={question?.subject} topic={question?.topic} source="tutor" hideTeach />}
            <button type="button" onClick={() => setNotesOpen(true)} title="Notes on this question" aria-label="Notes on this question" className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-black tracking-normal text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] ${generatingNotes ? "gen-working" : notesReady ? "gen-ready" : ""}`}>{generatingNotes ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <NotebookPen className="h-4 w-4" aria-hidden />}<span className="max-xl:hidden">{generatingNotes ? "Drafting…" : notesReady ? "Notes ready" : "Notes"}</span>{notesReady && !generatingNotes ? <span className="gen-dot" aria-hidden /> : null}</button>
            <button type="button" onClick={() => setPracticeOpen(true)} title="Practice set" aria-label="Practice set" className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-black tracking-normal text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] ${generatingPractice ? "gen-working" : practiceReady ? "gen-ready" : ""}`}>{generatingPractice ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Sparkles className="h-4 w-4" aria-hidden />}<span className="max-xl:hidden">{generatingPractice ? "Generating…" : practiceReady ? "Set ready" : "Practice set"}</span>{practiceQuestions.length > 0 && !generatingPractice ? <span className="font-num">{practiceQuestions.length}</span> : null}{practiceReady && !generatingPractice ? <span className="gen-dot" aria-hidden /> : null}</button>

            {/* Bookmark button */}
            <button
              onClick={handleToggleBookmark}
              title={isRealBookmark ? "Remove the bookmark" : "Bookmark this question"} aria-label={isRealBookmark ? "Remove the bookmark" : "Bookmark this question"}
              className={`h-10 px-3 border rounded-lg transition flex items-center gap-1.5 text-xs font-black tracking-normal ${isRealBookmark
                ? "bg-amber-500/10 border-amber-500/30 text-amber-500"
                : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-muted)] hover:text-amber-500"
                }`}
            >
              <Bookmark className={`w-4 h-4 ${isRealBookmark ? "fill-amber-500" : ""}`} />
              <span className="max-xl:hidden">{isRealBookmark ? "Bookmarked" : "Bookmark"}</span>
            </button>

            {/* Save Shortcut button */}
            {explanation?.shortcut && (
              <button
                onClick={handleSaveShortcut}
                title="Save this shortcut" aria-label="Save this shortcut"
                className={`h-10 px-3 border rounded-lg transition flex items-center gap-1.5 text-xs font-black tracking-normal ${isShortcutBookmarked
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
                  : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-muted)] hover:text-emerald-500"
                  }`}
              >
                <Zap className={`w-4 h-4 ${isShortcutBookmarked ? "fill-emerald-500 text-emerald-500" : ""}`} />
                <span className="max-2xl:hidden">{isShortcutBookmarked ? "Shortcut Saved" : "Save Shortcut"}</span>
              </button>
            )}

            <MentorSwitch active="tutor" />
            <WideButton wide={wide} onToggle={toggleWide} />
            <TutorHeaderTail />
          </div>
        </header>

        {/* Workspace Body: 3-Column Layout */}
        <main className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0 rounded-2xl border border-[var(--border)]">

          {/* LEFT PANEL: Question Details */}
          <section className={`w-full border-r border-[var(--border)] bg-[var(--surface)] flex flex-col h-full overflow-hidden shrink-0 transition duration-300 ${isRightPanelCollapsed ? "lg:w-[50%]" : "lg:w-[34%] lg:min-w-[24rem] lg:max-w-[42rem]"
            }`}>
            {question ? (
              <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">

                {asked.length > 0 && (
                  <button type="button" onClick={() => setOpenQ(origOpen ? "" : "orig")} aria-expanded={origOpen}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)]/50 px-3 py-2.5 text-left">
                    <span className="min-w-0 flex-1"><span className="block text-xs font-extrabold text-[var(--text-primary)]">Original question</span>{!origOpen && <span className="block truncate text-[11px] text-[var(--text-muted)]">{question.subject} · {question.topic}</span>}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-200 ${origOpen ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                )}
                <div className={origOpen ? "space-y-6" : "hidden"}>
                {/* Meta details */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black tracking-normal text-[var(--text-muted)]">Question details</span>
                    <span className={`text-[10px] px-2 py-0.5 font-bold uppercase rounded-md ${question.difficulty === "Hard"
                      ? "bg-rose-500/10 text-rose-500"
                      : question.difficulty === "Medium"
                        ? "bg-amber-500/10 text-amber-500"
                        : "bg-emerald-500/10 text-emerald-500"
                      }`}>
                      {question.difficulty}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-[var(--text-primary)] leading-snug">
                    {question.subject}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] font-medium">
                    Topic: {question.topic}
                  </p>
                </div>

                {/* Question content AST */}
                <div className="p-4 bg-[var(--surface-secondary)]/50 border border-[var(--border-subtle)] rounded-xl leading-relaxed text-sm text-[var(--text-primary)] max-h-96 overflow-y-auto custom-scrollbar">
                  <AstNodeRenderer nodes={question.contentAst} />
                </div>

                {/* Options List */}
                <div className="space-y-2.5">
                  <span className="text-xs font-black tracking-normal text-[var(--text-muted)] block">Options</span>
                  {(question.question_type === "MCQ" || question.question_type === "MSQ") && question.options && (
                    <div className="space-y-2">
                      {question.options.map((o: any) => {
                        const isCorrect = o.is_correct;
                        return (
                          <div
                            key={o.option_id}
                            className={`p-3 border rounded-xl flex items-start gap-2.5 text-xs font-semibold ${isCorrect
                              ? "border-[var(--tint-peri-ink)] bg-[var(--tint-peri)] text-[var(--tint-peri-ink)]"
                              : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)]"
                              }`}
                          >
                            <span className="font-extrabold shrink-0">{o.option_id}.</span>
                            <div className="overflow-hidden break-words"><AstNodeRenderer nodes={o.contentAst} /></div>
                            {isCorrect && <CheckCircle className="w-3.5 h-3.5 ml-auto text-[var(--tint-peri-ink)] shrink-0 mt-0.5" />}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {question.question_type === "NAT" && question.nat_answer_range && (
                    <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-semibold font-num flex justify-between items-center">
                      <span>Correct answer range</span>
                      <span>{formatNatAnswer(question.nat_answer_range)}</span>
                    </div>
                  )}
                </div>

                </div>

                {/* Questions the Tutor set in this chat: the newest is open to try, the others fold into one line each */}
                {asked.map((a, n) => {
                  const id = `q${a.idx}`, open = openQ === id;
                  return (
                    <div key={id} id={`pq-${a.idx}`} className="scroll-mt-4 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                      <button type="button" onClick={() => setOpenQ(open ? "" : id)} aria-expanded={open} className="flex w-full cursor-pointer items-center gap-2.5 px-3 py-2.5 text-left">
                        <MentorLogo className="h-5" />
                        <span className="min-w-0 flex-1"><span className="block text-xs font-extrabold text-[var(--text-primary)]">{a.label} #{n + 1}{a.attempt ? (a.attempt.right ? " · correct" : " · tried") : ""}</span>{!open && <span className="block truncate text-[11px] text-[var(--text-muted)]">{(a.practice.questionText ?? "").replace(/\\\(|\\\)|\\\[|\\\]/g, "").slice(0, 90)}</span>}</span>
                        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                      {open && <PracticeAttempt key={id} p={a.practice} attempt={a.attempt} busy={chatLoading} onCheck={(picked, nat) => checkPractice(a.idx, picked, nat)} />}
                    </div>
                  );
                })}

                {/* Historical Attempt summary metrics */}
                <div className="p-4 bg-[var(--surface-secondary)]/30 border border-[var(--border-subtle)] rounded-xl space-y-2.5">
                  <span className="text-xs font-black tracking-normal text-[var(--text-muted)] block">Tutor Diagnostic logs</span>
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="bg-[var(--surface)] border border-[var(--border-subtle)] p-2 rounded-lg">
                      <span className="block text-[8px] font-black uppercase text-[var(--text-muted)]">Attempts</span>
                      <span className="text-xs font-bold text-[var(--text-primary)]">3 times</span>
                    </div>
                    <div className="bg-[var(--surface)] border border-[var(--border-subtle)] p-2 rounded-lg">
                      <span className="block text-[8px] font-black uppercase text-[var(--text-muted)]">Revision Pri.</span>
                      <span className="text-xs font-bold text-rose-500">Very high</span>
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center p-6 text-center text-xs text-[var(--text-muted)]">
                {questionMissing ? (
                  <span className="space-y-3">
                    <span className="block text-sm font-bold text-[var(--text-primary)]">This question is not on this device.</span>
                    <span className="block">It may belong to another GATE paper, or an AI question saved on another device.</span>
                    <a href="/ai-tutor" className="btn-main !h-10 !text-sm">Pick another question</a>
                  </span>
                ) : "Loading the question..."}
              </div>
            )}
          </section>

          {/* CENTER PANEL: Chat & Scrollable AI Cards (Width Flex-1) */}
          <section className="flex-1 bg-[var(--surface-secondary)]/20 flex flex-col h-full overflow-hidden relative min-w-0">

            {/* Scrollable list of cards & message history */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar">

              {loading && !questionMissing ? (
                <div className="w-full py-10"><MentorThinking label="The Tutor is working on this question" /></div>
              ) : !error && history.length === 0 && !explanation ? (
                <div className="w-full py-10 text-center"><p className="text-sm text-[var(--text-secondary)]">Stopped. Ask the Tutor to explain this question again whenever you are ready.</p><button type="button" onClick={() => setFetchTick((n) => n + 1)} className="btn-main mt-3 cursor-pointer">Explain this question</button></div>
              ) : error && history.length === 0 ? (
                <div className="flex w-full flex-wrap items-center gap-3 rounded-xl border border-rose-500/20 bg-rose-500/10 p-4 text-xs text-rose-600 dark:text-rose-400">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 flex-1">{error}</span>
                  {LIMIT_RE.test(error) && <button type="button" onClick={() => openUpgrade("More AI requests every day")} className="plan-cta plan-silver inline-flex h-9 shrink-0 cursor-pointer items-center rounded-xl px-4 text-xs font-extrabold">Upgrade</button>}
                </div>
              ) : (
                <div className="space-y-8 w-full">
                  {error && (
                    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-rose-500/20 bg-rose-500/10 p-4 text-xs text-rose-600 dark:text-rose-400">
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                      <span className="min-w-0 flex-1">{error}</span>
                      {LIMIT_RE.test(error) && <button type="button" onClick={() => openUpgrade("More AI requests every day")} className="plan-cta plan-silver inline-flex h-9 shrink-0 cursor-pointer items-center rounded-xl px-4 text-xs font-extrabold">Upgrade</button>}
                    </div>
                  )}
                  {history.map((msg, msgIdx) => {
                    const isModel = msg.role === "model";
                    const data = msg.data;

                    if (!isModel) {
                      return (
                        <motion.div
                          key={msgIdx}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex justify-end"
                        >
                          <div className="bg-[var(--rx-ink)] text-[var(--rx-bg)] rounded-2xl px-4 py-2.5 text-xs font-bold max-w-md shadow-sm">
                            {msg.text}
                          </div>
                        </motion.div>
                      );
                    }

                    if (!data) {
                      return (
                        <motion.div
                          key={msgIdx}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex justify-start"
                        >
                          <div className="bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] rounded-2xl px-4 py-2.5 text-xs font-medium max-w-md shadow-sm">
                            {msg.text}
                            {LIMIT_RE.test(msg.text) && <button type="button" onClick={() => openUpgrade("More AI requests every day")} className="plan-cta plan-silver mt-2 inline-flex h-8 cursor-pointer items-center rounded-lg px-3 text-[11px] font-extrabold">Upgrade</button>}
                          </div>
                        </motion.div>
                      );
                    }

                    // The first answer is the full explanation (the cards below). Everything after it is the conversation: a reply is a
                    // message in the same thread, not a second copy of the whole card set (which also repeated the diagnostic card).
                    if (data.practice) {
                      return (
                        <motion.div key={msgIdx} id={`reply-${msgIdx}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex scroll-mt-4 items-start gap-3">
                          <MentorLogo className="mt-1 h-9" mode="speak" />
                          <div className="min-w-0 flex-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-xs leading-relaxed shadow-sm">
                            <p className="font-semibold text-[var(--text-primary)]">{data.concept}</p>
                            <button type="button" onClick={() => { setOpenQ(`q${msgIdx}`); document.getElementById(`pq-${msgIdx}`)?.scrollIntoView({ behavior: "smooth", block: "center" }); }} className="pill-soft mt-2 cursor-pointer text-[11px]">{data.attempt ? (data.attempt.right ? "You got it right: view the question" : "View the question") : "Go to the question"}</button>
                          </div>
                        </motion.div>
                      );
                    }
                    if (msgIdx !== history.findIndex((m) => m.role === "model" && m.data && !m.data.practice)) {
                      return <TutorReply key={msgIdx} data={data} anchorId={`reply-${msgIdx}`} />;
                    }

                    // Render dynamic Collapsible Cards
                    return (
                      <motion.div
                        key={msgIdx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >

                     {/* 1. OVERVIEW CARD */}
                        <div id="card-overview" className="card-glass rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
                          <button
                            onClick={() => setExpandedCards(prev => ({ ...prev, overview: !prev.overview }))}
                            className="w-full flex justify-between items-center px-4 py-3 bg-[var(--surface-secondary)]/30 border-b border-[var(--border-subtle)] text-left"
                          >
                            <span className="text-xs font-extrabold uppercase text-[var(--text-primary)] tracking-wider flex items-center gap-1.5">
                              <BrainCircuit className="w-4 h-4 text-[var(--rx-acc)]" />
                              1. Concept Overview
                            </span>
                            {expandedCards.overview ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                          <AnimatePresence initial={false}>
                            {expandedCards.overview && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2, ease: "easeInOut" }}
                                className="overflow-hidden"
                              >
                                <div className="p-4 text-xs text-[var(--text-secondary)] font-semibold leading-relaxed">
                                  <AstNodeRenderer nodes={AIResponseParser.parse(data.concept)} />
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* 2. STEP BY STEP SOLUTION */}
                        {data.steps && data.steps.length > 0 && (
                          <div id="card-steps" className="card-glass rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
                            <button
                              onClick={() => setExpandedCards(prev => ({ ...prev, steps: !prev.steps }))}
                              className="w-full flex justify-between items-center px-4 py-3 bg-[var(--surface-secondary)]/30 border-b border-[var(--border-subtle)] text-left"
                            >
                              <span className="text-xs font-extrabold uppercase text-[var(--text-primary)] tracking-wider flex items-center gap-1.5">
                                <BookOpen className="w-4 h-4 text-emerald-500" />
                                2. Step-by-Step Proof & Solution
                              </span>
                              {expandedCards.steps ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                            <AnimatePresence initial={false}>
                              {expandedCards.steps && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2, ease: "easeInOut" }}
                                  className="overflow-hidden"
                                >
                                  <div className="p-4 space-y-3">
                                    {data.steps.map((step, idx) => (
                                      <div key={idx} className="flex gap-3 text-xs leading-relaxed text-[var(--text-secondary)] font-medium">
                                        <span className="font-extrabold text-[var(--rx-acc)] bg-[var(--surface-secondary)] px-2 py-0.5 rounded h-fit shrink-0 mt-0.5">Step {idx + 1}</span>
                                        <div className="flex-1 overflow-hidden"><AstNodeRenderer nodes={AIResponseParser.parse(step)} /></div>
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}

                        {/* 3. FORMULA SUMMARY CARD */}
                        {data.formulas && data.formulas.length > 0 && (
                          <div id="card-formulas" className="card-glass rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
                            <button
                              onClick={() => setExpandedCards(prev => ({ ...prev, formulas: !prev.formulas }))}
                              className="w-full flex justify-between items-center px-4 py-3 bg-[var(--surface-secondary)]/30 border-b border-[var(--border-subtle)] text-left"
                            >
                              <span className="text-xs font-extrabold uppercase text-[var(--text-primary)] tracking-wider flex items-center gap-1.5">
                                <Lightbulb className="w-4 h-4 text-amber-500" />
                                3. Key Formulas & LaTeX
                              </span>
                              {expandedCards.formulas ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                            <AnimatePresence initial={false}>
                              {expandedCards.formulas && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2, ease: "easeInOut" }}
                                  className="overflow-hidden"
                                >
                                  <div className="p-4 space-y-2.5">
                                    {data.formulas.map((form, idx) => (
                                      <div key={idx} className="p-2.5 bg-[var(--surface-secondary)]/50 rounded-xl flex items-center justify-between border border-[var(--border-subtle)] gap-4">
                                        <div className="text-xs font-semibold text-[var(--text-primary)] flex-1 overflow-hidden">
                                          <span className="font-extrabold mr-1">Formula {idx + 1}:</span>
                                          <AstNodeRenderer nodes={AIResponseParser.parse(form)} className="inline-block" />
                                        </div>
                                        <button
                                          onClick={() => {
                                            navigator.clipboard.writeText(form);
                                            useToastStore.getState().show("Formula copied to clipboard!");
                                          }}
                                          className="text-[9px] font-black uppercase text-[var(--rx-acc)] hover:underline shrink-0"
                                        >
                                          Copy
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}

                        {/* 4. SHORTCUT TRICK CARD */}
                        {data.shortcut && (
                          <div id="card-shortcut" className="card-glass rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
                            <button
                              onClick={() => setExpandedCards(prev => ({ ...prev, shortcut: !prev.shortcut }))}
                              className="w-full flex justify-between items-center px-4 py-3 bg-[var(--surface-secondary)]/30 border-b border-[var(--border-subtle)] text-left"
                            >
                              <span className="text-xs font-extrabold uppercase text-[var(--text-primary)] tracking-wider flex items-center gap-1.5">
                                <Zap className="w-4 h-4 text-[var(--rx-acc)]" />
                                4. Time-Saving Shortcut Trick
                              </span>
                              {expandedCards.shortcut ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                            <AnimatePresence initial={false}>
                              {expandedCards.shortcut && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2, ease: "easeInOut" }}
                                  className="overflow-hidden"
                                >
                                  <div className="p-4 text-xs text-[var(--text-secondary)] font-bold bg-[var(--surface-secondary)] leading-relaxed">
                                    <AstNodeRenderer nodes={AIResponseParser.parse(data.shortcut)} />
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}

                        {/* 5. INDIVIDUAL DIAGNOSTIC ALERT */}
                        {data.personalizedContextNotes && (
                          <div className="bg-rose-50/30 dark:bg-rose-950/5 border border-rose-500/20 rounded-2xl p-4 flex gap-3 items-start shadow-sm">
                            <HelpCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5 animate-pulse" />
                            <div className="flex-1 overflow-hidden">
                              <span className="block text-xs font-black tracking-normal text-rose-500 mb-0.5">Why YOU Made This Mistake (Diagnostic Insight)</span>
                              <div className="text-xs leading-relaxed text-[var(--text-secondary)] font-medium">
                                <AstNodeRenderer nodes={AIResponseParser.parse(data.personalizedContextNotes)} />
                              </div>
                            </div>
                          </div>
                        )}

                      </motion.div>
                    );
                  })}
                </div>
              )}

              {/* Chat processing state animation */}
              {chatLoading && (
                <div className="w-full"><MentorThinking label="The Tutor is replying" /></div>
              )}

              <div ref={chatBottomRef} />
            </div>

            {/* Bottom Panel: Interactive Follow-up Chat Input */}
            <div className="flex-none p-4 border-t border-[var(--border)] bg-[var(--surface)] space-y-3">

              {/* Dynamic Quick follow-up buttons (Part 10: Auto follow-up asks) */}
              {explanation && (
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {[
                    { label: "Harder question", prompt: "", ask: "harder" as const },
                    { label: "Simpler question", prompt: "", ask: "simpler" as const },
                    { label: "Another approach", prompt: "Is there another mathematical approach or alternative solution to solve this?" },
                    { label: "Shortcut", prompt: "Show me a fast elimination trick or mental shortcut rules." }
                  ].map((pill, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={chatLoading}
                      onClick={() => { if ("ask" in pill && pill.ask) void requestQuestion(pill.ask); else void sendMessage(pill.prompt); }}
                      className="text-[10px] px-2.5 py-1 bg-[var(--surface-secondary)] hover:bg-[var(--surface-secondary)] text-[var(--rx-acc)] font-extrabold uppercase rounded-lg border border-[var(--border)] transition cursor-pointer disabled:opacity-50"
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              )}

              <MentorComposer value={chatInput} onChange={setChatInput} onSubmit={() => void sendMessage(chatInput)} busy={chatLoading || loading} onStop={stopNow}
                disabled={loading} placeholder="Ask follow-up (why is option B wrong?)" label="Ask the Tutor a follow-up" submitId="send-chat-submit" maxW="max-w-none">
                <MenuSelect label="How should I explain" value={explainMode}
                  options={EXPLAIN_MODES.map((m) => ({ id: m as string, label: m === "Exam Oriented" ? "Exam focus" : m }))} onChange={setExplainMode} />
              </MentorComposer>
            </div>

          </section>

        </main>

        {/* Notes and the practice set open as windows, the way Study's tools do, so the workspace is just the question and the teaching. */}
        <DeskModal open={notesOpen} onClose={() => setNotesOpen(false)} title="Notes on this question" status={generatingNotes ? "working" : notesReady ? "ready" : null} statusLabel={generatingNotes ? "Drafting notes…" : "Notes drafted"} onSeen={() => setNotesReady(false)}>
          <div className="space-y-4">
                {/* Personal notes attachments editor */}
                <div className="space-y-2 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black tracking-normal text-[var(--text-muted)]">Workspace notes</span>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => setNotesPreviewMode(prev => !prev)}
                        className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded border cursor-pointer ${
                          notesPreviewMode ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20" : "text-[var(--text-muted)] border-[var(--border-subtle)] hover:bg-[var(--surface-secondary)]"
                        }`}
                        title="Toggle rendered markdown preview"
                      >
                        {notesPreviewMode ? "Editing" : "Preview"}
                      </button>
                      <button
                        onClick={handleAutoNotes}
                        disabled={generatingNotes}
                        className="text-[9px] font-extrabold uppercase bg-[var(--surface-secondary)]0/10 text-[var(--rx-acc)] px-2 py-0.5 rounded border border-[var(--border)] cursor-pointer disabled:opacity-50"
                      >
                        {generatingNotes ? "Drafting..." : "Auto Notes"}
                      </button>
                      <button
                        onClick={handleSaveNotes}
                        className="text-[9px] font-extrabold uppercase bg-[var(--rx-ink)] text-[var(--rx-bg)] px-2 py-0.5 rounded shadow-sm cursor-pointer"
                      >
                        Save Notes
                      </button>
                    </div>
                  </div>
                  {notesPreviewMode ? (
                    <div className="w-full min-h-24 p-2.5 text-xs border border-[var(--border-subtle)] rounded-lg bg-[var(--surface-secondary)] text-[var(--text-primary)] font-semibold leading-relaxed">
                      {personalNotes.trim() ? (
                        <AstNodeRenderer nodes={AIResponseParser.parse(personalNotes)} />
                      ) : (
                        <span className="text-[var(--text-muted)]">Nothing to preview yet.</span>
                      )}
                    </div>
                  ) : (
                    <textarea
                      placeholder="Type personal study observations, key shortcuts to keep, or notes here... (Markdown & LaTeX supported)" aria-label="Type personal study observations, key shortcuts to keep, or notes here... (Markdown & LaTeX supported)"
                      value={personalNotes}
                      onChange={(e) => setPersonalNotes(e.target.value)}
                      className="w-full h-24 p-2 text-xs border border-[var(--border-subtle)] rounded-lg bg-[var(--surface-secondary)] text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--rx-acc)] font-semibold"
                    />
                  )}
                </div>


            <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--text-primary)]"><input type="checkbox" checked={reviseNote} onChange={(e) => setReviseNote(e.target.checked)} className="h-4 w-4" /> Revise this note later</label>
            <p className="text-xs text-[var(--text-secondary)]">Saved notes also appear in Review, under Notes, with every other note you keep.</p>
          </div>
        </DeskModal>
        <DeskModal open={practiceOpen} onClose={() => setPracticeOpen(false)} title="Practice set" wide status={generatingPractice ? "working" : practiceReady ? "ready" : null} statusLabel={generatingPractice ? "Generating…" : "Set ready"} onSeen={() => setPracticeReady(false)}>
          <div className="space-y-4">
                {/* Dynamic practice generation trigger & list */}
                <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-black tracking-normal text-[var(--text-muted)]">Dynamic practice set</span>
                      {practiceQuestions.length > 0 && (
                        <span className="flex items-center gap-1 text-[8px] font-black tracking-normal bg-amber-500/10 text-amber-600 dark:text-amber-400 px-1.5 py-0.5 rounded" title="AI-generated practice — not official GATE questions">
                          <Sparkles className="w-2.5 h-2.5" />
                          AI Generated
                        </span>
                      )}
                    </div>
                    <button
                      onClick={handleGeneratePractice}
                      disabled={generatingPractice}
                      className="text-[9px] font-extrabold uppercase bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded shadow-sm disabled:opacity-50 cursor-pointer"
                    >
                      {generatingPractice ? "Generating..." : "Generate Set"}
                    </button>
                  </div>

                  {generatingPractice ? (
                    <div className="flex items-center gap-2 justify-center py-4 text-xs text-[var(--text-muted)] font-bold">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-500" />
                      <span>Compiling 8 diverse test questions...</span>
                    </div>
                  ) : practiceQuestions.length === 0 ? (
                    <div className="p-4 text-center border border-dashed border-[var(--border-subtle)] rounded-xl text-[10px] text-[var(--text-muted)] font-semibold">
                      No custom practice questions compiled yet.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {practiceQuestions.map((q, idx) => {
                        const isExpanded = expandedPracticeId === idx;
                        return (
                          <div 
                            key={idx} 
                            className="bg-[var(--surface-secondary)]/50 border border-[var(--border-subtle)] rounded-xl overflow-hidden shadow-sm hover:shadow transition"
                          >
                            <button
                              type="button"
                              onClick={() => setExpandedPracticeId(isExpanded ? null : idx)}
                              className="w-full flex items-center justify-between p-3 text-left focus:outline-none cursor-pointer bg-[var(--surface-secondary)]/30 border-b border-[var(--border-subtle)]/40 hover:bg-[var(--surface-secondary)] transition-colors"
                            >
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 text-xs font-black tracking-normal text-[var(--text-muted)]">
                                  <span className="text-emerald-600 dark:text-emerald-400">Question {idx + 1}</span>
                                  <span>•</span>
                                  <span>{q.questionType || "MCQ"}</span>
                                  <span>•</span>
                                  <span>{q.difficulty || "Medium"}</span>
                                  <span>•</span>
                                  <span className="flex items-center gap-0.5 text-amber-600 dark:text-amber-400">
                                    <Sparkles className="w-2.5 h-2.5" /> AI
                                  </span>
                                </div>
                                {!isExpanded && (
                                  <p className="text-[11px] font-bold text-[var(--text-secondary)] truncate mt-1 leading-relaxed">
                                    {q.questionText}
                                  </p>
                                )}
                              </div>
                              <span className="text-[var(--text-muted)] ml-2 shrink-0">
                                {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                              </span>
                            </button>
                            
                            {isExpanded && (
                              <div className="p-3.5 space-y-3.5 text-xs">
                                <div>
                                  <span className="text-xs font-black tracking-normal text-[var(--text-muted)] block mb-1">Question text</span>
                                  <div className="font-bold text-[var(--text-primary)] leading-relaxed bg-[var(--surface)] p-3 border border-[var(--border-subtle)] rounded-xl whitespace-pre-wrap">
                                    <AstNodeRenderer nodes={AIResponseParser.parse(q.questionText)} />
                                  </div>
                                </div>

                                {q.options && q.options.length > 0 && (
                                  <div className="space-y-1.5">
                                    <span className="text-xs font-black tracking-normal text-[var(--text-muted)] block">Options</span>
                                    <div className="grid grid-cols-1 gap-1.5">
                                      {q.options.map(opt => {
                                        const isCorrect = (q.correctOptionIds || []).includes(opt.option_id);
                                        return (
                                          <div 
                                            key={opt.option_id}
                                            className={`p-2.5 rounded-lg border text-xs font-semibold flex items-start gap-2 ${
                                              isCorrect
                                                ? "bg-[var(--tint-peri)] border-[var(--tint-peri-ink)] text-[var(--tint-peri-ink)] font-bold"
                                                : "bg-[var(--surface)] border-[var(--border-subtle)] text-[var(--text-secondary)]"
                                            }`}
                                          >
                                            <span className="font-black shrink-0">{opt.option_id}.</span>
                                            <div className="flex-1 overflow-hidden">
                                              <AstNodeRenderer nodes={AIResponseParser.parse(opt.content)} />
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                )}

                                {q.natAnswerRange && (
                                  <div className="p-2.5 bg-green-500/10 border border-green-500/30 rounded-lg text-green-700 dark:text-green-400 font-bold text-xs flex justify-between">
                                    <span>NAT Range:</span>
                                    <span className="font-num">{q.natAnswerRange.min} - {q.natAnswerRange.max}</span>
                                  </div>
                                )}

                                {q.explanation && (
                                  <div className="border-t border-[var(--border-subtle)] pt-3 space-y-1">
                                    <span className="text-xs font-black tracking-normal text-[var(--text-muted)] block">Proof & Explanation</span>
                                    <div className="p-3 bg-[var(--surface)] border border-[var(--border-subtle)] rounded-xl text-[11px] leading-relaxed text-[var(--text-secondary)] font-medium whitespace-pre-wrap">
                                      <AstNodeRenderer nodes={AIResponseParser.parse(q.explanation)} />
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>


          </div>
        </DeskModal>

      </div>
      </WideFrame>
    </MathJaxContext>
  );
}


/** A question the Tutor set (Harder / Simpler) and the student's attempt at it. Both live in the saved thread. */
type PracticeAsk = AIPracticeQuestion & { kind: "harder" | "simpler"; sparkId?: string };
type Attempt = { picked: string[]; nat: string; right: boolean };
type TutorData = AIExplanation & { practice?: PracticeAsk; attempt?: Attempt };

/** AI limit messages ("You've used your free AI tries ...", daily limit): they carry an Upgrade button. */
const LIMIT_RE = /free AI tries|daily (AI )?limit|requests a day|upgrade to (Rank|Topper)|limit reached/i;

/** A follow-up answer in the thread: the Mentor's logo, the point first, then the steps, formulas and a shortcut when there are any. */
function TutorReply({ data, anchorId }: { data: AIExplanation; anchorId: string }) {
  const steps = (data.steps ?? []).filter(Boolean);
  const formulas = (data.formulas ?? []).filter(Boolean);
  return (
    <motion.div id={anchorId} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="flex scroll-mt-4 items-start gap-3">
      <MentorLogo className="mt-1 h-9" mode="speak" />
      <div className="min-w-0 flex-1 space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-xs leading-relaxed text-[var(--text-primary)] shadow-sm">
        {data.concept && <div className="text-sm font-semibold"><AstNodeRenderer nodes={AIResponseParser.parse(data.concept)} /></div>}
        {steps.length > 0 && (
          <ol className="space-y-2.5">{steps.map((st, i) => (
            <li key={i} className="flex gap-2.5"><span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--text-primary)] text-[10px] font-extrabold text-[var(--background)]">{i + 1}</span><div className="min-w-0 flex-1 text-[var(--text-secondary)]"><AstNodeRenderer nodes={AIResponseParser.parse(st)} /></div></li>
          ))}</ol>
        )}
        {formulas.length > 0 && <div className="space-y-1 rounded-xl bg-[var(--surface-secondary)] p-2.5">{formulas.map((f, i) => <div key={i}><AstNodeRenderer nodes={AIResponseParser.parse(f)} /></div>)}</div>}
        {data.shortcut && <div className="rounded-xl bg-[var(--surface-secondary)]0/10 p-2.5"><span className="mb-0.5 flex items-center gap-1 font-extrabold text-[var(--rx-acc)]"><Zap className="h-3.5 w-3.5" aria-hidden /> Shortcut</span><AstNodeRenderer nodes={AIResponseParser.parse(data.shortcut)} /></div>}
      </div>
    </motion.div>
  );
}

/** One question to try: pick or type an answer, check it, see the result and the reasoning. The Tutor's reply about the answer lands in the chat. */
function PracticeAttempt({ p, attempt, busy, onCheck }: { p: PracticeAsk; attempt?: Attempt; busy: boolean; onCheck: (picked: string[], nat: string) => void }) {
  const [picked, setPicked] = useState<string[]>(attempt?.picked ?? []);
  const [nat, setNat] = useState(attempt?.nat ?? "");
  const done = !!attempt;
  const isNat = p.questionType === "NAT";
  const correct = p.correctOptionIds ?? [];
  const can = isNat ? nat.trim() !== "" : picked.length > 0;
  const toggle = (id: string) => { if (done) return; setPicked((s) => (p.questionType === "MSQ" ? (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]) : [id])); };
  return (
    <div className="space-y-3 border-t border-[var(--border)] px-3 py-3 text-sm leading-relaxed text-[var(--text-primary)]">
      <p className="text-[11px] font-bold text-[var(--text-muted)]">{p.questionType === "MSQ" ? "Pick all that apply" : p.questionType === "NAT" ? "Type a number" : "Pick one"}</p>
      <div className="text-[var(--text-primary)]"><AstNodeRenderer nodes={AIResponseParser.parse(p.questionText ?? "")} /></div>
      {!isNat && (
        <div className="space-y-2" role={p.questionType === "MSQ" ? "group" : "radiogroup"}>
          {(p.options ?? []).map((o) => {
            const on = picked.includes(o.option_id), isRight = correct.includes(o.option_id);
            const tone = done ? (isRight ? "border-emerald-600 bg-emerald-500/12" : on ? "border-rose-600 bg-rose-500/12" : "border-[var(--border)] opacity-70") : on ? "border-[var(--text-primary)] bg-[var(--surface-secondary)]" : "border-[var(--border)] hover:bg-[var(--surface-secondary)]";
            return (
              <button key={o.option_id} type="button" disabled={done} onClick={() => toggle(o.option_id)} role={p.questionType === "MSQ" ? "checkbox" : "radio"} aria-checked={on}
                className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl border-2 px-3 py-2 text-left text-xs font-semibold transition-colors ${tone}`}>
                <span className="font-extrabold">{o.option_id}.</span><span className="min-w-0 flex-1 break-words"><AstNodeRenderer nodes={AIResponseParser.parse(o.content ?? "")} /></span>
              </button>
            );
          })}
        </div>
      )}
      {isNat && <input value={nat} onChange={(e) => setNat(e.target.value)} disabled={done} inputMode="decimal" aria-label="Your answer" placeholder="Your answer" className="h-10 w-40 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 font-num text-[var(--text-primary)] disabled:opacity-80" />}
      {!done ? (
        <button type="button" onClick={() => onCheck(picked, nat)} disabled={!can || busy} className="pill-ink cursor-pointer disabled:opacity-40">Check my answer</button>
      ) : (
        <div className="space-y-2">
          <p className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${attempt!.right ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-rose-500/15 text-rose-700 dark:text-rose-300"}`}>{attempt!.right ? "Correct" : `Not quite. Answer: ${isNat ? `${p.natAnswerRange?.min}${p.natAnswerRange && p.natAnswerRange.max !== p.natAnswerRange.min ? " to " + p.natAnswerRange.max : ""}` : correct.join(", ")}`}</p>
          {p.explanation && <div className="rounded-xl bg-[var(--surface-secondary)] p-3 text-xs"><AstNodeRenderer nodes={AIResponseParser.parse(p.explanation)} /></div>}
          <p className="text-[11px] text-[var(--text-muted)]">The Tutor&apos;s reply about your answer is in the chat.{p.sparkId ? " This question is saved to Spark." : ""}</p>
        </div>
      )}
    </div>
  );
}
