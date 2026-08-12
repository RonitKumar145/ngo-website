import { EventItem as EventType } from "@/data/events";

interface EventItemProps {
  event: EventType;
  onDetailsClick?: (title: string) => void;
}

export default function EventItem({ event, onDetailsClick }: EventItemProps) {
  return (
    <div className="py-8 border-b border-divider group flex flex-col md:flex-row md:items-center justify-between hover:bg-surface-container/50 transition-colors rounded-lg px-4 -mx-4">
      <div className="flex-1 md:pr-8 mb-4 md:mb-0">
        <div className="flex items-center space-x-4 mb-2 text-sm flex-wrap gap-y-1">
          <span className="font-label-caps text-label-caps text-primary font-semibold">
            {event.date}
          </span>
          <span className="text-divider">|</span>
          <span className="font-label-caps text-label-caps text-primary flex items-center">
            <span className="material-symbols-outlined text-[14px] mr-1">sell</span>
            {event.category}
          </span>
          <span className="text-divider">|</span>
          <span className="font-label-caps text-[10px] text-accent-dark border border-accent/40 bg-accent/10 px-1.5 py-0.5 rounded uppercase">
            PROTOTYPE EVENT
          </span>
        </div>
        <h4 className="font-headline-sm text-headline-sm text-on-background mb-2">
          {event.title}
        </h4>
        <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
          {event.description}
        </p>
      </div>
      <div className="md:text-right flex-shrink-0">
        <button
          type="button"
          onClick={() => onDetailsClick && onDetailsClick(event.title)}
          className="inline-flex items-center justify-center font-nav-link text-nav-link px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors cursor-pointer"
        >
          Details
        </button>
      </div>
    </div>
  );
}
