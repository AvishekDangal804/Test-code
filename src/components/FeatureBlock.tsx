type FeatureBlockProps = {
  title: string;
  description?: string;
  index?: number;
  surface?: "light" | "dark";
  headingLevel?: "h3" | "h4";
};

export default function FeatureBlock({
  title,
  description,
  index,
  surface = "light",
  headingLevel: Heading = "h3",
}: FeatureBlockProps) {
  const isDark = surface === "dark";


  return (
    <div className={`flex flex-col gap-3 border-t pt-6 ${isDark ? "border-white/15" : "border-grey-200"}`}>
      {typeof index === "number" ? (
        <span className="font-heading text-sm font-semibold tabular-nums text-accent-green">
          {String(index + 1).padStart(2, "0")}
        </span>
      ) : (
        <span className="h-1 w-10 rounded-full bg-brand-swoosh" aria-hidden />
      )}
      <Heading className={`font-heading text-lg font-bold tracking-tight ${isDark ? "text-white" : "text-ink"}`}>
        {title}
      </Heading>
      {description && (
        <p className={`text-sm leading-relaxed ${isDark ? "text-white/65" : "text-grey-600"}`}>{description}</p>
      )}
    </div>
  );
}
