/** Company-style question banks. These are NOT leaked or "actual" questions from any named company: they are the kinds of questions each type of employer commonly leans on. Type a company name and it is woven into the "why us" questions. */
export type QKind = "technical" | "behavioural" | "hr";
export type BankQ = { q: string; kind: QKind };
export type Bank = { id: string; label: string; blurb: string; examples: string; qs: BankQ[] };

export const BANKS: Bank[] = [
  { id: "service", label: "Service and mass hiring", blurb: "Fundamentals, one language, SQL, communication.", examples: "large IT services firms and campus drives", qs: [
    { kind: "hr", q: "Tell me about yourself in two minutes." },
    { kind: "technical", q: "What are the four pillars of object-oriented programming? Give a small real example of each." },
    { kind: "technical", q: "What is the difference between an array and a linked list? When would you pick each?" },
    { kind: "technical", q: "Explain INNER JOIN, LEFT JOIN and when you would use each. What happens to NULLs?" },
    { kind: "technical", q: "What is the difference between a process and a thread?" },
    { kind: "technical", q: "What is normalisation? Explain first, second and third normal form with one example." },
    { kind: "technical", q: "What is the difference between abstract class and interface?" },
    { kind: "technical", q: "Explain how you would reverse a string without using a built-in function, and its time complexity." },
    { kind: "behavioural", q: "Tell me about a group project. What exactly was your part?" },
    { kind: "hr", q: "Are you willing to relocate, work in shifts or join a project in a different technology? Why?" },
    { kind: "hr", q: "Why do you want to join {company}?" },
    { kind: "hr", q: "Where do you see yourself in five years?" },
  ] },
  { id: "product", label: "Product companies", blurb: "Problem solving, depth, design thinking, ownership.", examples: "product and large tech companies", qs: [
    { kind: "technical", q: "Given an array of numbers, find two that add up to a target. Walk me through the brute force, then a faster way, and the cost of each." },
    { kind: "technical", q: "How would you detect a cycle in a linked list? Explain two approaches." },
    { kind: "technical", q: "When would you choose a hash map over a sorted structure, and what are the worst cases of a hash map?" },
    { kind: "technical", q: "Design a URL shortener at a high level: API, storage, how you generate IDs, and what breaks first at scale." },
    { kind: "technical", q: "Your API is slow in production. How do you find out why? Walk me through your steps." },
    { kind: "technical", q: "Explain how a database index works and when an index makes a query slower." },
    { kind: "technical", q: "What is the difference between optimistic and pessimistic locking? Give one case for each." },
    { kind: "behavioural", q: "Tell me about the hardest technical problem you solved and how you knew it was solved." },
    { kind: "behavioural", q: "Describe a time you disagreed with a technical decision. What did you do?" },
    { kind: "behavioural", q: "Tell me about something you built that you owned from start to finish." },
    { kind: "hr", q: "Why do you want to work at {company}, and what would you want to build there?" },
  ] },
  { id: "startup", label: "Startups", blurb: "Shipping, ownership, product sense, speed.", examples: "early and growth stage startups", qs: [
    { kind: "behavioural", q: "Tell me about something you built and shipped on your own. What did users or teammates think?" },
    { kind: "technical", q: "You have two days to ship a small feature and the design is unclear. What do you do first?" },
    { kind: "technical", q: "How do you decide what to test when there is no time to test everything?" },
    { kind: "technical", q: "Walk me through how you would deploy a web app so a small team can release safely several times a day." },
    { kind: "technical", q: "What would you change in our product if you joined tomorrow? (Pick any app you know and answer for it.)" },
    { kind: "behavioural", q: "Describe a time you learned a new tool or language fast to finish a task." },
    { kind: "behavioural", q: "Tell me about a time you made a mistake in production. What did you do in the first hour?" },
    { kind: "hr", q: "Why {company} and why a startup instead of a large company?" },
    { kind: "hr", q: "How do you feel about unclear requirements and changing priorities?" },
  ] },
  { id: "captive", label: "Captive centres and enterprises", blurb: "Fundamentals across databases, systems and process.", examples: "global capability centres, banks and large enterprises", qs: [
    { kind: "technical", q: "Explain ACID properties with a bank transfer example." },
    { kind: "technical", q: "What is a deadlock? How can it happen in a database and how is it handled?" },
    { kind: "technical", q: "What happens when you type a URL into the browser and press enter?" },
    { kind: "technical", q: "Explain the difference between authentication and authorisation, and how you would secure an API." },
    { kind: "technical", q: "What is the difference between a clustered and a non-clustered index?" },
    { kind: "technical", q: "How do you make sure a change does not break existing features? Describe your testing approach." },
    { kind: "behavioural", q: "Tell me about a time you followed a process even when it slowed you down. Why?" },
    { kind: "behavioural", q: "Describe how you work with people in a different team or time zone." },
    { kind: "hr", q: "Why do you want to join {company}? What do you know about what they do?" },
    { kind: "hr", q: "How do you handle pressure near a release or audit?" },
  ] },
];
export const bankOf = (id: string) => BANKS.find((b) => b.id === id) ?? BANKS[0];
export const withCompany = (q: string, name: string) => q.replaceAll("{company}", name.trim() || "this company");
