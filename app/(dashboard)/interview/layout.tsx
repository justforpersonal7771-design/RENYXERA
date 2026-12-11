import { InterviewGate } from "@/components/interview/interview-gate";
import { IvShell } from "@/components/interview/iv-nav";

export default function InterviewLayout({ children }: { children: React.ReactNode }) {
  return <InterviewGate><IvShell>{children}</IvShell></InterviewGate>;
}
