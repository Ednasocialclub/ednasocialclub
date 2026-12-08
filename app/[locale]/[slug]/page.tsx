import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { AboutPillars, type AboutPillar } from '@/components/about-pillars';
import { CollaborationGallery } from '@/components/collaboration-gallery';
import { EventDetail } from '@/components/event-detail';
import { SiteShell } from '@/components/site-shell';
import { eventsPageContent } from '@/lib/events';
import {
  contentRouteForSlug,
  isLocale,
  localizedPath,
  metadataCopy,
  siteCopy,
  type ContentRoute,
  type Locale,
} from '@/lib/i18n';
import { membershipApplicationUrl, siteUrl } from '@/lib/site';

const instagramUrl = 'https://www.instagram.com/ednasocialclub/';
const tiktokUrl = 'https://www.tiktok.com/@ednasocialclub';
const emailUrl = 'mailto:contact@ednasocialclub.com';
const hufvudstadsbladetUrl =
  'https://www.hbl.fi/helsingfors/exklusiva-jazzkvallar-blev-succe-bland-unga/';
const newsletterUrl =
  'https://ednasocialclub.myflodesk.com/privateclub?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAUGeatwZG9mAmZkaWQWUNvuZ1oMw8pmdJ5k9yoC_pSKys1SNGV4dG4DYWVtAjExAHNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp3xTa0UeGLCby7uq3-F596v7h24fwR9AFK1M-z9THlDqEF4pzs_ptDNBiZvA_aem_k34N41oDHSdME7q8_J5k1A';

function PageHero({
  title,
  lead,
  supportingLine,
  className,
}: {
  title: string;
  lead: string;
  supportingLine?: string;
  className?: string;
}) {
  return (
    <section className={className ? `page-hero ${className}` : 'page-hero'}>
      <div className="page-hero__inner reveal">
        <h1>{title}</h1>
        {supportingLine && (
          <p className="brand-note page-hero__brand-note">{supportingLine}</p>
        )}
        <p className="page-lead">{lead}</p>
      </div>
    </section>
  );
}

function PageCta({
  title,
  body,
  label,
  href,
}: {
  title: string;
  body: string;
  label: string;
  href: string;
}) {
  return (
    <section className="page-cta page-cta--neutral">
      <div className="page-cta__inner">
        <h2>{title}</h2>
        <p>{body}</p>
        <a className="button button--wine" href={href}>
          {label}
        </a>
      </div>
    </section>
  );
}

function AboutPage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale].pages.about;
  const pillars: AboutPillar[] = [
    {
      ...copy.pillars[1],
      image: {
        src: '/edna-live-jazz-helsinki.jpg',
        alt:
          locale === 'fi'
            ? 'Pianisti ja kontrabasisti esiintymässä Edna Social Clubin jazzillassa Helsingissä'
            : 'Live jazz musicians performing on piano and double bass at Edna Social Club in Helsinki',
        position: 'center center',
      },
    },
    {
      ...copy.pillars[2],
      image: {
        src: '/edna-warm-dining-room-atmosphere-helsinki.jpg',
        alt:
          locale === 'fi'
            ? 'Vieraat lämpimästi valaistussa ruokasalissa Edna Social Clubin illassa Helsingissä'
            : 'Guests seated in a warmly lit dining room during an Edna Social Club evening in Helsinki',
        position: 'center center',
      },
    },
    {
      ...copy.pillars[0],
      image: {
        src: '/edna-community-dinner-helsinki.jpg',
        alt:
          locale === 'fi'
            ? 'Vieraat illallisella ja keskustelemassa Edna Social Clubin tapahtumassa Helsingissä'
            : 'Guests sharing dinner and conversation at an Edna Social Club event in Helsinki',
        position: 'center center',
      },
    },
  ];

  return (
    <>
      <PageHero
        title={siteCopy[locale].pages.home.aboutTitle}
        lead={copy.lead}
        supportingLine={copy.phrase}
        className="about-page-hero"
      />

      <section className="page-section about-pillars-section">
        <AboutPillars pillars={pillars} />
      </section>

      <section className="page-section page-section--tint about-editorial">
        <div className="page-section__inner about-editorial__inner">
          {copy.editorialSections.map((section) => (
            <section className="about-editorial__item" key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

function MembersPage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale].pages.members;

  return (
    <section className="page-section page-section--tint membership-editorial-page">
      <div className="page-section__inner membership-editorial-page__inner">
        <div className="membership-editorial-page__intro-grid">
          <header className="membership-editorial-page__intro">
            <h1>{copy.title}</h1>
            <p className="page-lead">{copy.lead}</p>
            <p className="membership-intro-secondary">
              {copy.introSecondary}
            </p>
          </header>

          <div className="membership-editorial-page__media">
            <Image
              className="membership-social-image"
              src="/edna-members-club-dinner-helsinki.jpg"
              alt={
                locale === 'fi'
                  ? 'Vieraat illallisella yhdessä Edna Social Clubin illassa Helsingissä'
                  : 'Guests dining together at an Edna Social Club evening in Helsinki'
              }
              width="1440"
              height="960"
              sizes="(max-width: 48rem) calc(100vw - 2.5rem), 43vw"
            />
          </div>
        </div>

        <div className="membership-editorial-page__questions">
          {copy.questions.map((question) => (
            <section className="membership-question" key={question.title}>
              <h2>{question.title}</h2>
              <p>{question.body}</p>
            </section>
          ))}
        </div>

        <section className="membership-editorial-page__cta">
          <h2>{copy.applicationTitle}</h2>
          <p className="membership-editorial-page__cta-line">
            {copy.applicationTagline}
          </p>
          <a
            className="button button--ivory"
            href={membershipApplicationUrl}
            target="_blank"
            rel="noreferrer"
          >
            {copy.apply}
          </a>
        </section>
      </div>
    </section>
  );
}

function EventsPage({ locale }: { locale: Locale }) {
  const copy = eventsPageContent[locale];
  const event = copy.events[0];

  return (
    <section className="events-page">
      <div className="events-page__inner">
        <header className="events-page__header reveal">
          <h1>{copy.title}</h1>
        </header>
        <EventDetail
          event={event}
          locale={locale}
          media={
            <Image
              className="events-page__image"
              src="/edna-winter-ball-fireplace-guests-helsinki.jpg"
              alt={
                locale === 'fi'
                  ? 'Viisi juhlapukuista vierasta kohottamassa laseja punaisten nojatuolien ympärillä koristeellisen tumman puutakan edessä'
                  : 'Five elegantly dressed guests raising glasses around red armchairs in front of an ornate dark wood fireplace'
              }
              width="2000"
              height="3000"
              sizes="(max-width: 48rem) calc(100vw - 2.5rem), 46vw"
            />
          }
        />
        <p className="events-page__instagram">
          {copy.instagramNote.before}
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
            @ednasocialclub
          </a>
          {copy.instagramNote.after}
        </p>
      </div>
    </section>
  );
}

function PrivateEventsPage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale].pages.privateEvents;

  return (
    <>
      <PageHero title={copy.title} lead={copy.lead} />

      <section className="page-section page-section--tint">
        <div className="page-section__inner page-section__inner--narrow body-copy">
          <p>{copy.intro}</p>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section__inner commercial-columns">
          <div>
            <h2>{copy.typesTitle}</h2>
            <ul className="plain-list">
              {copy.types.map((type) => (
                <li key={type}>{type}</li>
              ))}
            </ul>
          </div>
          <div className="body-copy">
            <h2>{copy.approachTitle}</h2>
            <p>{copy.approachBody}</p>
          </div>
        </div>
      </section>

      <PageCta
        title={copy.contactTitle}
        body={copy.contactBody}
        label={copy.contactCta}
        href={emailUrl}
      />
    </>
  );
}

function PartnershipsPage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale].pages.partnerships;

  return (
    <>
      <section className="partnerships-page-intro">
        <div className="partnerships-page-intro__inner reveal">
          <h1>{copy.title}</h1>
          <p>{copy.lead}</p>
          <div className="partnerships-page-intro__audience">
            <h2>{copy.audienceTitle}</h2>
            <p>{copy.audience}</p>
          </div>
        </div>
      </section>

      <section className="partnerships-page-lower">
        <div className="partnerships-page-gallery">
          <div className="partnerships-page-gallery__inner">
            <CollaborationGallery
              label={copy.collaborationsLabel}
              locale={locale}
              showLabel={false}
              variant="expanded"
            />
          </div>
        </div>

        <div className="partnerships-page-commercial">
          <div className="partnerships-page-commercial__inner">
            <div className="body-copy">
              <h2>{copy.partnersTitle}</h2>
              <p>{copy.partnersBody}</p>
            </div>
            <div>
              <h2>{copy.opportunitiesTitle}</h2>
              <ul className="partnerships-page-commercial__list">
                {copy.opportunities.map((opportunity) => (
                  <li key={opportunity}>{opportunity}</li>
                ))}
              </ul>
            </div>
            <div className="partnerships-page-commercial__cta">
              <a
                className="button button--wine"
                href={localizedPath(locale, 'contact')}
              >
                {copy.contactCta}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage({
  locale,
  preselectGiftCard = false,
}: {
  locale: Locale;
  preselectGiftCard?: boolean;
}) {
  const copy = siteCopy[locale].pages.contact;

  return (
    <section className="contact-page contact-page--editorial page-section">
      <div className="page-section__inner">
        <header className="contact-page__intro reveal">
          <h1 className="contact-title">{copy.title}</h1>
          <p className="page-lead">{copy.lead}</p>
        </header>

        <form
          className="contact-form"
          action={emailUrl}
          method="post"
          encType="text/plain"
        >
          <div className="contact-field">
            <label htmlFor="contact-name">{copy.form.name}</label>
            <input id="contact-name" name="Name" type="text" required />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">{copy.form.email}</label>
            <input id="contact-email" name="Email" type="email" required />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-enquiry-type">
              {copy.form.enquiryType}
            </label>
            <span className="contact-select">
              <select
                id="contact-enquiry-type"
                name="Enquiry type"
                defaultValue={
                  preselectGiftCard ? copy.form.giftCardEnquiry : ''
                }
                required
              >
                <option value="" disabled>
                  {copy.form.enquiryPlaceholder}
                </option>
                {copy.form.enquiryOptions.map((option) => (
                  <option value={option} key={option}>
                    {option}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden="true"
                viewBox="0 0 12 7"
                focusable="false"
              >
                <path d="m1 1 5 5 5-5" />
              </svg>
            </span>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message">{copy.form.message}</label>
            <textarea
              id="contact-message"
              name="Message"
              rows={3}
              required
            />
          </div>

          <button className="button button--wine" type="submit">
            {copy.form.submit}
          </button>
          <a
            className="form-privacy-link"
            href={localizedPath(locale, 'privacy')}
          >
            {siteCopy[locale].privacyLink}
          </a>
        </form>

        <div
          className="contact-page__details"
          aria-label={siteCopy[locale].contactDetailsLabel}
        >
          <a href={emailUrl}>contact@ednasocialclub.com</a>
          <a href={instagramUrl} target="_blank" rel="noreferrer">
            Instagram @ednasocialclub
          </a>
          <a href={tiktokUrl} target="_blank" rel="noreferrer">
            TikTok @ednasocialclub
          </a>
        </div>

        <section
          className="contact-page__press"
          aria-labelledby="contact-press-heading"
        >
          <h2 className="page-eyebrow" id="contact-press-heading">
            {siteCopy[locale].pressLabel}
          </h2>
          <p>HUFVUDSTADSBLADET</p>
          <a
            href={hufvudstadsbladetUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            “Exklusiva jazzkvällar blev succé bland unga”
          </a>
        </section>

        <section
          className="contact-page__newsletter"
          aria-labelledby="contact-newsletter-heading"
        >
          <h2 className="page-eyebrow" id="contact-newsletter-heading">
            {siteCopy[locale].newsletterLabel}
          </h2>
          <a
            href={newsletterUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {siteCopy[locale].newsletterCta}
          </a>
        </section>
      </div>
    </section>
  );
}

function PrivacyPage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale].pages.privacy;
  const dataProtectionAuthorityUrl =
    locale === 'fi'
      ? 'https://tietosuoja.fi/etusivu'
      : 'https://tietosuoja.fi/en/home';

  return (
    <article className="privacy-page page-section">
      <div className="privacy-page__inner">
        <header className="privacy-page__header reveal">
          <h1>{copy.title}</h1>
          <p className="page-lead">{copy.lead}</p>
          <p className="privacy-page__updated">{copy.updated}</p>
        </header>

        <div className="privacy-page__content">
          <section>
            <h2>{copy.handlingTitle}</h2>
            <ul>
              {copy.dataItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{copy.automated}</p>
          </section>

          <section>
            <h2>{copy.whyTitle}</h2>
            <ul>
              {copy.whyItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>{copy.providersTitle}</h2>
            <p>{copy.providersBody}</p>
            <p>{copy.transfersBody}</p>
            <p className="privacy-page__provider-links">
              <a
                href="https://help.typeform.com/hc/en-us/articles/360029617191-What-other-companies-do-we-share-data-with"
                target="_blank"
                rel="noopener noreferrer"
              >
                Typeform
              </a>
              {' / '}
              <a
                href="https://flodesk.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Flodesk
              </a>
            </p>
          </section>

          <section>
            <h2>{copy.retentionTitle}</h2>
            <p>{copy.retentionBody}</p>
          </section>

          <section>
            <h2>{copy.rightsTitle}</h2>
            <p>{copy.rightsBody}</p>
            <p>
              {copy.complaint}{' '}
              <a
                href={dataProtectionAuthorityUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.complaintLink}
              </a>
            </p>
          </section>

          <section>
            <h2>{copy.cookiesTitle}</h2>
            <p>{copy.cookiesBody}</p>
          </section>

          <section className="privacy-page__legal">
            <h2>{copy.legalTitle}</h2>
            <p>{copy.legalOperator}</p>
            <p>{copy.businessId}: 3476352-4</p>
            <p>{copy.vatId}: FI34763524</p>
            <address>
              Yrjönkatu 34 B 31<br />
              00100 Helsinki<br />
              {locale === 'fi' ? 'Suomi' : 'Finland'}
            </address>
            <p>
              <a href="mailto:contact@ednasocialclub.com">
                contact@ednasocialclub.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

function renderPage(
  route: ContentRoute,
  locale: Locale,
  preselectGiftCard = false,
): ReactNode {
  switch (route) {
    case 'about':
      return <AboutPage locale={locale} />;
    case 'members':
      return <MembersPage locale={locale} />;
    case 'events':
      return <EventsPage locale={locale} />;
    case 'privateEvents':
      return <PrivateEventsPage locale={locale} />;
    case 'partnerships':
      return <PartnershipsPage locale={locale} />;
    case 'contact':
      return (
        <ContactPage
          locale={locale}
          preselectGiftCard={preselectGiftCard}
        />
      );
    case 'privacy':
      return <PrivacyPage locale={locale} />;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: candidate, slug } = await params;
  if (!isLocale(candidate)) return {};

  const locale: Locale = candidate;
  const route = contentRouteForSlug(locale, slug);
  if (!route) return { robots: { index: false, follow: false } };

  const metadata = metadataCopy[locale][route];

  return {
    metadataBase: new URL(siteUrl),
    title: metadata.title,
    description: metadata.description,
    alternates: {
      canonical: localizedPath(locale, route),
      languages: {
        en: localizedPath('en', route),
        fi: localizedPath('fi', route),
        'x-default': localizedPath('en', route),
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'fi' ? 'fi_FI' : 'en_GB',
      alternateLocale: locale === 'fi' ? ['en_GB'] : ['fi_FI'],
      title: metadata.title,
      description: metadata.description,
      url: localizedPath(locale, route),
      siteName: 'Edna Social Club',
    },
  };
}

export default async function ContentPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ locale: candidate, slug }, query] = await Promise.all([
    params,
    searchParams,
  ]);
  if (!isLocale(candidate)) notFound();

  const locale: Locale = candidate;
  const route = contentRouteForSlug(locale, slug);
  if (!route) notFound();

  return (
    <SiteShell locale={locale}>
      <main id="top">
        {renderPage(route, locale, query.enquiry === 'gift-card')}
      </main>
    </SiteShell>
  );
}
