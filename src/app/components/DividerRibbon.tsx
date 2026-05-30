// Marquee ribbon divider — full-width, massive typography, department names
const DividerRibbon = ({ text }: { text: string }) => (
  <div className="w-full border-y-2 border-foreground overflow-hidden py-4 bg-background flex whitespace-nowrap group">
    <div className="flex animate-[marquee_25s_linear_infinite] group-hover:animate-[marquee_12s_linear_infinite]">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="flex items-center font-clash font-bold text-[10vw] md:text-[8vw] leading-none uppercase tracking-[-0.04em] px-6 py-2"
        >
          {text}
          <span className="text-primary mx-6">✚</span>
        </div>
      ))}
    </div>
  </div>
);

export default DividerRibbon;
