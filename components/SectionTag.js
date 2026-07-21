export default function SectionTag({ children }) {
  return (
    <div className="inline-flex items-center gap-2 font-mono text-[12px] tracking-wide text-wireDeep dark:text-wire mb-4">
      {children}
    </div>
  );
}
