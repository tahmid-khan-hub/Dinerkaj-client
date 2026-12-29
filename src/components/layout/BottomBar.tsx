import { CalendarDays, ListChecks, StickyNote } from "lucide-react";
import { NavLink, useLocation } from "react-router";

const tabs = [
  { path: "/tasks", label: "Tasks", icon: ListChecks },
  { path: "/notes", label: "Notes", icon: StickyNote },
  { path: "/plans", label: "Plans", icon: CalendarDays },
];

export default function BottomBar() {
  const { pathname } = useLocation();
  const activeIndex = tabs.findIndex((tab) => pathname.startsWith(tab.path));
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 bg-linear-to-t from-(--bg) from-45% to-transparent px-4 pt-10 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-md pr-20">
        <nav
          aria-label="Pages"
          className="pointer-events-auto h-16 rounded-full bg-(--bg-elevated) p-1"
        >
          <div className="relative flex h-full">
            {activeIndex >= 0 && (
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-(--accent) transition-transform duration-400 ease-[cubic-bezier(.3,1.35,.5,1)] motion-reduce:transition-none"
                style={{ transform: `translateX(${activeIndex * 100}%)` }}
              />
            )}

            {tabs.map(({ path, label, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-sm leading-none font-bold transition-colors duration-200 active:scale-95 ${
                    isActive ? "text-(--on-accent)" : "text-(--text-secondary)"
                  }`
                }
              >
                <Icon size={23} strokeWidth={2.2} aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
