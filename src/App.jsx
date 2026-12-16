import React, { useEffect, useRef, useState } from "react";
import { Music2, VolumeX, Volume2, MapPin, CalendarDays, Heart, ChevronDown, ExternalLink } from "lucide-react";
import { wedding } from "./data";

function countdownParts() {
  const diff = new Date(wedding.date).getTime() - Date.now();
  if (diff <= 0) return { days: "00", hours: "00", mins: "00", secs: "00" };
  return {
    days: String(Math.floor(diff / 86400000)).padStart(2, "0"),
    hours: String(Math.floor((diff / 3600000) % 24)).padStart(2, "0"),
    mins: String(Math.floor((diff / 60000) % 60)).padStart(2, "0"),
    secs: String(Math.floor((diff / 1000) % 60)).padStart(2, "0")
  };
}

function App() {
  const [opened, setOpened] = useState(false);
  const [cutStarted, setCutStarted] = useState(false);
  const [bellRung, setBellRung] = useState(false);
  const [time, setTime] = useState(countdownParts);
  const [musicOn, setMusicOn] = useState(false);
  const [musicError, setMusicError] = useState("");
  const [activePhoto, setActivePhoto] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(countdownParts()), 1000);
    return () => clearInterval(timer);
  }, []);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setMusicOn(false);
      setMusicError("");
      return;
    }

    try {
      audio.volume = 0.65;
      await audio.play();
      setMusicOn(true);
      setMusicError("");
    } catch (error) {
      console.error("Wedding music playback failed:", error);
      setMusicOn(false);
      setMusicError("Music could not play. Check that the MP3 exists at public" + wedding.musicFile + " and that the file is a valid MP3.");
    }
  }

  function cutThread() {
    if (cutStarted || opened) return;
    setCutStarted(true);
    window.setTimeout(() => setOpened(true), 950);
  }

  function addToCalendar() {
    const start = new Date(wedding.date);
    const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
    const stamp = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT",
      `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
      `SUMMARY:${wedding.calendarTitle}`,
      `LOCATION:${wedding.venue}, ${wedding.city}`,
      "DESCRIPTION:We look forward to celebrating with you.",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "wedding-invitation.ics"; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main>
      <audio
        ref={audioRef}
        src={wedding.musicFile}
        preload="auto"
        loop
        onPlay={() => { setMusicOn(true); setMusicError(""); }}
        onPause={() => setMusicOn(false)}
        onError={() => {
          setMusicOn(false);
          setMusicError("Audio file could not be loaded. Check the filename and path in src/data.js.");
        }}
      />
      <button className="music-toggle" onClick={toggleMusic} aria-label="Toggle background music">
        {musicOn ? <Volume2 size={17}/> : <VolumeX size={17}/>}
        <span>{musicOn ? "Music on" : "Music off"}</span>
      </button>
      {musicError && <p className="music-error" role="status">{musicError}</p>}

      {!opened && (
        <section className={`cover-screen ${cutStarted ? "cover-cutting" : ""}`}>
          <div className="cover-ornament">✧　❋　✧</div>
          <p className="eyebrow">YOU ARE CORDIALLY INVITED</p>
          <div className="cover-monogram">{wedding.groom.charAt(0)} <i>&</i> {wedding.bride.charAt(0)}</div>
          <h1>Wedding<br/><em>Invitation</em></h1>
          <p className="cover-names">{wedding.groom} <span>♥</span> {wedding.bride}</p>
          <button
            className={`thread-cut ${cutStarted ? "is-cut" : ""}`}
            onClick={cutThread}
            disabled={cutStarted}
            aria-label="Cut the sacred ribbon to open the invitation"
          >
            <span className="ribbon-piece ribbon-piece-left" />
            <span className="ribbon-piece ribbon-piece-right" />
            <span className="ribbon-knot">✦</span>
            <span className="ribbon-scissors">✂</span>
            <span className="ribbon-instruction">CUT THE SACRED RIBBON</span>
          </button>
          <p className="tiny-note">TAP THE RIBBON TO OPEN YOUR INVITATION</p>
          <div className="cover-footer">WITH LOVE & BLESSINGS FROM OUR FAMILIES</div>
        </section>
      )}

      <section className="hero section-pad">
        <div className="mandala">✺</div>
        <p className="eyebrow">॥ श्री गणेशाय नमः ॥</p>
        <p className="mantra">{wedding.mantra}</p>
        <div className="gold-line"></div>
        <p className="intro">{wedding.welcomeLine}</p>
        <div className="family-grid">
          <div><span className="family-label">THE GROOM</span><h2>{wedding.groom}</h2><p>{wedding.groomParents}</p></div>
          <div className="ampersand">&</div>
          <div><span className="family-label">THE BRIDE</span><h2>{wedding.bride}</h2><p>{wedding.brideParents}</p></div>
        </div>
        <p className="blessing">{wedding.closingLine}</p>
        <span className="section-flourish">❦</span>
      </section>

      <section className="date-section section-pad">
        <p className="eyebrow">A NEW CHAPTER BEGINS</p>
        <h2 className="section-title">Save <em>the Date</em></h2>
        <p className="hint">{bellRung ? "The doors are open. We can't wait to see you." : "Ring the temple bell to open the doors"}</p>
        <button className={`bell ${bellRung ? "rung" : ""}`} onClick={() => setBellRung(!bellRung)} aria-label="Ring temple bell">♢<span>🔔</span></button>
        <div className={`date-card ${bellRung ? "revealed" : ""}`}>
          <div className="date-top"><span>{wedding.weekday}</span><span>{wedding.month} {wedding.year}</span></div>
          <div className="date-number">{wedding.day}</div>
          <div className="date-names">{wedding.groom} <i>&</i> {wedding.bride}</div>
          <div className="date-divider"></div>
          <div className="event-detail"><span>{wedding.eventName}</span><b>{wedding.eventTime}</b></div>
          <div className="event-detail"><span>{wedding.venue}</span><b>{wedding.city}</b></div>
        </div>
        <div className="countdown">
          <p className="eyebrow">COUNTING DOWN TO FOREVER</p>
          <div className="count-grid">
            {Object.entries(time).map(([label, value]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </div>
        <button className="outline-button" onClick={addToCalendar}><CalendarDays size={16}/> Add to calendar</button>
      </section>

      <section className="events-section section-pad">
        <p className="eyebrow">CELEBRATE WITH US</p>
        <h2 className="section-title">Wedding <em>Festivities</em></h2>
        <p className="section-copy">From the fragrance of mehendi to the sacred fire of the pheras, every moment is better with you.</p>
        <div className="event-grid">
          {wedding.events.map((event, i) => <article className="event-card" key={event.name}>
            <span className="event-icon">{event.icon}</span><span className="event-index">0{i + 1}</span>
            <h3>{event.name}</h3><p>{event.note}</p>
            <div className="event-meta">{event.date}<br/><b>{event.time}</b></div>
          </article>)}
        </div>
      </section>

      <section className="story-section section-pad">
        <p className="eyebrow">TWO HEARTS, ONE JOURNEY</p>
        <h2 className="section-title">Our <em>Story</em></h2>
        <div className="story-layout">
          <div className="story-photo"><img src={wedding.gallery[0]?.src} alt={wedding.gallery[0]?.alt} onError={e => e.currentTarget.style.display = "none"}/><span className="photo-placeholder">A LITTLE PIECE OF FOREVER</span></div>
          <div className="story-text"><span className="story-heart">♡</span><h3>{wedding.storyTitle}</h3><p>{wedding.story}</p><div className="signature">{wedding.groom} & {wedding.bride}</div></div>
        </div>
      </section>

      <section className="gallery-section section-pad">
        <p className="eyebrow">MOMENTS TO TREASURE</p>
        <h2 className="section-title">Moments <em>Together</em></h2>
        <div className="gallery-grid">
          {wedding.gallery.map((photo, i) => <button className={`gallery-item gallery-${i + 1}`} key={photo.src} onClick={() => setActivePhoto(photo)}>
            <img src={photo.src} alt={photo.alt} onError={e => { e.currentTarget.style.display = "none"; }}/>
            <span className="gallery-fallback">ADD YOUR PHOTO</span><span className="gallery-caption">{photo.caption}</span>
          </button>)}
        </div>
      </section>

      <section className="venue-section section-pad">
        <p className="eyebrow">JOIN US FOR THE CELEBRATION</p>
        <h2 className="section-title">Find Us <em>Here</em></h2>
        <div className="venue-card">
          <div className="venue-art"><MapPin size={28}/><span>THE WEDDING VENUE</span></div>
          <div className="venue-info"><h3>{wedding.venue}</h3><p>{wedding.venueAddress}</p><p className="venue-date">{wedding.dateLabel} · {wedding.eventName} {wedding.eventTime}</p>
            <a className="gold-button link-button" href={wedding.mapsUrl} target="_blank" rel="noreferrer">Get directions <ExternalLink size={15}/></a>
          </div>
        </div>
      </section>

      <footer className="footer section-pad">
        <div className="footer-flower">✺</div>
        <p className="eyebrow">WE CAN'T WAIT TO CELEBRATE WITH YOU</p>
        <h2>{wedding.groom} <em>&</em> {wedding.bride}</h2>
        <p>{wedding.dateLabel}</p>
        <div className="gold-line"></div>
        <p className="footer-small">WITH LOVE, OUR FAMILIES</p>
        <Heart size={17} fill="currentColor"/>
      </footer>

      {activePhoto && <div className="lightbox" onClick={() => setActivePhoto(null)}><button onClick={() => setActivePhoto(null)}>×</button><img src={activePhoto.src} alt={activePhoto.alt}/><p>{activePhoto.caption}</p></div>}
      <a className="back-top" href="#top" onClick={e => {e.preventDefault(); window.scrollTo({top:0,behavior:"smooth"});}}><ChevronDown size={18}/></a>
    </main>
  );
}

export default App;
