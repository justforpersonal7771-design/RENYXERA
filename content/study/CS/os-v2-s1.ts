import type { Topic } from "@/lib/study/schema";

/**
 * Operating Systems chapter S1 "Processes, threads and inter-process communication" (29 Nov 2026). Program against process, the five states and their legal transitions, the PCB and the context switch,
 * fork, exec, wait and exit with process-tree counting, zombies and orphans, threads (what they share, what each owns, user and kernel threads), and IPC (shared memory, message passing, pipes, signals).
 * Real GATE questions (texts from public/data/questions.json), each re-solved here: 2024 FN Q26 (B, C), 2024 AN Q12 (A, B), 2020 FN Q18 (C), 2023 FN Q22 (B, C, D), 2017 AN Q14 (B), 2017 FN Q25 (D),
 * 2024 FN Q12 (D), 2026 FN Q63 (4), 2024 FN Q53 (14), 2019 FN Q29 (31).
 * Programs compiled and run with gcc: the fork-tree counts of the three code questions (the fork rule modelled by recursion).
 */
export const chapterS1: Topic = {
  id: "cs.os.v2.proc1",
  title: "Processes, threads and inter-process communication",
  no: "S1",
  book: [
    { t: "p", text: "A **program** is a file of instructions on the disk. A **process** is that program **running**: the code, its data, a stack, the open files and the state of the processor, all owned by one running activity. Ten users running the same editor are ten processes of one program. Everything the OS does with the processor is expressed in processes, so this is the central chapter of the subject." },
    { t: "p", text: "Ten real GATE questions come from this chapter. They are small: the states and moves of a process, what a context switch saves, what threads share, and the counting of processes created by `fork`. None is long, and all of them are solved by a few facts that this chapter states once." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["draw the process state diagram and say which transitions are possible;", "say what a context switch saves and when one happens;", "count the processes and the printed lines of a program that calls fork;", "say what threads of one process share and what each owns;", "compare user-level and kernel-level threads;", "describe the ways processes communicate."] },

    { t: "h2", text: "The states of a process" },
    { t: "p", text: "A process spends its life in a handful of **states**. **New**: being created. **Ready**: able to run, waiting for the processor. **Running**: executing on the processor. **Waiting** (blocked): waiting for an event such as the end of an I/O operation. **Terminated**: finished. A single processor has one running process at most; the others are ready or waiting." },
    { t: "p", text: "The moves between the states are fixed by what causes them. **Ready → Running**: the scheduler dispatches the process. **Running → Waiting**: the process asks for I/O or waits for an event. **Waiting → Ready**: the event happens (the I/O completes). **Running → Ready**: the scheduler **preempts** the process, because its time slice has ended or a more important process is ready (only in a preemptive system). **Running → Terminated**: the process ends. **New → Ready** admits a new process." },
    { t: "fig", id: "s1-d1" },
    { t: "fig", id: "s1-f1" },
    { t: "p", text: "The moves that **cannot** happen are as important. A waiting process cannot go straight to running: when its event occurs it becomes **ready** and must wait for the scheduler. A ready process cannot go to waiting: only a running process can ask for I/O. That settles GATE 2024: the moves that are not possible are **Waiting to Running (B)** and **Ready to Waiting (C)**; Running to Ready and Running to Terminated are possible." },
    { t: "ex", id: "s1-e1" },
    { t: "p", text: "GATE 2020 gives four statements for a preemptive system: a running process can move to ready (I), a ready process can move to running (II), a blocked process can move to running (III), a blocked process can move to ready (IV). I, II and IV are possible and III is not, so the answer is **I, II and IV (C)**." },
    { t: "ex", id: "s1-e2" },

    { t: "h2", text: "The process control block and the context switch" },
    { t: "p", text: "The OS keeps, for every process, a record called the **process control block** (PCB). It holds the process identifier, the state, the saved **program counter** and **registers**, the memory-management information (the **page table** or its base register), the open files, accounting data and scheduling information. The PCB is everything the OS needs to stop the process and start it again later." },
    { t: "p", text: "A **context switch** is the change of the processor from one process to another. The kernel saves the state of the running process in its PCB, chooses another process, loads that process's saved state and resumes it. The time spent is **pure overhead**: no user work is done. It depends on the hardware and on how much state there is to save." },
    { t: "p", text: "When does a context switch happen? When the running process **leaves the running state**: it makes a blocking system call (a read from the disk), it triggers a page fault that needs the disk, its time slice ends (timer interrupt and preemptive scheduling), or a higher-priority process becomes ready. GATE 2024 asks which events **always** trigger a switch that takes P out of the running state. A blocking read from the disk **always** does, and a page fault on a page in swap space **always** does, because P must wait for the page. A disk interrupt for **another** process does not have to (P may simply continue after the handler), and a timer interrupt does not always (the scheduler may keep P running). The answer is **A and B**." },
    { t: "fig", id: "s1-d2" },
    { t: "ex", id: "s1-e3" },
    { t: "p", text: "What is saved depends on what is being switched. Between two **processes** the whole context changes, including the **page table base register**, so the address space changes, and the cache and the TLB lose their usefulness. Between two **threads of the same process** the address space does not change: the kernel saves and restores only the **program counter, the stack pointer and the general-purpose registers**, and the page table base register stays as it is. That is GATE 2023: for a thread switch inside one process, B, C and D are saved and A is not." },
    { t: "ex", id: "s1-e4" },
    { t: "callout", kind: "key", text: "Process switch: save everything, including the page table base. Thread switch inside one process: PC, stack pointer and registers only; the address space does not change." },

    { t: "h2", text: "Creating processes: fork, exec, wait, exit" },
    { t: "p", text: "In UNIX a process is made by **fork**. The call creates an almost exact copy of the calling process, the **child**, and **returns twice**: it returns the child's process number (a positive number) in the **parent**, and **0** in the **child**. Both continue from the instruction after the fork, with copies of the variables, so a program tests the return value to tell which one it is." },
    { t: "p", text: "**exec** replaces the code of the calling process with a new program: the same process, new code. A shell runs a command by forking and then calling exec in the child. **wait** makes the parent wait until a child ends and then collects its exit status. **exit** ends the calling process. A child that has ended but whose parent has not yet called wait is a **zombie** (its PCB remains to hold the status); a child whose parent has ended before it is an **orphan** and is adopted by the init process." },
    { t: "p", text: "The questions on fork ask for a **count**: how many processes, or how many times a line is printed. The method is to treat each fork as a **doubling**: after a fork, two processes continue, each with its own copy of the loop counter and of every variable, from the same point. Count the processes by following the code, not by guessing." },
    { t: "fig", id: "s1-f2" },
    { t: "p", text: "**Forks in a loop with no condition.** If a loop runs n times and calls fork each time, every process, parent and child, forks in the next iteration, so the number of processes is 2ⁿ and the number of children is 2ⁿ − 1. **Forks under a condition.** In GATE 2019 the loop runs for i = 0 to 9 but forks only when i is even: five forks (i = 0, 2, 4, 6, 8), so 2⁵ = 32 processes and **31 children**." },
    { t: "p", text: "**A fork whose child continues the loop and whose parent leaves it.** GATE 2026: in `for (i = 0; i < 3; i++) { if (fork() == 0) continue; break; }` the parent breaks out after the first fork and prints, while the child goes on to the next iteration and forks again. At i = 0 the parent leaves and the child continues; at i = 1 the same; at i = 2 the same; the last child leaves the loop at the end. Each of the four processes prints once, so `printf` runs **4** times." },
    { t: "p", text: "**Forks with wait.** GATE 2024 has `while (x > 0) { fork(); printf(\"hello\"); wait(NULL); x--; }` with x = 3. Both the parent and the child print after each fork, and both continue the loop with the same x. If f(x) is the number of prints for a process that enters the loop with x remaining, then f(x) = 2 + 2 f(x − 1), with f(0) = 0: f(1) = 2, f(2) = 6, f(3) = **14**. The wait only delays the parent; it does not change the count, and a child that has no children of its own gets an immediate error from wait." },
    { t: "code", text: `#include <stdio.h>

/* the fork rule: after fork, parent and child both go on, each with its own copy of the variables */
static int loop_break(int i) { return i < 3 ? 1 + loop_break(i + 1) : 1; }   /* parent prints and leaves; child continues */
static int loop_wait(int x) { return x > 0 ? 2 + 2 * loop_wait(x - 1) : 0; } /* both print, both continue with x - 1 */

int main(void) {
    printf("%d %d %d\\n", loop_break(0), loop_wait(3), (1 << 5) - 1);   /* GATE 2026, 2024, and the children of 2019 */
    return 0;
}`, out: "4 14 31", file: "fork_counts.c" },
    { t: "fig", id: "s1-d3" },
    { t: "ex", id: "s1-e5" },
    { t: "ex", id: "s1-e6" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Threads" },
    { t: "p", text: "A process has one flow of control. A **thread** is a flow of control inside a process; a process can have several. The threads of one process **share** the code, the global variables, the **heap**, the open files and the address space. Each thread has its **own** program counter, its own registers and its own **stack** (for its local variables and calls). That is why thread switching is cheaper than process switching, and why threads communicate easily, through shared memory." },
    { t: "p", text: "GATE has asked this three times. 'Which are shared by all threads of a process: program counter, stack, address space, registers?' Only the **address space** (III only, option B). 'Threads of a process share global variables but not heap, heap but not global variables, neither, or both?' **Both** heap and global variables (D). And GATE 2024 asks which statements about threads are true: threads can be implemented only in kernel space (false: user-level threads exist); each thread has its own file descriptor table (false: the table is shared); all threads share a common stack (false); threads of a process are **by default not protected from each other** (true, they share memory). The answer is **D**." },
    { t: "table", head: ["", "Shared by the threads of a process", "Private to each thread"], rows: [
      ["Memory", "code, globals, heap, address space", "stack"], ["Processor state", "none", "program counter, registers, stack pointer"], ["Files", "open files, file descriptor table", "none"],
      ["Protection", "none between threads of one process", "n/a"],
    ], caption: "What threads share and what each owns." },
    { t: "fig", id: "s1-d4" },
    { t: "ex", id: "s1-e7" },
    { t: "p", text: "Threads can be provided in two places. **User-level threads** are managed by a library in user space: creating and switching them needs no system call and is fast, but the kernel sees one process, so a blocking system call by one thread blocks them all, and they cannot run on several processors. **Kernel-level threads** are managed by the OS: each is scheduled separately, can run in parallel on several processors and can block alone, at the price of a system call for every operation. Real systems map user threads to kernel threads (**many-to-one**, **one-to-one**, **many-to-many**)." },

    { t: "h2", text: "Inter-process communication" },
    { t: "p", text: "Processes are separate by design, so the OS must provide ways for them to cooperate. In **shared memory** two processes map the same region into their address spaces and read and write it directly: fastest, but the processes must synchronise themselves (the next chapter). In **message passing** the processes use `send` and `receive` through the kernel: slower, but no shared data and no races, and it works across machines." },
    { t: "p", text: "A **pipe** is a one-way byte channel between two processes, with the output of one connected to the input of the next (`ls | wc`). A **named pipe** (FIFO) has a name in the file system, so unrelated processes can use it. A **signal** is a small asynchronous notification to a process, such as an interrupt from the keyboard, a termination request or an alarm; the process can catch it with a handler. A **socket** carries messages between processes on one machine or across a network." },
    { t: "table", head: ["Method", "Data moves through", "Needs synchronisation", "Good for"], rows: [
      ["Shared memory", "a common region of memory", "yes, by the processes", "large, fast data exchange"], ["Message passing", "the kernel (send, receive)", "built in", "small messages, distributed systems"],
      ["Pipe", "a kernel buffer, one direction", "built in", "chaining programs"], ["Signal", "a flag set in the process", "n/a", "events: stop, alarm, error"],
    ], caption: "The IPC mechanisms." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["States: new, ready, running, waiting, terminated. Waiting goes to ready, never to running; only a running process can wait.", "PCB: pid, state, PC, registers, page table, files. A context switch saves one PCB and loads another; it is pure overhead.", "A switch happens when the running process blocks (disk read, page fault to swap), is preempted, or ends. Another process's interrupt need not switch.", "Thread switch in one process: PC, SP, registers. Process switch also changes the page table base.", "fork returns 0 in the child and the child's pid in the parent; count processes as doublings: n forks in a loop give 2ⁿ processes.", "Threads share code, globals, heap, files, address space; each has its own PC, registers and stack.", "IPC: shared memory (fast, needs locks), message passing, pipes, signals, sockets."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "s1-d1", caption: "The process state diagram. Solid arrows are the possible moves with their causes; the two dashed red arrows are the moves that cannot happen, which GATE 2024 and 2020 test.", alt: "A state diagram with the states new, ready, running, waiting and terminated, the allowed transitions and two forbidden ones drawn dashed.", fig: { kind: "diagram", title: "States of a process", w: 700, h: 300, nodes: [
      { id: "new", x: 70, y: 70, shape: "round", label: "New", w: 90 }, { id: "ready", x: 260, y: 70, shape: "round", label: "Ready", w: 100 }, { id: "run", x: 520, y: 70, shape: "round", label: "Running", w: 110, tone: "hl" },
      { id: "wait", x: 260, y: 235, shape: "round", label: "Waiting", w: 110 }, { id: "term", x: 620, y: 235, shape: "round", label: "Terminated", w: 110, tone: "dim" },
    ], edges: [
      { from: "new", to: "ready", label: "admitted" }, { from: "ready", to: "run", label: "dispatch", bend: -24, tone: "ok" }, { from: "run", to: "ready", label: "preempt (timer)", bend: -24 },
      { from: "run", to: "wait", label: "waits for I/O or an event" }, { from: "wait", to: "ready", label: "I/O done" }, { from: "run", to: "term", label: "exit" },
      { from: "ready", to: "wait", label: "never", dashed: true, tone: "bad", bend: 46 }, { from: "wait", to: "run", label: "never", dashed: true, tone: "bad", via: [[440, 275]] },
    ], texts: [{ x: 120, y: 290, text: "A waiting process becomes ready first; only a running process can wait.", size: 11, anchor: "start" }] } },
    { type: "figure", id: "s1-d2", caption: "A context switch on a timeline. While the kernel saves one PCB and loads the other, no user work is done: the switch is pure overhead (the red lane spans).", alt: "A timeline with lanes for process P1, process P2 and the kernel showing two processes alternating with kernel switch spans between them.", fig: { kind: "gantt", title: "P1 is preempted, P2 runs, P1 resumes", unit: "ms", lanes: [
      { name: "P1", spans: [{ from: 0, to: 6, label: "running", tone: "ok" }, { from: 6, to: 14, label: "ready", tone: "dim" }, { from: 14, to: 20, label: "running", tone: "ok" }] },
      { name: "P2", spans: [{ from: 0, to: 7, label: "ready", tone: "dim" }, { from: 7, to: 13, label: "running", tone: "ok" }, { from: 13, to: 20, label: "ready", tone: "dim" }] },
      { name: "Kernel", spans: [{ from: 6, to: 7, label: "S", tone: "bad", sub: "save P1, load P2" }, { from: 13, to: 14, label: "S", tone: "bad", sub: "save P2, load P1" }] },
    ], marks: [{ at: 6, label: "timer interrupt", tone: "bad" }, { at: 13, label: "P2 blocks", tone: "bad" }] } },
    { type: "figure", id: "s1-d3", caption: "The processes created by the loop of GATE 2026 FN Q63: each parent breaks out and prints; the child goes round again. Four processes, four prints.", alt: "A chain of four processes where each one forks the next and prints once.", fig: { kind: "tree", title: "for (i = 0; i < 3; i++) { if (fork() == 0) continue; break; }  printf(...)", root: { label: "P0", sub: "i=0: forks P1, breaks, prints", kids: [
      { label: "P1", sub: "i=1: forks P2, breaks, prints", edge: "child", kids: [
        { label: "P2", sub: "i=2: forks P3, breaks, prints", edge: "child", kids: [{ label: "P3", sub: "loop ends, prints", edge: "child", tone: "ok" }] },
      ] },
    ] } } },
    { type: "figure", id: "s1-d4", caption: "What the threads of one process share and what each owns. The shared boxes are in the common address space; each thread has its own stack, program counter and registers.", alt: "A process box containing four shared regions (code, globals, heap, open files) and three threads each with its own stack, program counter and registers.", fig: { kind: "diagram", title: "One process, three threads", w: 660, h: 270, nodes: [
      { id: "box", x: 330, y: 135, w: 640, h: 250, shape: "box", tone: "dim" },
      { id: "code", x: 130, y: 70, w: 110, h: 40, label: "Code", tone: "ok" }, { id: "glob", x: 260, y: 70, w: 110, h: 40, label: "Globals", tone: "ok" }, { id: "heap", x: 390, y: 70, w: 110, h: 40, label: "Heap", tone: "ok" }, { id: "files", x: 520, y: 70, w: 110, h: 40, label: "Open files", tone: "ok" },
      { id: "t1", x: 120, y: 185, w: 170, h: 70, label: "Thread 1", sub: "own stack, PC, registers", tone: "hl" }, { id: "t2", x: 330, y: 185, w: 170, h: 70, label: "Thread 2", sub: "own stack, PC, registers", tone: "hl" }, { id: "t3", x: 540, y: 185, w: 170, h: 70, label: "Thread 3", sub: "own stack, PC, registers", tone: "hl" },
    ], edges: [], texts: [{ x: 330, y: 28, text: "one address space, shared by all the threads", size: 12 }, { x: 330, y: 255, text: "private to each thread: stack, program counter, registers", size: 11, tone: "hl" }] } },
    { type: "figure", id: "s1-f1", caption: "The process state diagram as a table of moves. Waiting never goes straight to running, and a ready process never goes to waiting.", alt: "A table of the possible and impossible moves between process states with the cause of each.", fig: { kind: "trace", title: "Moves between the states", cols: ["from", "to", "possible?", "cause"], rows: [
      { cells: ["ready", "running", "yes", "the scheduler dispatches it"], tone: "ok" }, { cells: ["running", "ready", "yes (preemptive)", "time slice ends, or a more urgent process is ready"], tone: "ok" }, { cells: ["running", "waiting", "yes", "it asks for I/O or waits for an event"], tone: "ok" }, { cells: ["waiting", "ready", "yes", "the event happens"], tone: "ok" }, { cells: ["running", "terminated", "yes", "it ends"], tone: "ok" }, { cells: ["waiting", "running", "no", "it must become ready first"], tone: "bad" }, { cells: ["ready", "waiting", "no", "only a running process can wait"], tone: "bad" },
    ] } },
    { type: "figure", id: "s1-f2", caption: "Processes created by the loop of GATE 2019 for the first four iterations: forks happen at i = 0 and i = 2 only, and each fork doubles the number of processes. Five forks in all give 32 processes.", alt: "A table that follows the number of processes through the iterations of the loop that forks when i is even.", fig: { kind: "trace", title: "for (i = 0; i < 10; i++) if (i % 2 == 0) fork();", cols: ["i", "forks?", "processes after"], rows: [
      { cells: [0, "yes", 2] }, { cells: [1, "no", 2] }, { cells: [2, "yes", 4] }, { cells: [3, "no", 4] }, { cells: [4, "yes", 8] }, { cells: [6, "yes", 16] }, { cells: [8, "yes", 32], tone: "ok" }, { cells: ["end", "", "31 children"], tone: "ok" },
    ] } },

    { type: "example", id: "s1-e1", level: "gate", title: "GATE CS 2024 (forenoon), Q26 · 1 mark · MSQ: process state transitions that are NOT possible", file: "gate2024_fn_q26.txt", given: `Which of the following process state transitions is/are NOT possible?
A) Running to Ready   B) Waiting to Running   C) Ready to Waiting   D) Running to Terminated`, find: "The moves that cannot happen.", steps: [
      { say: "Running to Ready: preemption. Possible.", result: "A possible" },
      { say: "Waiting to Running: the event makes the process ready; the scheduler then runs it.", result: "B impossible" },
      { say: "Ready to Waiting: only a running process can ask to wait.", result: "C impossible" },
      { say: "Running to Terminated: the process ends. Possible.", result: "D possible" },
    ], answer: "B, C", check: "The state table of this chapter marks exactly these two as impossible." },
    { type: "example", id: "s1-e2", level: "gate", title: "GATE CS 2020 (forenoon), Q18 · 1 mark · four statements on state transitions", file: "gate2020_fn_q18.txt", given: `Preemptive scheduling. I. A running process can move to ready. II. A ready process can move to running. III. A blocked process can move to running. IV. A blocked process can move to ready.
A) I, II and III only   B) II and III only   C) I, II and IV only   D) I, II, III and IV`, find: "The true statements.", steps: [
      { say: "I is preemption; II is dispatch; IV is the end of the wait.", result: "I, II, IV true" },
      { say: "III skips the ready state.", result: "III false" },
    ], answer: "C", check: "Blocked goes to ready, never straight to running." },
    { type: "example", id: "s1-e3", level: "gate", title: "GATE CS 2024 (afternoon), Q12 · 1 mark · MSQ: events that always trigger a context switch", file: "gate2024_an_q12.txt", given: `Process P runs on a CPU. Which events will always trigger a context switch that moves P to a non-running state?
A) P makes a blocking system call to read from the disk   B) P accesses a page in swap space, causing a page fault   C) an interrupt from the disk delivers data requested by some other process   D) a timer interrupt`, find: "The events that always move P out of running.", steps: [
      { say: "A blocking read makes P wait for the disk.", result: "A always" },
      { say: "A fault on a page in swap space makes P wait for the page.", result: "B always" },
      { say: "An interrupt about another process: P can resume after the handler.", result: "C not always" },
      { say: "A timer interrupt: the scheduler may decide to keep P (nothing else is ready).", result: "D not always" },
    ], answer: "A, B", check: "'Always' is the test: only events that make P wait for something qualify." },
    { type: "example", id: "s1-e4", level: "gate", title: "GATE CS 2023 (forenoon), Q22 · 1 mark · MSQ: what a thread switch saves", file: "gate2023_fn_q22.txt", given: `Which need to be saved on a context switch from thread T1 of a process to another thread T2 of the same process?
A) page table base register   B) stack pointer   C) program counter   D) general purpose registers`, find: "What is saved.", steps: [
      { say: "Both threads use the same address space, so the page table base register does not change.", result: "A not saved" },
      { say: "Each thread has its own stack, program counter and registers.", result: "B, C, D saved" },
    ], answer: "B, C, D", check: "A process switch would also change the page table base." },
    { type: "example", id: "s1-e5", level: "gate", title: "GATE CS 2026 (forenoon), Q63 · 2 marks · printf after a loop of forks with continue and break", file: "gate2026_fn_q63.txt", given: `for (i = 0; i < 3; i++) { if (fork() == 0) { continue; } break; } printf("Hello!"); How many times does printf run? (fork always succeeds.)`, find: "The number of printed lines.", steps: [
      { say: "At each fork the parent breaks out of the loop and prints; the child continues with the next i.", result: "one print at each of i = 0, 1, 2" },
      { say: "The last child, after i = 2, leaves the loop normally and prints.", result: "one more" },
      { say: "3 + 1.", result: "4" },
    ], answer: "4", check: "The program in this chapter prints 4 first." },
    { type: "example", id: "s1-e6", level: "gate", title: "GATE CS 2024 (forenoon), Q53 and 2019 (forenoon), Q29 · counting hello and child processes", file: "gate2024_fn_q53.txt", given: `2024: x = 3; while (x > 0) { fork(); printf("hello"); wait(NULL); x--; }. How many times is hello printed? 2019: for (i = 0; i < 10; i++) if (i % 2 == 0) fork(); How many child processes are created?`, find: "The two counts.", steps: [
      { say: "2024: f(x) = 2 + 2f(x − 1) with f(0) = 0: f(1) = 2, f(2) = 6, f(3) = 14.", result: "14" },
      { say: "2019: five forks (i = 0, 2, 4, 6, 8) double the processes five times: 32 in all.", result: "31 children" },
    ], answer: "14; 31", check: "The program prints 4 14 31." },
    { type: "example", id: "s1-e7", level: "gate", title: "GATE CS 2017 (afternoon), Q14 · 2017 (forenoon), Q25 · 2024 (forenoon), Q12 · what threads share", file: "gate2017_an_q14.txt", given: `(a) Shared by all threads of a process: I program counter, II stack, III address space, IV registers? (b) Threads share: global variables but not heap / heap but not global variables / neither / both? (c) True about threads: A only kernel space   B own file descriptor table   C common stack   D not protected from each other by default.`, find: "The three answers.", steps: [
      { say: "(a) Only the address space is common; the other three are per thread.", result: "III only (B)" },
      { say: "(b) Globals and heap both live in the shared address space.", result: "both (D)" },
      { say: "(c) User-level threads exist; the file table is shared; stacks are separate; memory is shared so threads are unprotected.", result: "D" },
    ], answer: "B; D; D", check: "Private: PC, registers, stack. Shared: everything else in the address space." },

    { type: "trap", wrong: "fork copies only the code, so parent and child share variables.", tempting: "Threads share variables, and fork 'duplicates the process' sounds like sharing.", whyWrong: "fork gives the child its own copy of the data (a copy-on-write copy). A change in the child is not seen by the parent. That is why in the loop questions each process continues with its own x and i. Threads share memory; forked processes do not.", rule: "fork: separate copies. Threads: shared address space.", ex: { text: "In the x = 3 loop the child's x-- does not change the parent's x." } },

    { type: "gate", text: "Real GATE questions solved in this chapter: 2024 FN Q26, Q12, Q53 · 2024 AN Q12 · 2023 FN Q22 · 2020 FN Q18 · 2019 FN Q29 · 2017 AN Q14 · 2017 FN Q25 · 2026 FN Q63. Count forks as doublings; waiting never goes straight to running." },
    { type: "recall", cards: [
      { q: "The five process states?", a: "New, ready, running, waiting, terminated." },
      { q: "Which two moves are impossible?", a: "Waiting to running; ready to waiting." },
      { q: "What is in a PCB?", a: "pid, state, PC, registers, page table, open files, scheduling data." },
      { q: "What does a thread switch in one process save?", a: "Program counter, stack pointer, registers; not the page table base." },
      { q: "What does fork return?", a: "0 in the child, the child's pid in the parent." },
      { q: "n forks in a loop with no condition?", a: "2ⁿ processes, 2ⁿ − 1 children." },
      { q: "A zombie against an orphan?", a: "Zombie: ended, parent has not waited. Orphan: parent ended first." },
      { q: "What do threads of a process share?", a: "Code, globals, heap, files, address space." },
      { q: "What is private to a thread?", a: "Program counter, registers, stack." },
      { q: "Name three IPC methods.", a: "Shared memory, message passing, pipes (also signals, sockets)." },
    ] },
    { type: "check", questions: [
      { id: "s1c1", kind: "NAT", marks: 1, q: "A loop runs 6 times and calls fork() in every iteration with no condition. The number of child processes created is", answer: "63", solution: "2⁶ − 1 = 63." },
      { id: "s1c2", kind: "MCQ", marks: 1, q: "A waiting process whose I/O completes moves to", options: ["Running", "Ready", "Terminated", "New"], answer: "B", solution: "It must wait for the scheduler." },
      { id: "s1c3", kind: "MSQ", marks: 2, q: "Which are shared by the threads of one process?", options: ["Heap", "Stack", "Global variables", "Registers"], answer: "A, C", solution: "Stack and registers are per thread." },
      { id: "s1c4", kind: "NAT", marks: 2, q: "int main(){ fork(); fork(); fork(); printf(\"x\"); } prints x how many times?", answer: "8", solution: "Three doublings: 8 processes." },
      { id: "s1c5", kind: "NAT", marks: 2, q: "if (fork() == 0) { fork(); } printf(\"y\"); The number of y printed is", answer: "3", solution: "Parent prints; child forks a grandchild; child and grandchild print: 3." },
      { id: "s1c6", kind: "MCQ", marks: 1, q: "A thread switch within one process does NOT need to save", options: ["Program counter", "Stack pointer", "Page table base register", "General registers"], answer: "C", solution: "The address space is unchanged." },
      { id: "s1c7", kind: "MSQ", marks: 2, q: "Which events always move the running process out of the running state?", options: ["A blocking read", "A page fault on a swapped page", "A disk interrupt for another process", "The process ends"], answer: "A, B, D", solution: "An interrupt for another process need not switch." },
      { id: "s1c8", kind: "NAT", marks: 2, q: "A parent forks 3 children in a loop (parent only forks), then waits for all. Including the parent, the number of processes is", answer: "4", solution: "1 parent + 3 children." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on processes", sub: "Operating Systems", href: "/topics/operating-system" }, { label: "Synchronisation", sub: "the next chapter", href: "/study/synchronisation" }] },
    { type: "links", prereq: ["What an OS does (S0)"], usedIn: ["Synchronisation (S2)", "Scheduling (S4)"], cross: ["Computer Organisation: interrupts (O6)"] },
  ],
};
