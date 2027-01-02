import { useDayTheme } from "@/hooks/useDayTheme";
import BottomBar from "./BottomBar";

interface Props {
  children: React.ReactNode;
}

export default function AppShell({ children }: Props) {
  useDayTheme();

  return (
    <div className="h-dvh bg-(--bg)">
      <main className="h-full overflow-y-auto bg-(image:--page-sky) bg-local pt-[calc(1.5rem+env(safe-area-inset-top))] pb-32">
        {children}
      </main>
      <BottomBar />
    </div>
  );
}
