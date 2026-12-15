/** Reads a job description and picks the skills it names, so the mock can ask about them. Works only in the browser from the text you paste; nothing is stored. */
import type { BankQ } from "@/lib/interview/company-banks";
type Skill = { id: string; label: string; re: RegExp; qs: string[] };
const S = (id: string, label: string, re: string, qs: string[]): Skill => ({ id, label, re: new RegExp(`(^|[^a-z0-9+#])(${re})(?![a-z0-9+#])`, "i"), qs });

export const SKILLS: Skill[] = [
  S("csharp", "C#", "c#|csharp", ["What is the difference between a class and a struct in C#, and when does it matter?", "Explain async and await in C#. What happens if you call .Result on a Task?"]),
  S("dotnet", ".NET", "\\.net|asp\\.net|dotnet|net core", ["Explain the ASP.NET Core request pipeline and where middleware fits.", "How does dependency injection work in ASP.NET Core? Explain the three lifetimes."]),
  S("java", "Java", "java", ["Explain how HashMap works internally in Java.", "What is the difference between checked and unchecked exceptions?"]),
  S("python", "Python", "python", ["What is the difference between a list and a tuple, and why does it matter?", "Explain how Python manages memory and what the GIL does."]),
  S("js", "JavaScript", "javascript|js|ecmascript", ["Explain closures in JavaScript with an example where they cause a bug.", "What is the event loop? Explain what runs first: a promise callback or setTimeout."]),
  S("ts", "TypeScript", "typescript|ts", ["What does TypeScript give you over JavaScript, and what does it not protect you from at runtime?"]),
  S("react", "React", "react(?:\\.js|js)?", ["Explain how React decides to re-render, and how you would stop an unneeded re-render.", "When would you use useEffect, and what are common mistakes with its dependency array?"]),
  S("next", "Next.js", "next\\.js|nextjs", ["Explain the difference between server and client rendering in Next.js and when you would pick each."]),
  S("node", "Node.js", "node\\.js|nodejs|node", ["Explain how Node handles many requests with one thread."]),
  S("angular", "Angular", "angular", ["Explain change detection in Angular."]),
  S("sql", "SQL", "sql|t-sql|tsql|mysql|postgres(?:ql)?|sql server", ["Explain INNER JOIN and LEFT JOIN, and what happens to rows with no match.", "How does an index speed up a query, and when does it not help?", "Write the idea for finding the second highest salary and explain two ways."]),
  S("nosql", "NoSQL", "nosql|mongodb|cassandra|dynamodb|redis", ["When would you pick a NoSQL store over a relational database, and what do you give up?"]),
  S("api", "REST APIs", "rest|restful|api|apis|web api", ["What makes an API RESTful? Explain idempotency with PUT and POST.", "How would you version and secure a public API?"]),
  S("microservices", "Microservices", "microservices?|distributed systems?", ["What are the costs of microservices compared with a monolith, and when would you not use them?"]),
  S("sd", "System design", "system design|scalab\\w+|high availability|architecture", ["How would you scale a read-heavy service? Talk about caching, replicas and their downsides."]),
  S("azure", "Azure", "azure", ["Which Azure services would you use to host a web app with a database, and why?"]),
  S("aws", "AWS", "aws|amazon web services|ec2|s3|lambda", ["Explain the difference between EC2 and Lambda and when you would use each."]),
  S("gcp", "Google Cloud", "gcp|google cloud", ["What would you use on Google Cloud to run a containerised service, and why?"]),
  S("docker", "Docker", "docker|containers?", ["What is the difference between a container and a virtual machine?", "Explain a Dockerfile for a web app and how you would keep the image small."]),
  S("k8s", "Kubernetes", "kubernetes|k8s", ["Explain pods, deployments and services in Kubernetes in simple words."]),
  S("cicd", "CI/CD and DevOps", "ci/cd|cicd|devops|jenkins|github actions|azure devops|pipelines?", ["Describe a CI/CD pipeline you would build for a web app and how you would roll back a bad release."]),
  S("git", "Git", "git|github|gitlab", ["Explain the difference between merge and rebase, and when you would avoid rebase."]),
  S("dsa", "Data structures and algorithms", "data structures?|algorithms?|dsa|problem solving", ["How would you detect a cycle in a linked list?", "Explain the time complexity of searching in a hash map, a balanced tree and a sorted array."]),
  S("oop", "OOP and design patterns", "oop|object[- ]oriented|design patterns?|solid", ["Explain the SOLID principles with one real example for any two of them.", "Describe a design pattern you have used and why."]),
  S("testing", "Testing", "unit tests?|testing|tdd|qa|selenium|jest|xunit|nunit", ["What makes a good unit test, and what do you not unit test?"]),
  S("security", "Security", "security|oauth|jwt|authentication|authorisation|authorization", ["Explain how JWT authentication works and its main risks."]),
  S("ml", "Machine learning", "machine learning|ml|deep learning|tensorflow|pytorch|scikit", ["Explain overfitting and two ways to reduce it."]),
  S("genai", "Generative AI", "genai|gen ai|llm|llms|rag|prompt|openai|claude|gemini", ["Explain RAG: what problem it solves and where it can fail.", "How would you reduce wrong answers from an LLM in a product?"]),
  S("linux", "Linux", "linux|unix|bash|shell", ["What commands would you use to find why a server is slow?"]),
  S("agile", "Agile and Scrum", "agile|scrum|kanban|sprint", ["How does a sprint work, and what do you do when work will not fit in it?"]),
];

export type Picked = { skills: Skill[]; roleLine: string };
export function readJd(jd: string): Picked {
  const skills = SKILLS.filter((s) => s.re.test(jd));
  const roleLine = (jd.split(/\r?\n/).map((l) => l.trim()).find((l) => /engineer|developer|analyst|intern|tester|architect|consultant|programmer/i.test(l) && l.length < 90) ?? "").replace(/^[-*•\s]+/, "");
  return { skills, roleLine };
}

/** Pulls likely project or experience lines out of resume text: bullets or sentences with a verb and a tool. */
export function resumeLines(resume: string): string[] {
  return resume.split(/\r?\n/).map((l) => l.replace(/^[-*•·\s]+/, "").trim()).filter((l) => l.length > 35 && l.length < 220 && /\b(built|developed|designed|implemented|created|led|optimi[sz]ed|migrated|integrated|deployed|reduced|improved|automated|wrote|worked)\b/i.test(l)).slice(0, 12);
}

/** Builds the round: one or two questions per skill the JD names, deep-dives on the resume's own lines, then fit questions. */
export function buildJdRound(jd: string, resume: string, company: string, total: number): BankQ[] {
  const { skills, roleLine } = readJd(jd);
  const out: BankQ[] = [];
  const co = company.trim() || "this company";
  out.push({ kind: "hr", q: roleLine ? `Tell me about yourself and why you fit the role: ${roleLine}.` : "Tell me about yourself and why you fit this role." });
  const lines = resumeLines(resume), withSkill = (s: Skill) => lines.find((l) => s.re.test(l));
  for (const s of skills) {
    const hit = withSkill(s);
    if (hit) out.push({ kind: "technical", q: `Your resume says: "${hit}". Walk me through your exact part, a decision you made and what you would change.` });
    out.push({ kind: "technical", q: s.qs[0] });
  }
  for (const s of skills) if (s.qs[1]) out.push({ kind: "technical", q: s.qs[1] });
  for (const l of lines) if (!out.some((o) => o.q.includes(l))) out.push({ kind: "behavioural", q: `Tell me about this on your resume: "${l}". What was hard, and what did you do yourself?` });
  out.push({ kind: "behavioural", q: "Tell me about a time you had to learn a skill from this job description quickly." });
  out.push({ kind: "hr", q: `Why do you want to work at ${co}, and what is the first thing you would like to improve or build?` });
  const head = out.slice(0, 1), tail = out.slice(-2), mid = out.slice(1, -2);
  return [...head, ...mid.slice(0, Math.max(0, total - 3)), ...tail].slice(0, total);
}
