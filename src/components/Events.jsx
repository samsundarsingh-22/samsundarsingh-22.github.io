import { useEffect, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { FiCalendar, FiClock, FiLink, FiMaximize2, FiPause, FiPlay } from "react-icons/fi";
import { HiOutlineSpeakerphone } from "react-icons/hi";
import { dateOf, entries, timeline } from "../events";
import { Contours } from "./Shared";
import DefenceInvitation from "./DefenceNews";
import "./DefenceNews.css";

const timeZone = "Asia/Kolkata";
const longDate = new Intl.DateTimeFormat("en-GB", {timeZone, dateStyle: "full"});
const shortDate = new Intl.DateTimeFormat("en-GB", {timeZone, dateStyle: "long"});
const clock = new Intl.DateTimeFormat("en-US", {timeZone, hour: "numeric", minute: "2-digit", hour12: true});
const timeLabel = date => clock.format(date).replace(/\s*(AM|PM)/, (_, t) => t === "AM" ? " a.m. IST" : " p.m. IST");
const eventUrl = item => "/events/#" + item.id;

function useTimeline() {
  const [now, setNow] = useState(Date.now);
  const state = timeline(entries, now);
  const {nextChange} = state;
  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const timer = Number.isFinite(nextChange)
      ? setTimeout(refresh, Math.min(nextChange - Date.now(), 2147483647))
      : null;
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [now, nextChange]);
  return state;
}

function Schedule({item}) {
  const date = new Date(dateOf(item));
  return <time className="defence-time" dateTime={dateOf(item)}>
    <span><FiCalendar aria-hidden="true" />{item.startsAt ? longDate.format(date) : "Posted " + shortDate.format(date)}</span>
    {item.startsAt && <>{" "}<span><FiClock aria-hidden="true" />{timeLabel(date)}</span></>}
  </time>;
}

function Marquee({items}) {
  const [paused, setPaused] = useState(false);
  const preview = items.length === 1 && items[0].image;
  const message = items.map(item => {
    const date = new Date(dateOf(item));
    return <div key={item.id} className="news-message">
      <strong>{item.headline || item.title}</strong>
      {item.startsAt && <span>{shortDate.format(date)} at {timeLabel(date)}</span>}
      <span>{item.summary}</span>
      {item.venue && <span>{item.venue}</span>}
      {item.note && <strong>{item.note}</strong>}
    </div>;
  });

  return <div className="news-marquee">
    {preview && <Link className="news-preview" to={eventUrl(items[0])} aria-label={items[0].title}>
      <img {...preview} alt="" />
    </Link>}
    <div className="news-window">
      <div className="news-track" style={{animationPlayState: paused ? "paused" : undefined,
        animationDuration: 46 * items.length + "s"}}>
        <div>{message}</div>
        <div aria-hidden="true">{message}</div>
      </div>
    </div>
    <button type="button" aria-label={paused ? "Resume announcement" : "Pause announcement"}
      onClick={() => setPaused(value => !value)}>
      {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
    </button>
  </div>;
}

export function NewsBox() {
  const {active, archive} = useTimeline();
  const {hash} = useLocation();
  const legacy = archive.find(item => hash === "#" + item.id);
  if (legacy) return <Navigate to={eventUrl(legacy)} replace />;
  if (!active.length) return null;
  const [first] = active;
  return <section className="wrap defence-news" tabIndex="-1" aria-labelledby="news-heading">
    <div className="news-heading">
      <h2 id="news-heading"><HiOutlineSpeakerphone aria-hidden="true" /> News and updates</h2>
      {active.length === 1 && <>
        <div className="news-event"><strong>{first.title}</strong><Schedule item={first} /></div>
        <Link className="text-link" to={eventUrl(first)}>{first.linkLabel || "View details"}</Link>
      </>}
      {active.length > 1 && <Link className="text-link" to="/events/">View all news and events</Link>}
    </div>
    <Marquee items={active} />
  </section>;
}

function Entry({item}) {
  return <article id={item.id} tabIndex="-1" aria-labelledby={item.id + "-title"} className="archive-entry">
    <div className="entry-heading">
      <h2 id={item.id + "-title"}>{item.title}</h2>
      <Link className="text-link" to={eventUrl(item)} aria-label={"Permalink: " + item.title}>
        <FiLink aria-hidden="true" /> Permalink
      </Link>
    </div>
    {item.id === "phd-defence"
      ? <DefenceInvitation note={item.note}><Schedule item={item} /></DefenceInvitation>
      : <div className="entry-body">
          <Schedule item={item} />
          {item.venue && <p><strong>{item.venue}</strong></p>}
          {item.headline && <p><strong>{item.headline}</strong></p>}
          <p>{item.summary}</p>
          {item.body?.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          {item.image && <a className="entry-image" href={item.image.src} target="_blank" rel="noreferrer">
            <img {...item.image} alt={item.image.alt} />
            <span className="text-link"><FiMaximize2 aria-hidden="true" /> Open full-size image</span>
          </a>}
          {item.note && <p><strong>{item.note}</strong></p>}
        </div>}
  </article>;
}

export function Events() {
  const {archive} = useTimeline();
  return <>
    <div className="intro">
      <Contours />
      <div className="wrap"><div className="kicker">Academic announcements</div><h1>News &amp; Events</h1></div>
    </div>
    <div className="wrap events-archive">
      {archive.map(item => <Entry key={item.id} item={item} />)}
      {!archive.length && <p>No announcements yet.</p>}
      <Link className="text-link" to="/">Back to homepage</Link>
    </div>
  </>;
}
