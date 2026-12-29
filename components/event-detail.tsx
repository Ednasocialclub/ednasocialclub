import type { ReactNode } from 'react';
import { BookingInformationModal } from '@/components/booking-information-modal';
import { EventMenu } from '@/components/event-menu';
import { EventAction } from '@/components/events-list';
import type { EdnaEvent } from '@/lib/events';
import { localizedPath, type Locale } from '@/lib/i18n';

const membershipLinkLabel: Record<Locale, string> = {
  en: 'Discover Membership',
  fi: 'Tutustu jäsenyyteen',
};

export function EventDetail({
  event,
  locale,
  media,
}: {
  event: EdnaEvent;
  locale: Locale;
  media: ReactNode;
}) {
  return (
    <article className="event-detail">
      {event.occasionLabel ? (
        <p className="event-detail__occasion">{event.occasionLabel}</p>
      ) : null}

      <h2 className="event-detail__title">{event.title}</h2>

      <p className="event-detail__meta">
        <time dateTime={event.date.iso}>
          {event.detailDateLabel ?? event.date.label}
        </time>
        <span aria-hidden="true">·</span>
        <span>{event.description}</span>
      </p>

      <div className="event-detail__media">{media}</div>

      {event.detail ? (
        <p className="event-detail__description">{event.detail}</p>
      ) : null}

      <div className="event-detail__actions">
        <EventAction event={event} />
        {event.cta?.state === 'active' && <BookingInformationModal locale={locale} />}
      </div>

      {event.programme ? (
        <section className="event-detail__programme">
          <h3>{event.programme.label}</h3>
          <div className="event-detail__programme-list">
            {event.programme.entries.map((entry) => (
              <div className="event-detail__programme-row" key={entry.time}>
                <time>{entry.time}</time>
                <p>{entry.description}</p>
              </div>
            ))}
          </div>
          <p className="event-detail__programme-note">
            {event.programme.note}
          </p>
        </section>
      ) : null}

      <div className="event-detail__support">
        {event.dressCode ? (
          <section className="event-detail__support-block event-detail__support-block--dress">
            <h3>{event.dressCode.label}</h3>
            <p className="event-detail__support-title">
              {event.dressCode.title}
            </p>
            <p>{event.dressCode.description}</p>
          </section>
        ) : null}

        {event.memberBenefit ? (
          <section className="event-detail__support-block event-detail__support-block--members">
            <h3>{event.memberBenefit.label}</h3>
            <p>{event.memberBenefit.description}</p>
            <a
              className="event-detail__membership-link"
              href={localizedPath(locale, 'members')}
            >
              {membershipLinkLabel[locale]} <span aria-hidden="true">→</span>
            </a>
          </section>
        ) : null}

        {event.menu ? (
          <EventMenu
            label={event.menu.label}
            courses={event.menu.courses}
            note={event.menu.note}
          />
        ) : null}
      </div>
    </article>
  );
}
