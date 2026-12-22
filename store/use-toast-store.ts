import { create } from "zustand";

export type ToastType = "success" | "error" | "info";

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastState {
  toasts: Toast[];
  show: (message: string, type?: ToastType) => void;
  dismiss: (id: string) => void;
}

/** Reading time: about 15 characters a second plus a short lead-in, never under 3.5 s, errors stay a little longer, never over 10 s. */
const dismissAfter = (message: string, type?: string) => Math.min(10_000, Math.max(3_500, 1_800 + message.length * 65 + (type === "error" ? 1_500 : 0)));

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],

  show: (message, type = "success") => {
    const id = crypto.randomUUID();
    set({ toasts: [...get().toasts, { id, message, type }] });
    setTimeout(() => get().dismiss(id), dismissAfter(message, type));
  },

  dismiss: (id) => {
    set({ toasts: get().toasts.filter((t) => t.id !== id) });
  },
}));
