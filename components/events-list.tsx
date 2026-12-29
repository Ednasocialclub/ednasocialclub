import type { EdnaEvent } from '@/lib/events';
function EventTitle({ event }: { event: EdnaEvent }) {
  if (!event.detailUrl) return <h2>{event.title}</h2>;

  return (
    <h2>
      <a href={event.detailUrl}>{event.title}</a>
    </h2>
  );
}

export function EventAction({ event }: { event: EdnaEvent }) {
  if (event.status) {
    return (
      <span className="button button--ivory event-entry__ticket-button event-entry__status">
        {event.status}
      </span>
    );
  }

  if (!event.cta) return null;

  const className =
    event.cta.type === 'tickets'
      ? 'button button--ivory event-entry__ticket-button'
      : 'event-entry__cta';

  if (event.cta.state === 'active' && event.cta.url) {
    return (
      <a
        className={className}
        href={event.cta.url}
        target="_blank"
        rel="noopener noreferrer"
        data-cta-type={event.cta.type}
      >
        {event.cta.label}
        <span className="event-entry__arrow" aria-hidden="true">
          →
        </span>
      </a>
    );
  }

  return (
    <span
      className="event-entry__cta event-entry__cta--disabled"
      aria-disabled="true"
      data-cta-type={event.cta.type}
    >
      {event.cta.label}
      <span className="event-entry__arrow" aria-hidden="true">
        →
      </span>
    </span>
  );
}

export function EventsList({
  events,
  compact = false,
  secondaryAction,
}: {
  events: EdnaEvent[];
  compact?: boolean;
  secondaryAction?: { label: string; href: string };
}) {
  return (
    <div
      className={compact ? 'events-list events-list--compact' : 'events-list'}
    >
      {events.map((event) => (
        <article className="event-entry" key={event.id}>
          <time dateTime={event.date.iso}>{event.date.label}</time>
          <EventTitle event={event} />
          <p>{event.description}</p>
          <p className="event-entry__summary">{event.summary}</p>
          <EventAction event={event} />
          {secondaryAction ? (
            <a
              className="text-link text-link--light event-entry__details-link"
              href={secondaryAction.href}
            >
              {secondaryAction.label}
              <span
                className="link-arrow link-arrow--right"
                aria-hidden="true"
              />
            </a>
          ) : null}
        </article>
      ))}
    </div>
  );
}
