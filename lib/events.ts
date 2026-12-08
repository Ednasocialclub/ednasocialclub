import type { Locale } from '@/lib/i18n';

export type EventCtaType = 'priority-list' | 'tickets';
export type EventCtaState = 'awaiting-url' | 'active';

export type EdnaEvent = {
  id: string;
  title: string;
  date: {
    iso: string;
    label: string;
  };
  detailDateLabel?: string;
  occasionLabel?: string;
  description: string;
  summary: string;
  detail?: string;
  programme?: {
    label: string;
    entries: Array<{
      time: string;
      description: string;
    }>;
    note: string;
  };
  menu?: {
    label: string;
    courses: Array<{
      title: string;
      dishes: Array<{
        title: string;
        description?: string;
        dietary: string;
      }>;
      alternateLabel?: string;
    }>;
    note?: string;
  };
  dressCode?: {
    label: string;
    title: string;
    description: string;
  };
  memberBenefit?: {
    label: string;
    description: string;
  };
  status?: string;
  detailUrl: string | null;
  cta: {
    label: string;
    url: string | null;
    type: EventCtaType;
    state: EventCtaState;
  } | null;
};

type EventKey = 'winterBall';

// Event CTA destinations live here so ticket links stay consistent across the site.
export const eventTicketUrls: Record<EventKey, string | null> = {
  winterBall: 'https://buy.stripe.com/bJe4gzels62G99faBZ0Ba08',
};

function ticketCta(label: string, url: string | null): EdnaEvent['cta'] {
  return {
    label,
    url,
    type: 'tickets',
    state: url ? 'active' : 'awaiting-url',
  };
}

export const eventsPageContent: Record<
  Locale,
  {
    title: string;
    exploreLabel: string;
    detailsLabel: string;
    instagramNote: { before: string; after: string };
    events: EdnaEvent[];
  }
> = {
  en: {
    title: 'Upcoming Events',
    exploreLabel: 'Explore upcoming events',
    detailsLabel: 'View full event details',
    instagramNote: {
      before: 'Further event details and updates will be shared via ',
      after: '.',
    },
    events: [
      {
        id: 'edna-winter-ball-2026',
        title: 'Edna Winter Ball',
        date: { iso: '2026-12-31', label: '31 December 2026' },
        detailDateLabel: '31 December 2026',
        occasionLabel: 'New Year’s Eve',
        description: 'Svenska Klubben, Helsinki',
        summary: 'Dinner, live music and dancing to welcome the New Year.',
        detail:
          'Welcome the New Year with a three-course dinner, live jazz and ballroom dancing in the historic setting of Svenska Klubben.',
        programme: {
          label: 'Programme',
          entries: [
            {
              time: '18:30',
              description: 'Members’ welcome drinks',
            },
            {
              time: '19:00',
              description: 'Welcome toast for all guests',
            },
            {
              time: '19:30',
              description: 'Three-course dinner & live jazz',
            },
            {
              time: '22:45',
              description: 'Live music & ballroom dancing',
            },
            {
              time: '00:00',
              description:
                'Midnight countdown & views of Helsinki’s fireworks',
            },
            {
              time: '00:15–02:00',
              description: 'Dancing continues',
            },
          ],
          note: 'A professional ballroom dance instructor will be present. No previous dance experience required.',
        },
        menu: {
          label: 'Menu',
          courses: [
            {
              title: 'Starter',
              dishes: [
                {
                  title:
                    'Toast Skagen with shrimp, butter-toasted bread, dill and whitefish roe',
                  dietary: 'Lactose-free / Gluten-free',
                },
              ],
            },
            {
              title: 'Main Course',
              dishes: [
                {
                  title:
                    'Pan-fried pike-perch with roasted Jerusalem artichoke, brown butter sauce, fermented cabbage and dill',
                  dietary: 'Lactose-free / Gluten-free',
                },
                {
                  title:
                    'Slow-braised celeriac with beluga lentils, celeriac purée, lingonberry sauce and roasted onion',
                  dietary: 'Vegan',
                },
              ],
              alternateLabel: 'or',
            },
            {
              title: 'Dessert',
              dishes: [
                {
                  title: 'Gâteau à l’Orange',
                  description:
                    'Orange and almond cake with saffron, mascarpone crème Chantilly and Cointreau syrup infused with lemon and thyme',
                  dietary: 'Lactose-free / Gluten-free',
                },
              ],
            },
          ],
        },
        dressCode: {
          label: 'Dress Code',
          title: 'Black Tie',
          description:
            'Tuxedo for men and floor-length evening gown for women.',
        },
        memberBenefit: {
          label: 'Member Benefits',
          description:
            'Early access and a private Members’ Room with refreshments throughout the evening.',
        },
        detailUrl: null,
        cta: ticketCta('Buy Tickets', eventTicketUrls.winterBall),
      },
    ],
  },
  fi: {
    title: 'Tulevat tapahtumat',
    exploreLabel: 'Tutustu tapahtumiin',
    detailsLabel: 'Katso tapahtuman tiedot',
    instagramNote: {
      before: 'Lisätiedot ja tapahtumapäivitykset jaetaan Instagramissa ',
      after: '.',
    },
    events: [
      {
        id: 'edna-winter-ball-2026',
        title: 'Edna Winter Ball',
        date: { iso: '2026-12-31', label: '31.12.2026' },
        detailDateLabel: '31.12.2026',
        occasionLabel: 'Uudenvuodenaatto',
        description: 'Svenska Klubben, Helsinki',
        summary:
          'Kolmen ruokalajin illallinen, livemusiikkia ja uudenvuodenaaton tanssiaiset.',
        detail:
          'Ota uusi vuosi vastaan kolmen ruokalajin illallisen, elävän jazzmusiikin ja juhlatanssien merkeissä historiallisen Svenska Klubbenin tiloissa.',
        programme: {
          label: 'Illan ohjelma',
          entries: [
            {
              time: '18.30',
              description: 'Jäsenten alkumalja',
            },
            {
              time: '19.00',
              description: 'Alkumalja kaikille vieraille',
            },
            {
              time: '19.30',
              description:
                'Kolmen ruokalajin illallinen ja elävää jazzmusiikkia',
            },
            {
              time: '22.45',
              description: 'Livemusiikkia ja juhlatansseja',
            },
            {
              time: '00.00',
              description:
                'Vuodenvaihteen juhlistaminen ja näkymät Helsingin ilotulituksiin',
            },
            {
              time: '00.15–02.00',
              description: 'Tanssi jatkuu',
            },
          ],
          note: 'Paikalla on ammattitaitoinen tanssiopettaja. Aiempaa tanssikokemusta ei tarvita.',
        },
        menu: {
          label: 'Menu',
          courses: [
            {
              title: 'Alkuruoka',
              dishes: [
                {
                  title:
                    'Toast Skagen katkaravuilla, voissa paahdettua leipää, tilliä ja siianmätiä',
                  dietary: '(L/G)',
                },
              ],
            },
            {
              title: 'Pääruoka',
              dishes: [
                {
                  title:
                    'Paistettua kuhaa, paahdettua maa-artisokkaa, ruskeavoikastiketta, fermentoitua kaalia ja tilliä',
                  dietary: '(L/G)',
                },
                {
                  title:
                    'Pitkään haudutettua selleriä, belugalinssejä, selleripyreetä, puolukkakastiketta ja paahdettua sipulia',
                  dietary: '(V)',
                },
              ],
              alternateLabel: 'tai',
            },
            {
              title: 'Jälkiruoka',
              dishes: [
                {
                  title: 'Gâteau à l’orange',
                  description:
                    'Appelsiini-mantelikakkua sahramilla, mascarpone-crème Chantillyä sekä sitruunalla ja timjamilla maustettua Cointreau-siirappia',
                  dietary: '(L/G)',
                },
              ],
            },
          ],
          note: 'L = laktoositon, G = gluteeniton, V = vegaaninen.',
        },
        dressCode: {
          label: 'Pukukoodi',
          title: 'Black Tie',
          description: 'Smokki miehille ja täyspitkä iltapuku naisille.',
        },
        memberBenefit: {
          label: 'Jäsenedut',
          description:
            'Sisäänpääsy ennen muita vieraita sekä yksityinen jäsenhuone, jossa on tarjoiluja koko illan ajan.',
        },
        detailUrl: null,
        cta: ticketCta('Osta liput', eventTicketUrls.winterBall),
      },
    ],
  },
};
