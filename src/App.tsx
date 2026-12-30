import { useEffect, useState } from "react";

type EventId =
  | "phoolon-ki-mehfil"
  | "glitz-gala"
  | "circles-of-promises"
  | "happily-ever-after";

type WeddingEvent = {
  id: EventId;
  title: string;
  image: string;
  alt: string;
  frameClass: string;
};

const events: WeddingEvent[] = [
  {
    id: "phoolon-ki-mehfil",
    title: "Phoolon Ki Mehfil",
    image: "/designs/phoolon-ki-mehfil.png",
    alt: "Full Phoolon Ki Mehfil invitation",
    frameClass: "frame-phoolon",
  },
  {
    id: "glitz-gala",
    title: "Glitz Gala",
    image: "/designs/glitz-gala.png",
    alt: "Full Glitz Gala invitation",
    frameClass: "frame-glitz",
  },
  {
    id: "circles-of-promises",
    title: "Circles of Promises",
    image: "/designs/circles-of-promises.png",
    alt: "Full Circles of Promises invitation",
    frameClass: "frame-circles",
  },
  {
    id: "happily-ever-after",
    title: "Happily Ever After",
    image: "/designs/happily-ever-after.png",
    alt: "Full Happily Ever After invitation",
    frameClass: "frame-happily",
  },
];

/*
 * Add the real links before publishing.
 * MAP_URL: Google Maps share/directions link for the wedding venue.
 * WHATSAPP_NUMBER: country code + phone number, digits only (no + or spaces).
 */
const MAP_URL = "";
const WHATSAPP_NUMBER = "";

export default function App() {
  const [activeEvent, setActiveEvent] = useState<WeddingEvent | null>(null);

  useEffect(() => {
    if (!activeEvent) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveEvent(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeEvent]);

  const whatsappLink = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "We would love to RSVP for Sankalp and Nancy’s wedding!",
      )}`
    : "";

  return (
    <main className="page">
      <div className="invitation-wrap">
        <section className="invitation" aria-label="Sankalp and Nancy wedding invitation">
          <img
            className="main-art"
            src="/designs/main-invitation.png"
            alt="Original Sankalp and Nancy wedding invitation artwork"
            draggable="false"
          />

          {/* The four invitation designs are now visible in the four frames.
              Each card opens its complete original event invitation on tap. */}
          <div className="event-previews" aria-label="Wedding event invitations">
            {events.map((event) => (
              <button
                className={`event-preview ${event.frameClass}`}
                key={event.id}
                type="button"
                onClick={() => setActiveEvent(event)}
                aria-label={`Open ${event.title} invitation`}
              >
                <img src={event.image} alt="" draggable="false" />
              </button>
            ))}
          </div>

          {MAP_URL && (
            <a
              className="map-hotspot"
              href={MAP_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Open wedding venue in Google Maps"
            />
          )}

          {whatsappLink && (
            <a
              className="rsvp-hotspot"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              aria-label="RSVP on WhatsApp"
            />
          )}
        </section>
      </div>

      {activeEvent && (
        <div
          className="event-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveEvent(null);
          }}
        >
          <section
            className="event-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeEvent.title} invitation`}
          >
            <button
              className="close-button"
              type="button"
              onClick={() => setActiveEvent(null)}
              aria-label="Close event invitation"
            >
              ×
            </button>
            <img src={activeEvent.image} alt={activeEvent.alt} />
            <p>Tap outside the invitation or press Esc to go back.</p>
          </section>
        </div>
      )}
    </main>
  );
}