export default function TasksPageHeading() {
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h1 className="text-4xl leading-none">Tasks</h1>
        <p className="mt-1 text-(--text-secondary)">{today}</p>
      </div>
      <p lang="bn" className="text-xl font-semibold text-(--accent)">
        দিনের কাজ
      </p>
    </div>
  );
}
