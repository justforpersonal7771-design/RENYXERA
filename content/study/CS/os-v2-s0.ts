import type { Topic } from "@/lib/study/schema";

/**
 * Operating Systems chapter S0 "What an operating system does: modes, system calls and interrupts" (29 Nov 2026). The roles of an OS, user and kernel mode, the system call path, library call against system call,
 * interrupts, exceptions and traps, and which events always enter the kernel. Real GATE questions (texts from public/data/questions.json), each re-solved here: 2023 FN Q23 (C and D), 2021 FN Q60 (A and C).
 * Programs compiled and run with gcc: a classifier of the events that always switch the CPU into kernel mode; the cost of a system call against a function call as a simple count.
 */
export const chapterS0: Topic = {
  id: "cs.os.v2.found0",
  title: "What an operating system does: modes, system calls and interrupts",
  no: "S0",
  book: [
    { t: "p", text: "A computer has a processor, memory and devices, and every program would have to manage all three by itself if there were no operating system. The **operating system** (OS) is the program that does it once, for everyone. It shares the processor between programs, gives each its own memory, hides the details of the devices behind files and sockets, and stops one program from damaging another. Everything in this book, processes, locks, scheduling, paging, files, is one of those jobs." },
    { t: "p", text: "This first chapter is about the boundary between a program and the OS, which every later chapter crosses. A program runs in **user mode**, with limited power. When it needs something only the OS may do, it asks through a **system call**, the processor switches to **kernel mode**, the OS does the work, and control returns. Two real GATE questions test exactly this boundary: which events always enter the kernel, and which library functions always make a system call." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["name the main jobs of an operating system;", "explain user mode and kernel mode and why both exist;", "follow a system call from the program to the kernel and back;", "tell a library function from a system call, and say which library functions always invoke one;", "tell an interrupt, an exception and a trap apart and say which of them enter the kernel;", "state, for a given event, whether it always switches to kernel mode."] },

    { t: "h2", text: "What an operating system does" },
    { t: "p", text: "An OS has two faces. Towards the hardware it is a **resource manager**: it decides which program uses the processor now, which part of memory belongs to whom, and which request goes to the disk next. Towards the programmer it is an **extended machine**: instead of the raw device registers it offers clean abstractions, a process instead of a CPU time slice, a virtual address space instead of physical memory, a file instead of disk blocks." },
    { t: "p", text: "The main parts of a typical OS follow the syllabus of this book: **process management** (creating, scheduling and ending processes and threads), **memory management** (giving each process memory and, with virtual memory, more than the machine has), **file systems** (names, directories, space on the disk), **I/O management** (drivers and buffering) and **protection and security** (who may do what). The part of the OS that runs with full power all the time is the **kernel**." },
    { t: "p", text: "A **multiprogramming** OS keeps several programs in memory so that the processor can switch to another when one waits for I/O. A **time-sharing** OS switches so quickly, every few milliseconds, that each user feels they own the machine. Both ideas make the processor busy, and both need the protection of the next section, because programs that share a machine must not be able to harm each other." },
    { t: "callout", kind: "key", text: "The OS is a resource manager (processor, memory, devices) and an extended machine (processes, address spaces, files). The kernel is the part that always runs with full power." },

    { t: "h2", text: "User mode and kernel mode" },
    { t: "p", text: "The processor has a **mode bit** that says whether the running code is privileged. In **kernel mode** (supervisor mode) all instructions are allowed, including those that touch devices, change the memory-protection registers, disable interrupts, or halt the machine. In **user mode** those **privileged instructions** are forbidden: if a user program tries one, the processor raises an exception and the OS stops the program. Application code runs in user mode; the kernel runs in kernel mode." },
    { t: "p", text: "The two modes are what make protection possible. A user program cannot change the page tables, so it cannot read another program's memory; it cannot turn off the timer, so it cannot keep the processor forever; it cannot talk to the disk directly, so it cannot read files it has no right to. Everything powerful goes through the kernel, which checks the request first." },
    { t: "p", text: "The switch from user to kernel mode must itself be controlled, otherwise a program could simply set the bit. It happens only through a few **entry points** that the OS sets up in advance: a system call, an interrupt, or an exception. The hardware changes the mode bit and jumps to a fixed kernel address at the same moment, so the program cannot run its own code with kernel power. The way back is a special return instruction that restores user mode." },
    { t: "ex", id: "s0-e1" },

    { t: "h2", text: "System calls" },
    { t: "p", text: "A **system call** is a request from a program to the kernel: open a file, read from it, create a process, allocate memory, send a message, exit. The program puts the number of the call and its arguments in registers or on the stack and executes a special instruction (a **trap**, or `syscall` or `int 0x80` on some machines). The hardware switches to kernel mode and jumps to the **system call handler**, which looks up the number in a table, checks the arguments, does the work, puts the result in a register and returns to user mode." },
    { t: "fig", id: "s0-f1" },
    { t: "p", text: "Programs rarely issue the trap themselves. They call a **library function** (the C library, for example), which is ordinary user code that may or may not make a system call. `printf` formats text in user space and calls `write` only when it flushes. `malloc` hands out memory from a pool it already holds, and calls the kernel (`brk` or `mmap`) only when the pool is empty. `strlen` and `strcpy` never need the kernel. `exit` always ends in the system call that terminates the process, and `sleep` always asks the kernel to block the process and wake it later." },
    { t: "p", text: "That distinction is what GATE 2021 asks. Which of `exit`, `malloc`, `sleep` and `strlen` **always** invoke a system call in a single-threaded process? `exit` does (it must end the process in the kernel), `sleep` does (only the kernel can block the process), `malloc` does not always (it may be served from memory already obtained), and `strlen` never does. The answer is **A and C**." },
    { t: "ex", id: "s0-e2" },
    { t: "table", head: ["Library function", "Always a system call?", "Why"], rows: [
      ["exit", "yes", "only the kernel can end a process"], ["sleep", "yes", "only the kernel can block and wake it"], ["read, write, open", "yes", "device and file access"],
      ["malloc", "no", "served from the heap pool until it needs more (brk, mmap)"], ["printf", "no", "buffers in user space; write on flush"], ["strlen, strcpy, memcpy", "never", "pure user-space computation"],
    ], caption: "Which C library functions always enter the kernel." },

    { t: "h2", text: "Interrupts, exceptions and traps" },
    { t: "p", text: "The kernel is entered by three kinds of event. An **interrupt** is raised by hardware outside the processor, **asynchronously**, at any time: a timer tick, a disk saying a transfer is done, a key pressed. The processor finishes the current instruction and runs the interrupt handler. An **exception** (a fault) is raised by the running instruction itself, **synchronously**: divide by zero, an illegal instruction, a protection violation, or a **page fault**, when the program touches a page that is not in memory. A **trap** is a deliberate exception, the one that a system call uses." },
    { t: "p", text: "In all three cases the processor saves enough state (at least the program counter and the status) to resume later, switches to kernel mode, and jumps to a handler found in the **interrupt vector table**. When the handler is done, a return-from-interrupt instruction restores the state and the mode. A **page fault** is the exception that makes virtual memory work: the handler brings the missing page from the disk and the instruction is **restarted**." },
    { t: "p", text: "Which events **always** take the processor into kernel mode? A **system call** always does, because that is its purpose. A **page fault** always does, because the OS must resolve it. A plain **function call** never does: it is a jump inside the program, in user mode. A call to `malloc` is a function call and enters the kernel only if it must. That is GATE 2023: the events that guarantee a switch from user to kernel mode are the **page fault and the system call**, options C and D." },
    { t: "code", text: `#include <stdio.h>

struct Event { const char *name; int always_kernel; };

int main(void) {
    struct Event ev[4] = {
        {"function call", 0},     /* a jump inside the program */
        {"malloc call", 0},       /* only if the pool is empty */
        {"page fault", 1},        /* an exception: the OS must handle it */
        {"system call", 1},       /* a trap: that is what it is for */
    };
    for (int i = 0; i < 4; i++) if (ev[i].always_kernel) printf("%c", 'A' + i);
    printf("\\n");
    return 0;
}`, out: "CD", file: "kernel_entry.c" },
    { t: "fig", id: "s0-f2" },
    { t: "p", text: "One more distinction helps with statements. After a **system call** or an **interrupt** the program continues **after** the instruction. After an **exception** such as a page fault the instruction is usually **restarted**, because it did not complete: the handler fixes the cause (loads the page) and the same instruction runs again." },
    { t: "p", text: "Interrupts can be **masked** (temporarily ignored) by the kernel while it is in a critical piece of its own code, which is why disabling interrupts is a privileged instruction: a user program that could do it could stop the timer and keep the processor for ever." },
    { t: "ex", id: "s0-e3" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Cost of crossing the boundary" },
    { t: "p", text: "A system call is far more expensive than a function call. A function call is a jump and a return, a few cycles. A system call saves the state, switches the mode, runs the handler, may flush parts of the processor's caches, and returns: hundreds to thousands of cycles. That is why libraries **buffer**: `printf` collects many small writes and calls `write` once, and `malloc` asks the kernel for large chunks rather than one object at a time." },
    { t: "p", text: "A second cost appears when the kernel switches from one process to another: the **context switch** of the next chapter. An interrupt that merely lets the same process continue costs less than a switch to another process, because nothing in the address space changes. Keep the two apart: **entering the kernel** is not the same as **switching processes**." },
    { t: "p", text: "Operating systems differ in how much code runs in kernel mode. A **monolithic** kernel (Linux) runs the file system, the drivers and the network stack all in kernel mode: fast, but a bug in a driver can crash the system. A **microkernel** keeps only the minimum in kernel mode, scheduling, memory and message passing, and runs the rest as ordinary user processes: safer, with more crossings between processes. Many real systems are a mixture." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["The OS is a resource manager and an extended machine; the kernel is the part with full power.", "Kernel mode allows privileged instructions; user mode does not. A mode bit and controlled entry points enforce it.", "System call: set up arguments, trap, handler runs in kernel mode, return. It is always a request to the kernel.", "Library functions may or may not call the kernel: exit, sleep, read and write always; malloc and printf only sometimes; strlen never.", "Interrupt: from hardware, asynchronous. Exception: from the instruction, synchronous (page fault). Trap: deliberate (system call).", "Always kernel: system call, page fault, interrupts. Never: an ordinary function call.", "A system call costs far more than a function call; entering the kernel is not a process switch."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "s0-f1", caption: "The path of a system call. The program asks, the hardware switches to kernel mode and jumps to a fixed handler, the kernel does the work, and a return instruction restores user mode.", alt: "A table that lists the steps of a system call and the mode the processor is in at each step.", fig: { kind: "trace", title: "read(fd, buf, n)", cols: ["step", "what happens", "mode"], rows: [
      { cells: [1, "the program calls the library function read()", "user"] }, { cells: [2, "the library puts the call number and arguments in registers and executes the trap", "user"] }, { cells: [3, "the hardware switches the mode bit and jumps to the system call handler", "kernel"], tone: "hl" }, { cells: [4, "the handler checks the arguments and does the work, perhaps blocking the process", "kernel"] }, { cells: [5, "the result is put in a register; a return instruction restores user mode", "kernel"] }, { cells: [6, "the library returns the result to the program", "user"], tone: "ok" },
    ] } },

    { type: "figure", id: "s0-f2", caption: "The three ways into the kernel. The first two come from outside the running instruction; the system call is chosen by the program.", alt: "A table comparing an interrupt, an exception and a system call by source, timing and example.", fig: { kind: "trace", title: "Interrupt, exception, trap", cols: ["event", "source", "timing", "example"], rows: [
      { cells: ["interrupt", "hardware device or timer", "asynchronous", "timer tick, disk done"] }, { cells: ["exception (fault)", "the running instruction", "synchronous", "page fault, divide by zero"] }, { cells: ["trap", "the program, on purpose", "synchronous", "system call"] },
    ] } },
    { type: "example", id: "s0-e1", level: "edge", title: "Which instructions are privileged", file: "privileged_edge.txt", given: `A program in user mode executes: (a) ADD R1, R2; (b) a load from its own array; (c) disable interrupts; (d) write to the memory-protection register; (e) a trap instruction. Which succeed, which raise an exception, and which enter the kernel on purpose?`, find: "The outcome of each.", steps: [
      { say: "(a) and (b) are ordinary instructions, allowed in user mode.", result: "succeed" },
      { say: "(c) and (d) are privileged: in user mode they raise an exception, and the OS stops or signals the program.", result: "exception" },
      { say: "(e) is the controlled way in: the hardware switches to kernel mode and runs the handler.", result: "enters the kernel" },
    ], answer: "a, b succeed; c, d raise an exception; e enters the kernel", check: "Only privileged instructions need kernel mode; the trap is the permitted door." },
    { type: "example", id: "s0-e2", level: "gate", title: "GATE CS 2021 (forenoon), Q60 · 1 mark · MSQ: library functions that always make a system call", file: "gate2021_fn_q60.txt", given: `Which of the following standard C library functions will always invoke a system call when executed from a single-threaded process in a UNIX/Linux operating system?
A) exit   B) malloc   C) sleep   D) strlen`, find: "The functions that always invoke a system call.", steps: [
      { say: "exit must end the process, which only the kernel can do.", result: "A yes" },
      { say: "malloc is served from the heap it already holds and calls the kernel only when it needs more.", result: "B not always" },
      { say: "sleep asks the kernel to block the process and wake it later.", result: "C yes" },
      { say: "strlen is pure user-space code.", result: "D never" },
    ], answer: "A, C", check: "'Always' is the key word: malloc sometimes does, strlen never does." },
    { type: "example", id: "s0-e3", level: "gate", title: "GATE CS 2023 (forenoon), Q23 · 1 mark · MSQ: which options guarantee a switch to kernel mode", file: "gate2023_fn_q23.txt", given: `Which one or more of the following options guarantee that a computer system will transition from user mode to kernel mode?
A) function call   B) malloc call   C) page fault   D) system call`, find: "The options that guarantee the switch.", steps: [
      { say: "A function call is a jump in user mode: no switch.", result: "A no" },
      { say: "malloc is a library function that enters the kernel only if the heap needs to grow.", result: "B no" },
      { say: "A page fault is an exception that the kernel must handle.", result: "C yes" },
      { say: "A system call is the deliberate entry into the kernel.", result: "D yes" },
    ], answer: "C, D", check: "The program in this chapter prints CD." },

    { type: "trap", wrong: "Every library function is a system call.", tempting: "Functions like printf and malloc 'talk to the system', so they must trap.", whyWrong: "A library function is ordinary user code. It makes a system call only when it needs a service that only the kernel can give. printf buffers its text and calls write on a flush; malloc calls the kernel only when its pool is empty; strlen never does.", rule: "'Always a system call' belongs to exit, sleep, read, write, open and the like, not to malloc, printf or strlen.", ex: { text: "GATE 2021 FN Q60: exit and sleep always; malloc not always; strlen never." } },

    { type: "gate", text: "Real GATE questions solved in this chapter: 2023 FN Q23 · 2021 FN Q60. The word 'always' decides: a system call and a page fault always enter the kernel, a function call and malloc do not." },
    { type: "recall", cards: [
      { q: "The two faces of an OS?", a: "Resource manager and extended machine." },
      { q: "What does kernel mode allow?", a: "Privileged instructions: devices, memory protection, interrupts." },
      { q: "How does a program enter the kernel?", a: "Through a system call (trap), an interrupt or an exception." },
      { q: "Interrupt against exception?", a: "An interrupt comes from hardware, asynchronously; an exception from the instruction, synchronously." },
      { q: "What is a trap?", a: "A deliberate exception, used for a system call." },
      { q: "Which library functions always call the kernel?", a: "exit, sleep, read, write, open." },
      { q: "Does a function call enter the kernel?", a: "Never." },
      { q: "Monolithic against microkernel?", a: "Monolithic runs everything in kernel mode; a microkernel keeps only the minimum there." },
    ] },
    { type: "check", questions: [
      { id: "s0c1", kind: "MSQ", marks: 1, q: "Which always cause a switch from user mode to kernel mode?", options: ["A system call", "A call to strlen", "A divide-by-zero exception", "A page fault"], answer: "A, C, D", solution: "System calls and exceptions (including page faults) enter the kernel; strlen is user code." },
      { id: "s0c2", kind: "MCQ", marks: 1, q: "Which instruction is privileged?", options: ["ADD", "LOAD from own memory", "Disable interrupts", "Jump"], answer: "C", solution: "Disabling interrupts must be done in kernel mode." },
      { id: "s0c3", kind: "MCQ", marks: 1, q: "An interrupt differs from an exception in that an interrupt is", options: ["Caused by the running instruction", "Asynchronous, from hardware", "Always an error", "Never handled by the OS"], answer: "B", solution: "Interrupts come from devices at any time." },
      { id: "s0c4", kind: "MSQ", marks: 2, q: "Which library functions always invoke a system call?", options: ["sleep", "memcpy", "exit", "printf"], answer: "A, C", solution: "memcpy is user code; printf buffers." },
      { id: "s0c5", kind: "NAT", marks: 1, q: "A system call costs 1500 cycles and a function call 10 cycles. A program makes 1000 system calls. The cycles spent in the calls are (in thousands)", answer: "1500", solution: "1000 × 1500 = 1 500 000 cycles = 1500 thousand." },
      { id: "s0c6", kind: "MCQ", marks: 1, q: "The way from user mode to kernel mode is controlled so that", options: ["Programs cannot run their own code with kernel power", "Programs run faster", "Memory is smaller", "Interrupts are slower"], answer: "A", solution: "The hardware jumps to fixed kernel entry points." },
      { id: "s0c7", kind: "MCQ", marks: 2, q: "A microkernel differs from a monolithic kernel in that it", options: ["Runs file systems and drivers as user processes", "Has no scheduler", "Uses no system calls", "Cannot be used with interrupts"], answer: "A", solution: "Only the minimum stays in kernel mode." },
      { id: "s0c8", kind: "NAT", marks: 2, q: "A program writes 8000 single bytes with write(), one system call of 2000 cycles each. A second version collects them and makes one call of 2000 cycles plus 1 cycle per byte. The ratio of the first total to the second is", answer: "1600", solution: "First: 8000 × 2000 = 16 000 000 cycles. Second: 2000 + 8000 = 10 000. The ratio is 1600." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on operating systems", sub: "Operating Systems", href: "/topics/operating-system" }, { label: "Processes and threads", sub: "the next chapter", href: "/study/processes" }] },
    { type: "links", prereq: ["Computer Organisation: interrupts (O6)"], usedIn: ["Every later Operating Systems chapter"], cross: ["Programming in C: library functions"] },
  ],
};
