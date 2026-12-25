import BottomBar from "./BottomBar";

interface Props {
  children: React.ReactNode;
}

export default function AppShell({ children }: Props) {
  return (
    <div className="h-dvh bg-(--bg)">
      <main className="h-full overflow-y-auto pt-[calc(1.5rem+env(safe-area-inset-top))] pb-32">
        {children}
      </main>
      <BottomBar />
    </div>
  );
}
