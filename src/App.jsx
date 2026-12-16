import { useEffect, useState } from "react";
import "./App.css";

// Edit all names, dates, venue, events, and photos here:
const WEDDING_CONFIG = {
    eyebrow: "Together With Their Families",
    partnerOne: "Gaurav",
    partnerTwo: "Janhvi",
    separator: "&",
    weddingDateDisplay: "February 14, 2027",
    countdownTargetISO: "2027-02-14T17:00:00+05:30",
    cityDisplay: "Chhatrapati Sambhajinagar, Maharashtra",
    eventsIntro: "Join us across each celebration as we begin our new chapter.",
    venue: {
        name: "Grand Heritage Lawns & Banquet",
        address: "Beed Bypass Road, Chhatrapati Sambhajinagar, Maharashtra",
        mapsUrl: "https://maps.google.com/?q=Chhatrapati+Sambhajinagar+Maharashtra",
    },
    events: [
        {
            tag: "Day 1 • Morning",
            title: "Haldi & Mehndi",
            time: "10:00 AM onwards",
            description: "Bright florals, music, and festive laughter at the courtyard.",
        },
        {
            tag: "Day 1 • Evening",
            title: "Sangeet Night",
            time: "7:30 PM onwards",
            description: "Family performances, dinner, and dancing under the lights.",
        },
        {
            tag: "Day 2 • Evening",
            title: "Wedding Ceremony & Reception",
            time: "5:00 PM onwards",
            description: "Vows, blessings, and celebratory dinner with loved ones.",
        },
    ],
    photos: [
        {
            src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
            alt: "Couple holding hands outdoors",
            caption: "Where it all began",
        },
        {
            src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80",
            alt: "Golden hour portrait",
            caption: "Golden hour favorites",
        },
        {
            src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
            alt: "Floral wedding celebration details",
            caption: "Counting down to the big day",
        },
    ],
    footerText: "Made with love • Edit WEDDING_CONFIG in src/App.jsx to customize",
};

function getTimeLeft(targetISO) {
    const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
    return {
        days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0"),
        hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
        mins: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0"),
        secs: String(Math.floor((diff / 1000) % 60)).padStart(2, "0"),
    };
}

export default function App() {
    const [timeLeft, setTimeLeft] = useState(() =>
        getTimeLeft(WEDDING_CONFIG.countdownTargetISO)
    );

    useEffect(() => {
        document.title = `${WEDDING_CONFIG.partnerOne} ${WEDDING_CONFIG.separator} ${WEDDING_CONFIG.partnerTwo} — Wedding`;
        const timer = setInterval(() => {
            setTimeLeft(getTimeLeft(WEDDING_CONFIG.countdownTargetISO));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <header className="hero">
                <div className="container">
                    <div className="eyebrow">{WEDDING_CONFIG.eyebrow}</div>
                    <h1>
                        {WEDDING_CONFIG.partnerOne} {WEDDING_CONFIG.separator}{" "}
                        {WEDDING_CONFIG.partnerTwo}
                    </h1>
                    <div className="hero-meta">
                        {WEDDING_CONFIG.weddingDateDisplay} • {WEDDING_CONFIG.cityDisplay}
                    </div>
                    <div className="countdown" aria-live="polite">
                        <div className="cd-unit">
                            <span>{timeLeft.days}</span>
                            <small>Days</small>
                        </div>
                        <div className="cd-unit">
                            <span>{timeLeft.hours}</span>
                            <small>Hours</small>
                        </div>
                        <div className="cd-unit">
                            <span>{timeLeft.mins}</span>
                            <small>Minutes</small>
                        </div>
                        <div className="cd-unit">
                            <span>{timeLeft.secs}</span>
                            <small>Seconds</small>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container">
                <section id="events-section">
                    <h2>Wedding Events</h2>
                    <p className="section-sub">{WEDDING_CONFIG.eventsIntro}</p>
                    <div className="events-grid">
                        {WEDDING_CONFIG.events.map((ev) => (
                            <article className="event-card" key={ev.title}>
                                <span className="event-tag">{ev.tag}</span>
                                <h3>{ev.title}</h3>
                                <div className="event-time">{ev.time}</div>
                                <p>{ev.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="venue-section">
                    <h2>Venue &amp; Directions</h2>
                    <p className="section-sub">
                        We cannot wait to celebrate together in person.
                    </p>
                    <div className="venue-card">
                        <h3>{WEDDING_CONFIG.venue.name}</h3>
                        <p>{WEDDING_CONFIG.venue.address}</p>
                        <a
                            className="btn"
                            href={WEDDING_CONFIG.venue.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Open in Google Maps
                        </a>
                    </div>
                </section>

                <section id="gallery-section">
                    <h2>Moments Together</h2>
                    <p className="section-sub">
                        A few favorite snapshots leading up to the big day.
                    </p>
                    <div className="gallery-grid">
                        {WEDDING_CONFIG.photos.map((photo) => (
                            <figure className="photo-card" key={photo.caption}>
                                <img src={photo.src} alt={photo.alt} loading="lazy" />
                                <figcaption>{photo.caption}</figcaption>
                            </figure>
                        ))}
                    </div>
                </section>
            </main>

            <footer>{WEDDING_CONFIG.footerText}</footer>
        </>
    );
}