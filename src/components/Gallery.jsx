import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import { wcereLogo } from "../academic";
import { Intro, SocialLinks } from "./Shared";
import "./Gallery.css";

const photos = [
  {
    id: "roorkee", category: "Conferences", title: "Roorkee Water Conclave",
    alt: "Sam presenting his research at a lectern at IIT Roorkee in February 2026.",
  },
  {
    id: "iisc-water-policy", category: "Talks & workshops", title: "National Water Policy at IISc",
    alt: "Sam at an IISc lectern presenting a timeline of water pricing in India’s National Water Policy.",
  },
  {
    id: "computing-class", category: "Teaching", title: "A practical class in the computer lab",
    alt: "Sam at the front of a red brick classroom as students work at their computers.",
  },
  {
    id: "geoinnovate-dst", category: "Awards & press", title: "DST GeoInnovate: national top 25",
    alt: "Sam receiving a certificate at the Institute of Remote Sensing, Anna University.",
    awards: true,
  },
  {
    id: "wcere-group", category: "Conferences", title: "With fellow WCERE delegates", logo: wcereLogo,
    alt: "Six delegates at the World Congress of Environmental and Resource Economists in Carcavelos, Portugal.",
  },
  {
    id: "water-use", category: "Talks & workshops", title: "India’s water use and irrigation pricing",
    alt: "Sam presenting a map of water stress in India during a talk on volumetric irrigation pricing.", position: "50% 64%",
  },
  {
    id: "east-point", category: "Talks & workshops", title: "East Point College of Management",
    alt: "Group portrait with faculty members outside the business lab at East Point in Bengaluru.",
  },
  {
    id: "meteor-350", category: "Life & travel", title: "My Royal Enfield Meteor 350",
    alt: "My blue Royal Enfield Meteor 350 parked beside a garden with wooded hills in the background.",
    position: "50% 93%",
  },
  {
    id: "panel", category: "Talks & workshops", title: "Speaking on a panel",
    alt: "Sam holding a microphone and gesturing from the panel table.", position: "50% 41%",
  },
  {
    id: "pongal-festival", category: "Life & travel", title: "Pongal at IISc",
    alt: "Sam and a guest exchanging a bouquet on stage at the IISc Thamizh Peravai Pongal festival.",
    position: "50% 76%",
  },
  {
    id: "akshaya-press", category: "Awards & press", title: "Akshaya College workshop in the press",
    alt: "Kannada newspaper clipping from Hosa Digantha, 19 May 2024, showing Sam with workshop participants at Akshaya College, Puttur.",
    position: "50% 31%", clipping: true,
  },
  {
    id: "coding-lab", category: "Teaching", title: "A programming session",
    alt: "Students following a coding demonstration on a large screen in the computer lab.",
  },
  {
    id: "wcere", category: "Conferences", title: "WCERE 2026 in Carcavelos, Portugal", logo: wcereLogo,
    alt: "Sam beside the banner for the World Congress of Environmental and Resource Economists.", position: "50% 70%",
  },
  {
    id: "database", category: "Teaching", title: "Teaching relational databases",
    alt: "Sam in front of a chalkboard with an example of a foreign key in SQL.",
  },
  {
    id: "pongal-preparations", category: "Life & travel", title: "Getting ready for Pongal",
    alt: "Sam carrying firewood across the sports ground as cricketers play in the background.",
  },
  {
    id: "aerna-2024", category: "Conferences", title: "AERNA 2024 in Carcavelos, Portugal",
    alt: "Sam’s Indian Institute of Science delegate badge and lanyard for the 2024 AERNA Conference.",
    position: "50% 87%", awards: true,
  },
  {
    id: "memento", category: "Talks & workshops", title: "Receiving a memento",
    alt: "Sam and a host holding a ribboned presentation box beside a whiteboard.", position: "50% 50%",
  },
  {
    id: "ooty-recharge-poster", category: "Conferences", title: "Dug well recharge poster, Ooty 2019",
    alt: "Our conference poster showing how a filtration pit in red loamy soil can channel rainwater into a dug well.",
    position: "38% 50%", poster: true,
  },
  {
    id: "ooty-poster-session", category: "Conferences", title: "At the Ooty poster session",
    alt: "Sam in an orange jacket beside our poster at the 2019 Soil Conservation Society of India conference in Ooty.",
  },
  {
    id: "chennai-visit", category: "Life & travel", title: "A visit to Chennai Harbour",
    alt: "Sam in front of a large white dome at Chennai Harbour in 2017.",
    position: "50% 88%",
  },
  {
    id: "classroom", category: "Teaching", title: "A classroom discussion",
    alt: "Sam speaking into a microphone among students in a tiered lecture hall.", position: "50% 80%",
  },
  {
    id: "wcere-badge", category: "Conferences", title: "At the World Congress", logo: wcereLogo,
    alt: "A close-up of Sam wearing his WCERE 2026 conference badge.", position: "50% 0%",
  },
];
const categories = ["All photos", ...new Set(photos.map(photo => photo.category))];

function PhotoCaption({ title, logo }) {
  if (!logo) return title;
  return <span className="conference-caption">
    <img src={"/marks/" + logo} width="1840" height="909" alt="" loading="lazy" />
    {title}
  </span>;
}

export default function Gallery() {
  const [filter, setFilter] = useState(categories[0]);
  const [index, setIndex] = useState(null);
  const viewer = useRef(null);
  const touch = useRef(null);
  const visible = filter === categories[0] ? photos : photos.filter(photo => photo.category === filter);
  const current = visible[index];
  const step = delta => setIndex(i => (i + delta + visible.length) % visible.length);

  return <div className="gallery">
    <Intro tag="On campus and beyond" title="Gallery">
      Photos from my classes, workshops, conferences and life on campus.{" "}
      <Link className="text-link" to="/about/#certificates">View certificates and diplomas</Link>
    </Intro>
    <div className="wrap gallery-body">
      <div className="filters" role="group" aria-label="Filter photos">
        {categories.map(category => <button key={category} aria-pressed={filter === category}
          onClick={() => setFilter(category)}>{category}</button>)}
        <span role="status">{visible.length} {visible.length === 1 ? "photo" : "photos"}</span>
      </div>
      <ul className="photo-grid">
        {visible.map(({id, title, alt, position, logo}, i) => <li key={id}>
          <button aria-haspopup="dialog" aria-label={"View photo: " + title}
            onClick={() => { setIndex(i); viewer.current.showModal(); }}>
            <span className="photo-frame">
              <img src={"/photos/thumb-" + id + ".webp"} alt={alt}
                style={{objectPosition: position}} loading={i < 3 ? "eager" : "lazy"} />
            </span>
            <span className="photo-title"><PhotoCaption title={title} logo={logo} /> <FiMaximize2 aria-hidden="true" /></span>
          </button>
        </li>)}
      </ul>
    </div>
    <SocialLinks />
    <dialog className="photo-viewer" ref={viewer} aria-label="Photo viewer"
      onClose={() => setIndex(null)} onKeyDown={event => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}>
      <button className="photo-close" aria-label="Close photo" onClick={() => viewer.current.close()}><FiX /></button>
      {current && <>
        <div className="photo-stage" onClick={event => {
          if (event.target === event.currentTarget) viewer.current.close();
        }} onTouchStart={event => {
          touch.current = event.touches.length === 1 ? event.touches[0] : null;
        }} onTouchEnd={event => {
          if (!touch.current) return;
          const dx = event.changedTouches[0].clientX - touch.current.clientX;
          const dy = event.changedTouches[0].clientY - touch.current.clientY;
          if (Math.abs(dx) > Math.max(48, Math.abs(dy))) step(dx < 0 ? 1 : -1);
          touch.current = null;
        }}>
          <img key={current.id} src={"/photos/" + current.id + ".webp"} alt={current.alt}
            className={current.clipping ? "press-clipping" : undefined} />
        </div>
        <div className="photo-controls">
          {visible.length > 1 && <button aria-label="Previous photo" onClick={() => step(-1)}><FiChevronLeft /></button>}
          <div aria-live="polite" aria-atomic="true">
            <PhotoCaption title={current.title} logo={current.logo} />
            {current.awards && <Link to="/about/#awards">Awards and research support</Link>}
            {(current.clipping || current.poster) && <a href={"/photos/" + current.id + ".webp"} target="_blank" rel="noreferrer">
              {current.poster ? "View full-size poster" : "Read the full clipping (Kannada)"}
            </a>}
            {visible.length > 1 && <span className="photo-count">{index + 1} / {visible.length}</span>}
          </div>
          {visible.length > 1 && <button aria-label="Next photo" onClick={() => step(1)}><FiChevronRight /></button>}
        </div>
      </>}
    </dialog>
  </div>;
}
