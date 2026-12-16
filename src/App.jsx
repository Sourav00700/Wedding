import { useEffect, useState } from "react";
import "./App.css";

// ============================================================================
// EDIT EVERYTHING HERE: Names, dates, countdown, photos, venue, events, RSVP
// ============================================================================
const WEDDING_CONFIG = {
    monogram: "G & J",
    blessing: "|| Shri Ganeshaya Namah ||",
    groom: {
        firstName: "Gaurav",
        fullName: "Gaurav Kulkarni",
        parents: "Son of Mrs. Sunita & Mr. Rajesh Kulkarni",
        bio: "Coffee enthusiast, architecture lover, and the calm anchor to every adventure.",
        photo:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
    },
    bride: {
        firstName: "Janhvi",
        fullName: "Janhvi Deshmukh",
        parents: "Daughter of Mrs. Meera & Mr. Arvind Deshmukh",
        bio: "Classical dancer, book collector, and the spark behind every celebration.",
        photo:
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
    },
    tagline: "Together with our families, we invite you to celebrate our union",
    weddingDateDisplay: "14 • 02 • 2027",
    cityDisplay: "Chhatrapati Sambhajinagar, Maharashtra",
    countdownTargetISO: "2027-02-14T17:30:00+05:30",
    heroBackgroundImage:
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=80",

    events: [
        {
            day: "Day 1 • Feb 13",
            badge: "Morning Ritual",
            title: "Haldi & Mehendi",
            date: "Saturday, February 13, 2027",
            time: "10:30 AM onwards",
            venue: "The Courtyard Lawns",
            dressCode: "Shades of Yellow, Marigold & Sage",
            description:
                "An intimate morning filled with turmeric blessings, henna, folk tunes, and festive brunch.",
        },
        {
            day: "Day 1 • Feb 13",
            badge: "Evening Celebration",
            title: "Sangeet & Cocktail Night",
            date: "Saturday, February 13, 2027",
            time: "7:30 PM onwards",
            venue: "Royal Pavilion Ballroom",
            dressCode: "Indo-Western & Festive Glamour",
            description:
                "Choreographed family dances, live music, and dinner under warm chandeliers.",
        },
        {
            day: "Day 2 • Feb 14",
            badge: "The Wedding",
            title: "Baraat & Shubh Vivah",
            date: "Sunday, February 14, 2027",
            time: "4:30 PM Baraat • 6:15 PM Muhurat",
            venue: "Grand Heritage Mandap",
            dressCode: "Traditional Silk & Pastel Ethnic",
            description:
                "Join the royal procession followed by sacred vows around the ceremonial fire.",
        },
        {
            day: "Day 2 • Feb 14",
            badge: "Grand Finale",
            title: "Wedding Reception",
            date: "Sunday, February 14, 2027",
            time: "8:30 PM onwards",
            venue: "Grand Heritage Banquet",
            dressCode: "Evening Traditional / Formal",
            description:
                "Raise a toast with the newlyweds over a royal feast and live acoustic melodies.",
        },
    ],

    gallery: [
        {
            src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
            caption: "The Proposal • Sunset by the Lake",
        },
        {
            src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
            caption: "Engagement Portraits",
        },
        {
            src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
            caption: "Forever Begins Soon",
        },
        {
            src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
            caption: "Walks & Conversations",
        },
        {
            src: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
            caption: "Celebrating With Our Closest",
        },
        {
            src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
            caption: "Counting Every Moment",
        },
    ],

    venue: {
        name: "Grand Heritage Palace & Lawns",
        address: "Beed Bypass Road, Chhatrapati Sambhajinagar, Maharashtra 431005",
        mapEmbedUrl:
            "https://www.google.com/maps?q=Chhatrapati+Sambhajinagar+Maharashtra&output=embed",
        mapsDirectionsUrl:
            "https://maps.google.com/?q=Chhatrapati+Sambhajinagar+Maharashtra",
    },

    hashtag: "#GauravKiJanhvi",
};
// ============================================================================

function computeCountdown(iso) {
    const diff = Math.max(0, new Date(iso).getTime() - Date.now());
    return {
        days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0"),
        hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
        mins: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0"),
        secs: String(Math.floor((diff / 1000) % 60)).padStart(2, "0"),
    };
}

export default function App() {
    const [scrolled, setScrolled] = useState(false);
    const [selectedDay, setSelectedDay] = useState("All");
    const [lightboxImg, setLightboxImg] = useState(null);
    const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
    const [rsvpData, setRsvpData] = useState({
        name: "",
        guests: "2",
        attending: "Joyfully Accepts",
        note: "",
    });
    const [timeLeft, setTimeLeft] = useState(() =>
        computeCountdown(WEDDING_CONFIG.countdownTargetISO)
    );

    useEffect(() => {
        document.title = `${WEDDING_CONFIG.groom.firstName} & ${WEDDING_CONFIG.bride.firstName} — Wedding Invitation`;
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        const timer = setInterval(() => {
            setTimeLeft(computeCountdown(WEDDING_CONFIG.countdownTargetISO));
        }, 1000);
        return () => {
            window.removeEventListener("scroll", onScroll);
            clearInterval(timer);
        };
    }, []);

    const daysList = ["All", ...new Set(WEDDING_CONFIG.events.map((e) => e.day))];
    const visibleEvents =
        selectedDay === "All"
            ? WEDDING_CONFIG.events
            : WEDDING_CONFIG.events.filter((e) => e.day === selectedDay);

    function handleRsvpSubmit(e) {
        e.preventDefault();
        if (!rsvpData.name.trim()) return;
        setRsvpSubmitted(true);
    }

    return (
        <>
            <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
                <a href="#top" className="nav-monogram">
                    {WEDDING_CONFIG.monogram}
                </a>
                <div className="nav-links">
                    <a href="#couple">Couple</a>
                    <a href="#events">Itinerary</a>
                    <a href="#gallery">Moments</a>
                    <a href="#venue">Venue</a>
                    <a href="#rsvp" className="nav-rsvp-btn">
                        RSVP
                    </a>
                </div>
            </nav>

            <header
                id="top"
                className="hero"
                style={{ backgroundImage: `url(${WEDDING_CONFIG.heroBackgroundImage})` }}
            >
                <div className="hero-overlay" />
                <div className="hero-frame">
                    <div className="crest">{WEDDING_CONFIG.monogram}</div>
                    <div className="blessing">{WEDDING_CONFIG.blessing}</div>
                    <h1 className="hero-names">
                        {WEDDING_CONFIG.groom.firstName}
                        <span className="amp">&amp;</span>
                        {WEDDING_CONFIG.bride.firstName}
                    </h1>
                    <p className="hero-tagline">{WEDDING_CONFIG.tagline}</p>

                    <div className="divider">
                        <span />
                        <i>✦</i>
                        <span />
                    </div>

                    <div className="hero-date-city">
                        {WEDDING_CONFIG.weddingDateDisplay} &nbsp;|&nbsp;{" "}
                        {WEDDING_CONFIG.cityDisplay}
                    </div>

                    <div className="countdown-row">
                        <div className="cd-box">
                            <strong>{timeLeft.days}</strong>
                            <span>Days</span>
                        </div>
                        <div className="cd-box">
                            <strong>{timeLeft.hours}</strong>
                            <span>Hours</span>
                        </div>
                        <div className="cd-box">
                            <strong>{timeLeft.mins}</strong>
                            <span>Minutes</span>
                        </div>
                        <div className="cd-box">
                            <strong>{timeLeft.secs}</strong>
                            <span>Seconds</span>
                        </div>
                    </div>
                </div>
            </header>

            <section id="couple" className="section">
                <div className="section-inner">
                    <div className="section-header">
                        <div className="section-kicker">The Bride &amp; Groom</div>
                        <h2 className="section-title">Two Families, One Heart</h2>
                    </div>

                    <div className="couple-grid">
                        <div className="person-card">
                            <div className="person-photo-wrap">
                                <img
                                    src={WEDDING_CONFIG.groom.photo}
                                    alt={WEDDING_CONFIG.groom.fullName}
                                />
                            </div>
                            <div className="person-role">The Groom</div>
                            <h3>{WEDDING_CONFIG.groom.fullName}</h3>
                            <div className="person-parents">{WEDDING_CONFIG.groom.parents}</div>
                            <p className="person-bio">{WEDDING_CONFIG.groom.bio}</p>
                        </div>

                        <div className="person-card">
                            <div className="person-photo-wrap">
                                <img
                                    src={WEDDING_CONFIG.bride.photo}
                                    alt={WEDDING_CONFIG.bride.fullName}
                                />
                            </div>
                            <div className="person-role">The Bride</div>
                            <h3>{WEDDING_CONFIG.bride.fullName}</h3>
                            <div className="person-parents">{WEDDING_CONFIG.bride.parents}</div>
                            <p className="person-bio">{WEDDING_CONFIG.bride.bio}</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="events" className="section section-alt">
                <div className="section-inner">
                    <div className="section-header">
                        <div className="section-kicker">Wedding Festivities</div>
                        <h2 className="section-title">Celebration Itinerary</h2>
                        <p className="section-desc">
                            Your presence is the greatest blessing. Here is everything planned
                            across the wedding celebrations.
                        </p>
                    </div>

                    <div className="day-tabs">
                        {daysList.map((day) => (
                            <button
                                key={day}
                                className={`day-tab ${selectedDay === day ? "active" : ""}`}
                                onClick={() => setSelectedDay(day)}
                            >
                                {day}
                            </button>
                        ))}
                    </div>

                    <div className="events-grid">
                        {visibleEvents.map((ev) => (
                            <article className="event-card" key={ev.title}>
                                <span className="event-badge">
                                    {ev.day} • {ev.badge}
                                </span>
                                <h3>{ev.title}</h3>
                                <ul className="event-meta-list">
                                    <li>
                                        <strong>Date:</strong> {ev.date}
                                    </li>
                                    <li>
                                        <strong>Time:</strong> {ev.time}
                                    </li>
                                    <li>
                                        <strong>Venue:</strong> {ev.venue}
                                    </li>
                                    <li>
                                        <strong>Attire:</strong> {ev.dressCode}
                                    </li>
                                </ul>
                                <p className="section-desc">{ev.description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="gallery" className="section">
                <div className="section-inner">
                    <div className="section-header">
                        <div className="section-kicker">Captured Memories</div>
                        <h2 className="section-title">Our Gallery</h2>
                    </div>

                    <div className="gallery-grid">
                        {WEDDING_CONFIG.gallery.map((item) => (
                            <div
                                className="gallery-item"
                                key={item.caption}
                                onClick={() => setLightboxImg(item)}
                            >
                                <img src={item.src} alt={item.caption} loading="lazy" />
                                <div className="gallery-caption">{item.caption}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="venue" className="section section-alt">
                <div className="section-inner">
                    <div className="section-header">
                        <div className="section-kicker">Location &amp; Presence</div>
                        <h2 className="section-title">Venue &amp; RSVP</h2>
                    </div>

                    <div className="venue-rsvp-grid" id="rsvp">
                        <div className="venue-box">
                            <h3>{WEDDING_CONFIG.venue.name}</h3>
                            <p className="venue-address">{WEDDING_CONFIG.venue.address}</p>
                            <iframe
                                title="Wedding Venue Map"
                                className="map-frame"
                                src={WEDDING_CONFIG.venue.mapEmbedUrl}
                                loading="lazy"
                            />
                            <a
                                className="btn-primary"
                                href={WEDDING_CONFIG.venue.mapsDirectionsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Get Directions
                            </a>
                        </div>

                        <div className="rsvp-box">
                            <h3>Confirm Your Presence</h3>
                            <p className="venue-address">
                                Kindly let us know if you will be joining us so we can arrange
                                your hospitality.
                            </p>

                            {rsvpSubmitted ? (
                                <div className="rsvp-success">
                                    Thank you, <strong>{rsvpData.name}</strong>! Your response (
                                    {rsvpData.attending} • {rsvpData.guests} guest(s)) has been
                                    recorded. We look forward to celebrating with you!
                                </div>
                            ) : (
                                <form className="rsvp-form" onSubmit={handleRsvpSubmit}>
                                    <input
                                        type="text"
                                        placeholder="Your Full Name *"
                                        required
                                        value={rsvpData.name}
                                        onChange={(e) =>
                                            setRsvpData({ ...rsvpData, name: e.target.value })
                                        }
                                    />
                                    <select
                                        value={rsvpData.attending}
                                        onChange={(e) =>
                                            setRsvpData({ ...rsvpData, attending: e.target.value })
                                        }
                                    >
                                        <option value="Joyfully Accepts">Joyfully Accepts</option>
                                        <option value="Regretfully Declines">
                                            Regretfully Declines
                                        </option>
                                    </select>
                                    <select
                                        value={rsvpData.guests}
                                        onChange={(e) =>
                                            setRsvpData({ ...rsvpData, guests: e.target.value })
                                        }
                                    >
                                        <option value="1">1 Guest</option>
                                        <option value="2">2 Guests</option>
                                        <option value="3">3 Guests</option>
                                        <option value="4">4 Guests</option>
                                        <option value="5+">5+ Family Guests</option>
                                    </select>
                                    <textarea
                                        rows="3"
                                        placeholder="Blessings or travel/stay notes (optional)"
                                        value={rsvpData.note}
                                        onChange={(e) =>
                                            setRsvpData({ ...rsvpData, note: e.target.value })
                                        }
                                    />
                                    <button type="submit" className="btn-primary">
                                        Send RSVP
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {lightboxImg && (
                <div className="lightbox" onClick={() => setLightboxImg(null)}>
                    <img src={lightboxImg.src} alt={lightboxImg.caption} />
                </div>
            )}

            <footer className="footer">
                <h2>
                    {WEDDING_CONFIG.groom.firstName} &amp;{" "}
                    {WEDDING_CONFIG.bride.firstName}
                </h2>
                <p>
                    {WEDDING_CONFIG.weddingDateDisplay} • {WEDDING_CONFIG.hashtag}
                </p>
            </footer>
        </>
    );
}