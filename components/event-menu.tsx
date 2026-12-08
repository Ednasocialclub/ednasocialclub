'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

type EventMenuProps = {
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

export function EventMenu({ label, courses, note }: EventMenuProps) {
  if (courses.length === 0) return null;

  return (
    <Accordion className="event-menu">
      <AccordionItem className="event-menu__item" value="menu">
        <AccordionTrigger className="event-menu__trigger">
          {label}
          <span className="event-menu__indicator" aria-hidden="true" />
        </AccordionTrigger>
        <AccordionContent className="event-menu__content">
          <div className="event-menu__courses">
            {courses.map((course) => (
              <section className="event-menu__course" key={course.title}>
                <h4>{course.title}</h4>
                {course.dishes.map((dish, index) => (
                  <div className="event-menu__dish" key={dish.title}>
                    {index > 0 && course.alternateLabel ? (
                      <p className="event-menu__alternative">
                        {course.alternateLabel}
                      </p>
                    ) : null}
                    <p className="event-menu__title">{dish.title}</p>
                    {dish.description ? <p>{dish.description}</p> : null}
                    <p className="event-menu__dietary">{dish.dietary}</p>
                  </div>
                ))}
              </section>
            ))}
          </div>
          {note ? <p className="event-menu__note">{note}</p> : null}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
