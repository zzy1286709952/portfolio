interface TimelineItemProps {
  year: string;
  event: string;
  index: number;
}

export default function TimelineItem({ year, event, index }: TimelineItemProps) {
  return (
    <div className="flex gap-4 items-start" key={`timeline-${index}`}>
      {/* Dot + line */}
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-peach dark:bg-warm-peach-dark flex-shrink-0 mt-1.5 ring-4 ring-warm-cream dark:ring-warm-dark" />
        {index < 99 && (
          <div className="w-px h-full bg-peach/30 dark:bg-warm-peach-dark/30 mt-1" />
        )}
      </div>
      {/* Content */}
      <div className="pb-8">
        <span className="text-sm font-medium text-peach dark:text-warm-peach-dark">{year}</span>
        <p className="text-sm text-current/70 mt-0.5">{event}</p>
      </div>
    </div>
  );
}
