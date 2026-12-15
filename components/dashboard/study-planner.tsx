"use client";

import { TimePicker } from "@/components/ui/time-picker";
import { useEffect, useState, useMemo } from "react";
import { NumberStepper } from "@/components/ui/number-stepper";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, ChevronLeft, ChevronRight, Plus, Clock, Tag, Flag, 
  Play, Check, Trash2, CalendarRange, Clock3, AlertTriangle, 
  CheckSquare, BookOpen, Star, HelpCircle, AlertCircle, RefreshCw, Zap
} from "lucide-react";
import { CalendarEvent } from "@/types/calendar.types";
import { useRouter } from "next/navigation";
import { toLocalDateStr, formatTime12h } from "@/lib/utils";
import { useCalendarStore } from "@/store/use-calendar-store";
import { useTargetYear } from "@/store/use-auth-store";
import { examDateFor } from "@/lib/goals/exam-year";
import { requestNotificationPermission } from "@/lib/notifications/reminder-scheduler";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { DatePicker } from "@/components/ui/date-picker";

export function StudyPlanner() {
  const router = useRouter();
  const examDay = examDateFor(useTargetYear(), null); // this branch's paper day, marked on the grid
  const { events, loadEvents, addEvent, updateEvent, deleteEvent, reorderEvents } = useCalendarStore();
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [viewType, setViewType] = useState<"month" | "week" | "day">("month");
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const [draggedEventId, setDraggedEventId] = useState<string | null>(null);
  const [dragOverEventId, setDragOverEventId] = useState<string | null>(null);
  
  // Event creation form state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newEvent, setNewEvent] = useState<Partial<CalendarEvent>>({
    title: "",
    description: "",
    category: "Study",
    date: toLocalDateStr(),
    color: "#0f6b4a",
    priority: "Medium",
    completed: false,
    studyType: "Study",
    difficulty: "Medium",
    targetQuestions: 15,
    timeRangeType: "start_time",
    startTime: "10:00",
    endTime: "11:00",
    durationMin: 60,
    estimatedDurationMin: 60,
    revisionCycle: "One Time",
    status: "Pending",
    notes: "",
    reminderToggle: false,
    subject: "",
    topic: "",
    section: ""
  });

  // Selected day state for detail preview
  const [selectedDateStr, setSelectedDateStr] = useState<string>(
    toLocalDateStr()
  );

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title) return;

    const event: CalendarEvent = {
      id: crypto.randomUUID(),
      title: newEvent.title,
      description: newEvent.description || "",
      category: newEvent.category || "Study",
      date: newEvent.date || selectedDateStr,
      color: newEvent.color || "#0f6b4a",
      priority: newEvent.priority || "Medium",
      completed: false,
      studyType: newEvent.studyType || "Study",
      difficulty: newEvent.difficulty || "Medium",
      targetQuestions: Number(newEvent.targetQuestions) || 15,
      timeRangeType: newEvent.timeRangeType || "date_only",
      startTime: newEvent.startTime || "10:00",
      endTime: newEvent.endTime || "11:00",
      durationMin: Number(newEvent.durationMin) || 60,
      estimatedDurationMin: Number(newEvent.estimatedDurationMin) || 60,
      revisionCycle: newEvent.revisionCycle || "One Time",
      status: "Pending",
      notes: newEvent.notes || "",
      reminderToggle: !!newEvent.reminderToggle,
      subject: newEvent.subject || "",
      topic: newEvent.topic || "",
      section: newEvent.section || ""
    };

    await addEvent(event);
    setIsAddOpen(false);
    
    // Reset Form
    setNewEvent({
      title: "",
      description: "",
      category: "Study",
      date: selectedDateStr,
      color: "#0f6b4a",
      priority: "Medium",
      completed: false,
      studyType: "Study",
      difficulty: "Medium",
      targetQuestions: 15,
      timeRangeType: "start_time",
      startTime: "10:00",
      endTime: "11:00",
      durationMin: 60,
      estimatedDurationMin: 60,
      revisionCycle: "One Time",
      status: "Pending",
      notes: "",
      reminderToggle: false,
      subject: "",
      topic: "",
      section: ""
    });
  };

  const handleStatusChange = async (id: string, nextStatus: CalendarEvent["status"]) => {
    await updateEvent(id, { status: nextStatus, completed: nextStatus === "Completed" });
  };

  const handleToggleComplete = async (id: string) => {
    const event = events.find(e => e.id === id);
    if (!event) return;
    const nextCompleted = !event.completed;
    await updateEvent(id, { completed: nextCompleted, status: nextCompleted ? "Completed" : "Pending" });
  };

  const handleDeleteEvent = async (id: string) => {
    await deleteEvent(id);
  };

  // Launch target engine dynamically (Quick Launch - Part 7)
  const handleLaunchEvent = (event: CalendarEvent) => {
    const type = event.studyType;
    if (type === "Revision") {
      router.push("/revision");
    } else if (type === "Mock Test") {
      router.push("/setup");
    } else if (type === "Bookmarks") {
      router.push("/bookmarks");
    } else if (type === "Mistakes") {
      router.push("/mistakes");
    } else if (type === "Custom Test" || type === "Weak Topics" || type === "Random Practice") {
      const topicParam = event.topic ? `?topic=${encodeURIComponent(event.topic)}` : "";
      router.push(`/setup${topicParam}`);
    } else {
      router.push("/setup");
    }
  };

  // Month days calculator
  const monthDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayIndex = new Date(year, month, 1).getDay();
    const lastDay = new Date(year, month + 1, 0).getDate();
    const prevMonthLastDay = new Date(year, month, 0).getDate();

    const days = [];

    // Prev month overflow days
    for (let i = firstDayIndex; i > 0; i--) {
      const prevDate = new Date(year, month - 1, prevMonthLastDay - i + 1);
      days.push({ date: prevDate, isCurrentMonth: false });
    }

    // Current month days
    for (let i = 1; i <= lastDay; i++) {
      const date = new Date(year, month, i);
      days.push({ date, isCurrentMonth: true });
    }

    // Next month overflow days
    const totalSlots = 42;
    const nextDaysNeeded = totalSlots - days.length;
    for (let i = 1; i <= nextDaysNeeded; i++) {
      const nextDate = new Date(year, month + 1, i);
      days.push({ date: nextDate, isCurrentMonth: false });
    }

    return days;
  }, [currentDate]);

  // Week days calculator
  const weekDays = useMemo(() => {
    const currentDayOfWeek = currentDate.getDay();
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDayOfWeek);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      days.push(date);
    }
    return days;
  }, [currentDate]);

  const changeMonth = (direction: number) => {
    const newDate = new Date(currentDate);
    if (viewType === "month") {
      newDate.setMonth(currentDate.getMonth() + direction);
    } else if (viewType === "week") {
      newDate.setDate(currentDate.getDate() + direction * 7);
    } else {
      newDate.setDate(currentDate.getDate() + direction);
    }
    setCurrentDate(newDate);
  };

  const setToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDateStr(toLocalDateStr(today));
  };

  const selectedDayEvents = useMemo(() => {
    return events.filter(e => e.date === selectedDateStr);
  }, [events, selectedDateStr]);

  const todayStr = toLocalDateStr();
  
  // Dashboard highlights (Today, Upcoming, Overdue, Completed) - Part 7
  const stats = useMemo(() => {
    const todayEvents = events.filter(e => e.date === todayStr);
    const completedToday = todayEvents.filter(e => e.completed || e.status === "Completed").length;
    const pendingToday = todayEvents.filter(e => e.status === "Pending" || e.status === "In Progress").length;

    // Overdue tasks
    const overdue = events.filter(e => e.date < todayStr && e.status !== "Completed" && e.status !== "Cancelled");
    
    // Upcoming tasks (next 7 days)
    const upcoming = events.filter(e => e.date > todayStr && e.status !== "Completed")
      .sort((a, b) => a.date.localeCompare(b.date));

    // Completed Today list
    const completedList = events.filter(e => e.date === todayStr && e.status === "Completed");

    return {
      completedToday,
      pendingToday,
      overdue,
      upcoming,
      completedList
    };
  }, [events, todayStr]);

  // Priority color tags
  const priorityColors = {
    Low: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    Medium: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    High: "bg-rose-500/10 text-rose-500 border-rose-500/20"
  };

  // Status badge colors
  const statusColors = {
    Pending: "bg-slate-500/10 text-slate-500 border-slate-500/20",
    "In Progress": "bg-[var(--surface-secondary)] text-[var(--rx-acc)] border-[var(--border)]",
    Completed: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    Skipped: "bg-gray-400/10 text-gray-500 border-gray-400/20 dashed",
    Cancelled: "bg-rose-500/10 text-rose-500 border-rose-500/20 line-through"
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
      
      {/* Left Column: Visual study calendar planner dashboard */}
      <div className="lg:col-span-8 border-t-2 border-[var(--rx-ink)] bg-[var(--surface)] p-5 md:p-6 flex flex-col h-[700px] overflow-hidden">
        
        {/* Header: the month is the headline; controls are square and quiet */}
        <div className="flex-none flex flex-col sm:flex-row gap-3 justify-between sm:items-end pb-4 mb-4 border-b border-[var(--border)]">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[var(--text-secondary)]">{viewType} view</p>
            <h3 className="mt-1 text-3xl sm:text-4xl font-black leading-none tracking-tight text-[var(--rx-ink)]">
              {currentDate.toLocaleDateString(undefined, { month: "long", year: "numeric", day: viewType === "day" ? "numeric" : undefined })}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-3" role="tablist" aria-label="Calendar view">
              {["month", "week", "day"].map((type) => (
                <button key={type} role="tab" aria-selected={viewType === type} onClick={() => setViewType(type as any)}
                  className={`h-8 cursor-pointer border-b-2 text-[11px] font-bold uppercase tracking-[.1em] ${viewType === type ? "border-[var(--rx-acc)] text-[var(--text-primary)]" : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"}`}>
                  {type}
                </button>
              ))}
            </div>
            <div className="flex items-center">
              <button onClick={() => changeMonth(-1)} aria-label="Previous" className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--rx-ink)] text-[var(--rx-ink)] hover:bg-[var(--rx-ink)] hover:text-[var(--rx-bg)]"><ChevronLeft className="w-4 h-4" /></button>
              <button onClick={setToday} className="-ml-px inline-flex h-9 cursor-pointer items-center border border-[var(--rx-ink)] px-3 text-[11px] font-bold uppercase tracking-[.1em] text-[var(--rx-ink)] hover:bg-[var(--rx-ink)] hover:text-[var(--rx-bg)]">Today</button>
              <button onClick={() => changeMonth(1)} aria-label="Next" className="-ml-px inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--rx-ink)] text-[var(--rx-ink)] hover:bg-[var(--rx-ink)] hover:text-[var(--rx-bg)]"><ChevronRight className="w-4 h-4" /></button>
            </div>
            <button onClick={() => setIsAddOpen(true)} title="Schedule a block" className="inline-flex h-9 cursor-pointer items-center gap-1.5 bg-[var(--rx-ink)] px-3 text-[11px] font-bold uppercase tracking-[.1em] text-[var(--rx-bg)]">
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
        </div>

        {/* View grids */}
        <div className="flex-1 overflow-hidden">
          {viewType === "month" && (
            <div className="h-full flex flex-col">
              <div className="grid grid-cols-7 mb-1.5">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                  <div key={day} className="px-2 text-[10px] font-bold uppercase tracking-[.16em] text-[var(--text-secondary)]">{day}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 grid-rows-[repeat(6,minmax(0,1fr))] flex-1 min-h-0 gap-px bg-[var(--border)] border border-[var(--border)]">
                {monthDays.map((slot, idx) => {
                  const dateStr = toLocalDateStr(slot.date);
                  const dayEvents = events.filter(e => e.date === dateStr);
                  const isSelected = selectedDateStr === dateStr;
                  const isToday = todayStr === dateStr;
                  const isExam = dateStr === examDay;
                  const weekend = idx % 7 === 0 || idx % 7 === 6;

                  return (
                    <button
                      key={dateStr + idx}
                      onClick={() => setSelectedDateStr(dateStr)}
                      aria-label={`${slot.date.toDateString()}${dayEvents.length ? `, ${dayEvents.length} blocks` : ""}${isExam ? ", your paper day" : ""}`}
                      aria-current={isToday ? "date" : undefined}
                      className={`relative flex min-w-0 flex-col items-stretch gap-1 overflow-hidden p-1.5 sm:p-2 text-left cursor-pointer transition-colors ${
                        isToday ? "bg-[var(--rx-ink)] text-[var(--rx-bg)]" : weekend && slot.isCurrentMonth ? "bg-[var(--surface-secondary)] hover:bg-[var(--surface)]" : "bg-[var(--surface)] hover:bg-[var(--surface-secondary)]"
                      } ${isSelected ? "outline outline-2 -outline-offset-2 outline-[var(--rx-acc)] z-10" : ""} ${!slot.isCurrentMonth ? "[&>*]:opacity-40" : ""}`}
                    >
                      <span className="flex items-start justify-between gap-1">
                        <span className={`font-num text-xl sm:text-2xl font-black leading-none tracking-tight ${isToday ? "text-[var(--rx-bg)]" : "text-[var(--text-primary)]"}`}>{slot.date.getDate()}</span>
                        {isExam && <span className="bg-[var(--rx-acc)] px-1 py-0.5 text-[8px] font-bold uppercase leading-none tracking-[.1em] text-white">Paper</span>}
                      </span>

                      {dayEvents.length > 0 && (
                        <span className="mt-auto flex min-w-0 flex-col gap-0.5">
                          {dayEvents.slice(0, 2).map(e => (
                            <span key={e.id} className={`hidden sm:block truncate border-l-[3px] pl-1 text-[10px] font-semibold leading-tight ${e.completed ? "line-through opacity-60" : ""} ${isToday ? "text-[var(--rx-bg)]" : "text-[var(--text-primary)]"}`} style={{ borderColor: e.color || "#0f6b4a" }}>{e.title}</span>
                          ))}
                          <span className="flex items-center gap-1">
                            <span className="flex gap-0.5 sm:hidden">{dayEvents.slice(0, 3).map(e => <span key={e.id} className="h-1.5 w-1.5" style={{ backgroundColor: e.color || "#0f6b4a" }} />)}</span>
                            {dayEvents.length > 2 && <span className={`hidden sm:inline text-[10px] font-bold font-num ${isToday ? "text-[var(--rx-bg)]" : "text-[var(--text-secondary)]"}`}>+{dayEvents.length - 2} more</span>}
                          </span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {viewType === "week" && (
            <div className="h-full grid grid-cols-7 gap-2">
              {weekDays.map((day, idx) => {
                const dateStr = toLocalDateStr(day);
                const dayEvents = events.filter(e => e.date === dateStr);
                const isSelected = selectedDateStr === dateStr;
                const isToday = todayStr === dateStr;

                return (
                  <div 
                    key={dateStr + idx}
                    className={`flex flex-col rounded-none border p-3 h-full overflow-hidden transition ${
                      isSelected 
                        ? "border-[var(--border)] bg-[var(--surface-secondary)]" 
                        : "border-[var(--border-subtle)] bg-[var(--surface-secondary)]/30"
                    }`}
                  >
                    <button 
                      onClick={() => setSelectedDateStr(dateStr)}
                      className="w-full text-left mb-3 cursor-pointer"
                    >
                      <p className="text-xs font-black text-[var(--text-muted)] tracking-normal">
                        {day.toLocaleDateString(undefined, { weekday: "short" })}
                      </p>
                      <p className={`text-2xl font-black font-num mt-0.5 leading-none ${isToday ? 'text-[var(--rx-acc)]' : 'text-[var(--text-primary)]'}`}>
                        {day.getDate()}
                      </p>
                    </button>

                    <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar pr-1">
                      {dayEvents.map(e => (
                        <div 
                          key={e.id}
                          onClick={() => setSelectedDateStr(dateStr)}
                          className="p-2 border rounded-none text-[10px] font-bold leading-normal truncate cursor-pointer shadow-sm bg-[var(--surface)] transition-transform"
                          style={{ borderLeft: `3px solid ${e.color || '#0f6b4a'}` }}
                        >
                          {e.title}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {viewType === "day" && (
            <div className="h-full flex flex-col overflow-y-auto custom-scrollbar pr-1">
              <div className="space-y-3">
                {events
                  .filter(e => e.date === toLocalDateStr(currentDate))
                  .sort((a,b) => (a.startTime || "10:00").localeCompare(b.startTime || "10:00"))
                  .map(e => (
                    <div 
                      key={e.id} 
                      className="p-4 bg-[var(--surface-secondary)] border border-[var(--border-subtle)] rounded-none flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: e.color || '#0f6b4a' }} />
                        <div>
                          <h4 className={`font-bold text-sm text-[var(--text-primary)] ${e.completed ? 'line-through opacity-40' : ''}`}>
                            {e.title}
                          </h4>
                          <p className="text-xs text-[var(--text-secondary)] font-medium mt-1">
                            {formatTime12h(e.startTime || "10:00")} {e.endTime ? `to ${formatTime12h(e.endTime)}` : ""} • {e.studyType}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleLaunchEvent(e)}
                          className="p-2 hover:bg-[var(--surface-elevated)] border border-[var(--border)] rounded-none text-[var(--rx-acc)] transition-colors cursor-pointer"
                          title="Quick Launch Test Engine"
                        >
                          <Play className="w-3.5 h-3.5 fill-[var(--rx-acc)] stroke-none" />
                        </button>
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: High Fidelity Planner widgets / Details Sidebar */}
      <div className="lg:col-span-4 border-t-2 border-[var(--rx-ink)] bg-[var(--surface)] p-5 flex flex-col h-[700px] overflow-hidden divide-y divide-[var(--border)]">
        
        {/* Selected day: the date is the headline, the count sits beside it */}
        <div className="flex-none pb-4">
          <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[var(--text-secondary)]">
            {new Date(selectedDateStr + "T00:00:00").toLocaleDateString(undefined, { weekday: "long" })}
          </p>
          <div className="mt-1 flex items-end justify-between gap-3">
            <p className="font-num text-3xl font-black leading-none tracking-tight text-[var(--rx-ink)]">
              {new Date(selectedDateStr + "T00:00:00").toLocaleDateString(undefined, { day: "numeric", month: "short" })}
            </p>
            <span className="text-xs font-bold text-[var(--rx-acc)]"><span className="font-num">{selectedDayEvents.length}</span> {selectedDayEvents.length === 1 ? "block" : "blocks"}</span>
          </div>
        </div>

        {/* Selected date events */}
        <div className="flex-1 overflow-y-auto py-4 pr-1 -mr-1 custom-scrollbar space-y-3">
          {selectedDayEvents.length === 0 ? (
            <div className="h-full flex flex-col items-start justify-center gap-3 px-1 text-[var(--text-secondary)]">
              <p className="text-base font-extrabold text-[var(--text-primary)]">Nothing planned for this day.</p>
              <p className="text-xs leading-relaxed">Add a block for a revision, a mock or a practice set, or let the planner place them for you from your free times.</p>
              <button type="button" onClick={() => setIsAddOpen(true)} className="inline-flex h-9 cursor-pointer items-center gap-1.5 bg-[var(--rx-ink)] px-3 text-[11px] font-bold uppercase tracking-[.08em] text-[var(--rx-bg)] hover:bg-[var(--rx-acc)]"><Plus className="h-3.5 w-3.5" /> Add a block</button>
            </div>
          ) : (
            selectedDayEvents.map(e => (
              <div
                key={e.id}
                draggable
                onDragStart={() => setDraggedEventId(e.id)}
                onDragEnter={() => setDragOverEventId(e.id)}
                onDragEnd={() => { setDraggedEventId(null); setDragOverEventId(null); }}
                onDragOver={(ev) => ev.preventDefault()}
                onDrop={(ev) => {
                  ev.preventDefault();
                  if (draggedEventId) reorderEvents(draggedEventId, e.id);
                  setDraggedEventId(null);
                  setDragOverEventId(null);
                }}
                className={`p-4 bg-[var(--surface-secondary)] border border-[var(--border-subtle)] rounded-none flex flex-col justify-between gap-3 shadow-sm hover:border-[var(--border)] transition-colors group relative cursor-grab active:cursor-grabbing ${
                  dragOverEventId === e.id && draggedEventId !== e.id ? "ring-2 ring-[var(--rx-acc)]" : ""
                } ${draggedEventId === e.id ? "opacity-40" : ""}`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0 pr-6">
                    <div className="flex items-center gap-1.5 flex-wrap mb-1">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black tracking-normal border ${priorityColors[e.priority || "Medium"]}`}>
                        {e.priority}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black tracking-normal border ${statusColors[e.status || "Pending"]}`}>
                        {e.status}
                      </span>
                      {e.difficulty && (
                        <span className="bg-slate-100 dark:bg-slate-800 border border-[var(--border-subtle)] text-[8px] font-black tracking-normal text-[var(--text-secondary)] px-2 py-0.5 rounded">
                          {e.difficulty}
                        </span>
                      )}
                    </div>
                    
                    <h5 className={`font-bold text-xs text-[var(--text-primary)] leading-normal ${e.completed ? 'line-through text-[var(--text-muted)]' : ''}`}>
                      {e.title}
                    </h5>
                    <p className="text-[10px] text-[var(--text-secondary)] font-medium mt-1 leading-normal">
                      {e.description || "No description provided."}
                    </p>
                    
                    {/* Metadata indicators (Subject/Topic) */}
                    {(e.subject || e.topic) && (
                      <div className="mt-2 flex items-center gap-2 text-[9px] font-semibold text-[var(--text-muted)] flex-wrap">
                        {e.subject && <span className="bg-[var(--surface-elevated)] border border-[var(--border-subtle)] px-1.5 py-0.5 rounded">{e.subject}</span>}
                        {e.topic && <span className="text-[var(--text-secondary)]">/ {e.topic}</span>}
                      </div>
                    )}
                  </div>
                  
                  <button 
                    onClick={() => handleDeleteEvent(e.id)}
                    className="absolute top-4 right-4 p-1 hover:bg-rose-50 dark:hover:bg-rose-900/30 text-rose-500 rounded-none transition opacity-0 group-hover:opacity-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex justify-between items-center mt-2 pt-2 border-t border-[var(--border-subtle)]/50">
                  <div className="flex items-center gap-2 text-[9px] text-[var(--text-secondary)] font-bold font-num">
                    <Clock3 className="w-3 h-3 text-[var(--text-muted)]" />
                    <span>{formatTime12h(e.startTime || "10:00")}{e.endTime ? ` - ${formatTime12h(e.endTime)}` : ""}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* Status selection popover dropdown to track states */}
                    <CustomDropdown
                      value={e.status || "Pending"}
                      onChange={(v) => handleStatusChange(e.id, v as any)}
                      options={[
                        { label: "Pending", value: "Pending" },
                        { label: "In Progress", value: "In Progress" },
                        { label: "Completed", value: "Completed" },
                        { label: "Skipped", value: "Skipped" },
                        { label: "Cancelled", value: "Cancelled" },
                      ]}
                      className="w-[104px] text-[9px] [&>button]:px-1.5 [&>button]:py-0.5 [&>button]:rounded-none"
                    />

                    {/* Launch Engine */}
                    <button
                      onClick={() => handleLaunchEvent(e)}
                      className="p-1 hover:bg-[var(--surface-secondary)] border border-[var(--border)] rounded-none text-[var(--rx-acc)] transition-colors cursor-pointer"
                      title="Launch Study Target"
                    >
                      <Play className="w-3 h-3 fill-[var(--rx-acc)] stroke-none" />
                    </button>
                  </div>
                </div>

              </div>
            ))
          )}
        </div>

        {/* Overdue/Pending summary metrics */}
        <div className="flex-none pt-4 bg-[var(--surface-secondary)]/10">
          <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-black uppercase text-[var(--text-secondary)] tracking-wider">
            <div className="bg-[var(--surface-secondary)] border border-[var(--border-subtle)] p-2 rounded-none">
              <span className="block text-rose-500 text-sm font-black font-num">{stats.overdue.length}</span>
              <span>Overdue</span>
            </div>
            <div className="bg-[var(--surface-secondary)] border border-[var(--border-subtle)] p-2 rounded-none">
              <span className="block text-[var(--rx-acc)] text-sm font-black font-num">{stats.pendingToday}</span>
              <span>Pending today</span>
            </div>
            <div className="bg-[var(--surface-secondary)] border border-[var(--border-subtle)] p-2 rounded-none">
              <span className="block text-emerald-500 text-sm font-black font-num">{stats.completedToday}</span>
              <span>Solved today</span>
            </div>
          </div>
        </div>

      </div>

      {/* ADD/CREATE PLAN EVENT DIALOG — portaled to body; this component is often rendered
          inside a hover-transformed card, which would otherwise hijack position:fixed. */}
      {mounted && createPortal(
      <AnimatePresence>
        {isAddOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-xl bg-[var(--surface)] border border-[var(--border)] rounded-none popover-surface p-6 overflow-hidden z-10 max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              <h4 className="font-extrabold text-base text-[var(--text-primary)] mb-5">Create planned study event</h4>
              
              <form onSubmit={handleAddEvent} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Study title</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Revision: Algorithms & Data Structs" aria-label="e.g. Revision: Algorithms & Data Structs"
                    value={newEvent.title}
                    onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                    className="w-full p-3 bg-[var(--background)] border border-[var(--border)] text-[var(--text-primary)] text-sm rounded-none focus:ring-2 focus:ring-[var(--rx-acc)] focus:border-transparent outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Study type</label>
                    <CustomDropdown
                      value={newEvent.studyType || "Study"}
                      onChange={(v) => setNewEvent({ ...newEvent, studyType: v as any })}
                      options={[
                        { label: "Study", value: "Study" },
                        { label: "Revision", value: "Revision" },
                        { label: "Mock Test", value: "Mock Test" },
                        { label: "Custom Test", value: "Custom Test" },
                        { label: "Mistakes Review", value: "Mistakes" },
                        { label: "Bookmarks Review", value: "Bookmarks" },
                        { label: "Weak Topics Practice", value: "Weak Topics" },
                        { label: "Random Practice", value: "Random Practice" },
                      ]}
                      className="w-full text-sm [&>button]:p-3 [&>button]:rounded-none"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Priority</label>
                    <CustomDropdown
                      value={newEvent.priority || "Medium"}
                      onChange={(v) => setNewEvent({ ...newEvent, priority: v as any })}
                      options={[
                        { label: "Low", value: "Low" },
                        { label: "Medium", value: "Medium" },
                        { label: "High", value: "High" },
                      ]}
                      className="w-full text-sm [&>button]:p-3 [&>button]:rounded-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Subject</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Core CS" aria-label="e.g. Core CS"
                      value={newEvent.subject}
                      onChange={e => setNewEvent({ ...newEvent, subject: e.target.value })}
                      className="w-full p-2.5 bg-[var(--background)] border border-[var(--border)] text-[var(--text-primary)] text-xs rounded-none outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Topic</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Graph Search" aria-label="e.g. Graph Search"
                      value={newEvent.topic}
                      onChange={e => setNewEvent({ ...newEvent, topic: e.target.value })}
                      className="w-full p-2.5 bg-[var(--background)] border border-[var(--border)] text-[var(--text-primary)] text-xs rounded-none outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Section</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Section A" aria-label="e.g. Section A"
                      value={newEvent.section}
                      onChange={e => setNewEvent({ ...newEvent, section: e.target.value })}
                      className="w-full p-2.5 bg-[var(--background)] border border-[var(--border)] text-[var(--text-primary)] text-xs rounded-none outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Difficulty</label>
                    <CustomDropdown
                      value={newEvent.difficulty || "Medium"}
                      onChange={(v) => setNewEvent({ ...newEvent, difficulty: v as any })}
                      options={[
                        { label: "Easy", value: "Easy" },
                        { label: "Medium", value: "Medium" },
                        { label: "Hard", value: "Hard" },
                      ]}
                      className="w-full text-xs [&>button]:p-2.5 [&>button]:rounded-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Target questions</label>
                    <NumberStepper
                      size="sm"
                      ariaLabel="Target questions"
                      min={0}
                      max={500}
                      value={Number(newEvent.targetQuestions) || 0}
                      onChange={v => setNewEvent({ ...newEvent, targetQuestions: v })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Revision cycle</label>
                    <CustomDropdown
                      value={newEvent.revisionCycle || "One Time"}
                      onChange={(v) => setNewEvent({ ...newEvent, revisionCycle: v as any })}
                      options={[
                        { label: "One Time", value: "One Time" },
                        { label: "Daily", value: "Daily" },
                        { label: "Weekly", value: "Weekly" },
                        { label: "Every 3 Days", value: "Every 3 Days" },
                        { label: "Every 7 Days", value: "Every 7 Days" },
                        { label: "Every 14 Days", value: "Every 14 Days" },
                        { label: "Every Month", value: "Every Month" },
                      ]}
                      className="w-full text-xs [&>button]:p-2.5 [&>button]:rounded-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Date</label>
                    <DatePicker
                      value={newEvent.date || ""}
                      onChange={(v) => setNewEvent({ ...newEvent, date: v })}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Time range mode</label>
                    <CustomDropdown
                      value={newEvent.timeRangeType || "date_only"}
                      onChange={(v) => setNewEvent({ ...newEvent, timeRangeType: v as any })}
                      options={[
                        { label: "Date Only (No Time)", value: "date_only" },
                        { label: "Date + Start Time", value: "start_time" },
                        { label: "Date + Start & End Time", value: "start_end" },
                        { label: "Date + Start Time + Duration", value: "duration" },
                      ]}
                      className="w-full text-sm [&>button]:p-3 [&>button]:rounded-none"
                    />
                  </div>
                </div>

                {newEvent.timeRangeType !== "date_only" && (
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Start time</label>
                      <TimePicker value={newEvent.startTime ?? ""} onChange={v => setNewEvent({ ...newEvent, startTime: v })} />
                    </div>
                    {newEvent.timeRangeType === "start_end" && (
                      <div className="space-y-1">
                        <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">End time</label>
                        <TimePicker value={newEvent.endTime ?? ""} onChange={v => setNewEvent({ ...newEvent, endTime: v })} />
                      </div>
                    )}
                    {(newEvent.timeRangeType === "duration" || newEvent.timeRangeType === "start_end") && (
                      <div className="space-y-1">
                        <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Duration (Mins)</label>
                        <NumberStepper
                          size="sm"
                          ariaLabel="Duration in minutes"
                          min={0}
                          max={600}
                          step={5}
                          value={Number(newEvent.durationMin) || 0}
                          onChange={v => setNewEvent({ ...newEvent, durationMin: v })}
                        />
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-xs font-black tracking-normal text-[var(--text-secondary)]">Notes / Instructions</label>
                  <textarea 
                    placeholder="Provide additional study notes or checklist..." aria-label="Provide additional study notes or checklist..."
                    value={newEvent.notes}
                    onChange={e => setNewEvent({ ...newEvent, notes: e.target.value })}
                    className="w-full p-3 bg-[var(--background)] border border-[var(--border)] text-[var(--text-primary)] text-sm rounded-none focus:ring-2 focus:ring-[var(--rx-acc)] focus:border-transparent outline-none resize-none h-16"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="reminderToggle"
                      checked={newEvent.reminderToggle}
                      onChange={async e => {
                        const enabled = e.target.checked;
                        if (enabled) await requestNotificationPermission();
                        setNewEvent({
                          ...newEvent,
                          reminderToggle: enabled,
                          // A reminder needs a concrete time to fire at; date-only events
                          // have none, so promote to a start-time mode when enabling.
                          timeRangeType: enabled && newEvent.timeRangeType === "date_only" ? "start_time" : newEvent.timeRangeType,
                        });
                      }}
                      className="w-4 h-4 rounded text-[var(--rx-acc)] focus:ring-[var(--rx-acc)]"
                    />
                    <label htmlFor="reminderToggle" className="text-xs font-black tracking-normal text-[var(--text-secondary)] cursor-pointer">
                      Enable Reminder {newEvent.reminderToggle && newEvent.startTime ? `@ ${formatTime12h(newEvent.startTime)}` : ""}
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      type="button"
                      onClick={() => setIsAddOpen(false)}
                      className="px-4 py-2 bg-[var(--surface-secondary)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-var(--text-primary) text-xs font-bold tracking-normal rounded-none transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="px-6 py-2 bg-[#0f6b4a] hover:bg-[#0f6b4a] text-white text-xs font-bold tracking-normal rounded-none transition-colors cursor-pointer shadow-lg shadow-none"
                    >
                      Add Event
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
      )}

    </div>
  );
}
