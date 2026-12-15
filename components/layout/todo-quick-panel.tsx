"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, GripVertical, Plus, Trash2, Leaf as Sparkles, PartyPopper } from "lucide-react";
import { useTodoStore } from "@/store/use-todo-store";
import { TodoItem } from "@/types/todo.types";
import { CountUp } from "@/components/ui/interactive";

const PRIORITY: Record<TodoItem["priority"], { dot: string; solid: string; text: string }> = {
  Low: { dot: "bg-sky-500", solid: "bg-sky-500", text: "text-sky-700 dark:text-sky-300" },
  Medium: { dot: "bg-amber-500", solid: "bg-amber-500", text: "text-amber-700 dark:text-amber-300" },
  High: { dot: "bg-rose-500", solid: "bg-rose-500", text: "text-rose-700 dark:text-rose-300" },
};
const PRIORITY_OPTIONS: TodoItem["priority"][] = ["Low", "Medium", "High"];
type Filter = "all" | "open" | "done";

/**
 * Quick to-do list in the navbar: completion ring in the header, filter tabs, priority
 * picker, animated add/complete/delete (check springs in, text strikes through, a small
 * burst on completion), drag to reorder open tasks, and a celebration when all are done.
 */
export function TodoQuickPanel() {
  const { items, loadItems, addItem, toggleItem, deleteItem, reorderItems } = useTodoStore();
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<TodoItem["priority"]>("Medium");
  const [filter, setFilter] = useState<Filter>("all");
  const [justDone, setJustDone] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  useEffect(() => { loadItems(); }, [loadItems]);
  useEffect(() => { inputRef.current?.focus(); }, []);

  const pending = items.filter((i) => !i.completed);
  const completed = items.filter((i) => i.completed);
  const pct = items.length ? Math.round((completed.length / items.length) * 100) : 0;
  const visible = useMemo(
    () => (filter === "open" ? pending : filter === "done" ? completed : [...pending, ...completed]),
    [filter, pending, completed],
  );

  const handleAdd = () => {
    if (!text.trim()) return;
    addItem(text, priority);
    setText("");
    setPriority("Medium");
    inputRef.current?.focus();
  };

  const handleToggle = (item: TodoItem) => {
    if (!item.completed) {
      setJustDone(item.id);
      setTimeout(() => setJustDone((id) => (id === item.id ? null : id)), 700);
    }
    toggleItem(item.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      className="nav-cluster fixed sm:absolute left-4 right-4 sm:left-auto top-16 sm:top-full sm:right-0 mt-0 sm:mt-2 sm:w-[360px] rounded-none border border-[var(--rx-ink)] popover-surface overflow-hidden z-50"
    >
      {/* Header: the count is the headline, a flat bar shows how far you are */}
      <div className="border-t-2 border-[var(--rx-ink)] bg-[var(--surface)] px-4 pt-3 pb-3 text-[var(--text-primary)]">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[var(--text-secondary)]">To-do</p>
            <p className="mt-1 flex items-baseline gap-2 leading-none"><span className="font-num text-4xl font-black tracking-tight">{pending.length}</span><span className="text-sm font-semibold text-[var(--text-secondary)]">open</span><span className="text-xs text-[var(--text-muted)]">· <span className="font-num">{completed.length}</span> done</span></p>
          </div>
          <CountUp value={pct} suffix="%" duration={0.5} className="font-num text-lg font-black text-[var(--rx-acc)]" />
        </div>
        <div className="mt-3 h-1.5 bg-[var(--surface-secondary)]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Done"><div className="h-full bg-[var(--rx-acc)] transition-[width] duration-300" style={{ width: `${pct}%` }} /></div>
      </div>

      <div className="bg-[var(--surface)]">
        {/* Add */}
        <div className="p-3 border-b border-[var(--border-subtle)] space-y-2.5">
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              aria-label="New task"
              placeholder="Add a quick task…"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              className="flex-1 min-w-0 h-9 px-3 bg-[var(--surface)] border border-[var(--rx-ink)] text-xs font-medium text-[var(--text-primary)] rounded-none"
            />
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={handleAdd}
              disabled={!text.trim()}
              aria-label="Add task"
              className="w-9 h-9 flex items-center justify-center bg-[var(--rx-ink)] text-[var(--rx-bg)] rounded-none disabled:opacity-40 transition cursor-pointer shrink-0 hover:bg-[var(--rx-acc)]"
            >
              <Plus className="w-4 h-4" />
            </motion.button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <div className="flex items-center" role="radiogroup" aria-label="Priority">
              {PRIORITY_OPTIONS.map((p) => (
                <button
                  key={p}
                  type="button" role="radio" aria-checked={priority === p}
                  onClick={() => setPriority(p)}
                  className={`flex h-7 items-center gap-1.5 border px-2.5 -ml-px first:ml-0 text-[10px] font-bold uppercase tracking-[.08em] cursor-pointer ${
                    priority === p ? "border-[var(--rx-ink)] bg-[var(--rx-ink)] text-[var(--rx-bg)] relative z-10" : "border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 ${PRIORITY[p].dot}`} />{p}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3" role="tablist" aria-label="Show">
              {(["all", "open", "done"] as Filter[]).map((f) => (
                <button key={f} type="button" role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
                  className={`h-7 cursor-pointer border-b-2 text-[10px] font-bold uppercase tracking-[.1em] ${filter === f ? "border-[var(--rx-acc)] text-[var(--text-primary)]" : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"}`}>{f}</button>
              ))}
            </div>
          </div>
        </div>

        {/* List */}
        <div className="max-h-[320px] overflow-y-auto custom-scrollbar">
          {items.length > 0 && pending.length === 0 && filter !== "done" ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
              <motion.div animate={{ rotate: [0, -12, 12, 0] }} transition={{ duration: 0.8, delay: 0.1 }} className="inline-flex w-10 h-10 border-2 border-[var(--rx-acc)] text-[var(--rx-acc)] items-center justify-center mb-2">
                <PartyPopper className="w-5 h-5" />
              </motion.div>
              <p className="text-xs font-semibold text-[var(--text-primary)]">All done. Nice work!</p>
              <p className="text-[11px] text-[var(--text-muted)]">Add something new above when you&apos;re ready.</p>
            </motion.div>
          ) : visible.length === 0 ? (
            <div className="py-8 text-center">
              <span className="inline-flex w-10 h-10 border-2 border-[var(--rx-ink)] text-[var(--rx-ink)] items-center justify-center mb-2"><Sparkles className="w-5 h-5" /></span>
              <p className="text-xs font-semibold text-[var(--text-primary)]">{filter === "done" ? "Nothing finished yet" : "Nothing on your list yet"}</p>
              <p className="text-[11px] text-[var(--text-muted)]">Quick tasks with no due date live here.</p>
            </div>
          ) : (
            <div>
              <AnimatePresence initial={false}>
                {visible.map((item, i) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: Math.min(i * 0.03, 0.2) } }}
                    exit={{ opacity: 0, x: 30, height: 0, marginTop: 0, transition: { duration: 0.2 } }}
                    draggable={!item.completed}
                    onDragStart={() => setDraggedId(item.id)}
                    onDragEnter={() => !item.completed && setDragOverId(item.id)}
                    onDragEnd={() => { setDraggedId(null); setDragOverId(null); }}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (draggedId && !item.completed) reorderItems(draggedId, item.id);
                      setDraggedId(null);
                      setDragOverId(null);
                    }}
                    className={`relative pl-4 pr-3 py-2.5 flex items-center gap-2.5 border-b border-[var(--border-subtle)] transition-colors group overflow-hidden ${
                      dragOverId === item.id && draggedId !== item.id ? "bg-[var(--surface-secondary)]" : "hover:bg-[var(--surface-secondary)]"
                    } ${draggedId === item.id ? "opacity-40" : ""}`}
                  >
                    <span className={`absolute left-0 top-0 bottom-0 w-[3px] ${PRIORITY[item.priority].solid} ${item.completed ? "opacity-30" : ""}`} />
                    {!item.completed && (
                      <GripVertical className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0 cursor-grab opacity-0 group-hover:opacity-60 transition-opacity -ml-1" />
                    )}
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={() => handleToggle(item)}
                      aria-label={item.completed ? "Mark as not done" : "Mark as done"}
                      className={`relative w-[18px] h-[18px] rounded-none border-[1.5px] shrink-0 flex items-center justify-center transition-colors cursor-pointer ${
                        item.completed ? "bg-[var(--rx-acc)] border-[var(--rx-acc)]" : "border-[var(--rx-ink)] hover:border-[var(--rx-acc)]"
                      }`}
                    >
                      <AnimatePresence>
                        {item.completed && (
                          <motion.span initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 600, damping: 18 }}>
                            <Check className="w-3 h-3 text-white" strokeWidth={3} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                      {justDone === item.id && (
                        <motion.span aria-hidden="true" initial={{ scale: 1, opacity: 0.7 }} animate={{ scale: 2.8, opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0 bg-[var(--rx-acc)]" />
                      )}
                    </motion.button>
                    <span className="relative flex-1 min-w-0">
                      <span className={`block text-xs font-medium truncate transition-colors ${item.completed ? "text-[var(--text-muted)]" : "text-[var(--text-primary)]"}`}>
                        {item.text}
                      </span>
                      <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{ scaleX: item.completed ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute left-0 right-0 top-1/2 h-px bg-[var(--text-muted)] origin-left"
                      />
                    </span>
                    <span className={`hidden sm:inline text-[9px] font-bold uppercase tracking-[.08em] ${PRIORITY[item.priority].text} ${item.completed ? "opacity-50" : ""}`}>{item.priority}</span>
                    <button
                      onClick={() => deleteItem(item.id)}
                      aria-label="Delete task"
                      className="p-1 rounded-none opacity-100 sm:opacity-0 group-hover:opacity-100 text-[var(--text-muted)] hover:text-rose-600 transition cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
