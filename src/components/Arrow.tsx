export default function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg aria-hidden="true" className="size-6 md:size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d={flip ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}
