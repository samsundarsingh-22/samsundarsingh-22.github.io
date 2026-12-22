import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiDownload, FiGithub } from "react-icons/fi";
import { HiOutlineLibrary } from "react-icons/hi";
import { SiGooglescholar, SiOrcid, SiScopus, SiLinkedin, SiYoutube, SiInstagram } from "react-icons/si";

export function Download({ onClick }) {
  return <a className="button download" href="/Sam_Sundar_Singh_CV.pdf" download onClick={onClick}>
    <FiDownload /> Download CV
  </a>;
}

const profiles = [
  ["Google Scholar", "https://scholar.google.com/citations?user=-SvfvPcAAAAJ&hl=en", SiGooglescholar],
  ["ORCID", "https://orcid.org/0009-0001-1051-6815", SiOrcid],
  ["Scopus", "https://www.scopus.com/authid/detail.uri?authorId=60685302000", SiScopus],
  ["LinkedIn", "https://www.linkedin.com/in/sam-sundar-singh-e/", SiLinkedin],
  ["GitHub", "https://github.com/samsundarsingh-22", FiGithub],
];

const youtube = "https://www.youtube.com/@SSSVlogsSam";
const instagram = "https://www.instagram.com/samsundarsingh_22/";
const socialProfiles = [
  ["YouTube", youtube, SiYoutube],
  ["Instagram", instagram, SiInstagram],
];

export function SocialLinks() {
  return <section className="wrap social-links">
    <a href={youtube} target="_blank" rel="noreferrer" aria-label="Open SSS Vlogs on YouTube">
      <img src="/sss-vlogs.webp" width="560" height="512" loading="lazy" alt="SSS Vlogs தமிழ்" />
    </a>
    <div>
      <h2>SSS Vlogs</h2>
      <p>I share videos in Tamil about travel, food, everyday life and academia.</p>
      <div className="social-actions">
        {socialProfiles.map(([name, href, Icon]) =>
          <a className="text-link" key={name} href={href} target="_blank" rel="noreferrer">
            <Icon aria-hidden="true" />{name}<FiArrowUpRight aria-hidden="true" />
          </a>)}
      </div>
    </div>
  </section>;
}

export function DepartmentProfile({ className, children = "IISc Department Profile" }) {
  return <a className={className} href="https://mgmt.iisc.ac.in/people/students/s98"
    title="IISc Department Profile" target="_blank" rel="noreferrer">
    <HiOutlineLibrary aria-hidden="true" />{children}<FiArrowUpRight aria-hidden="true" />
  </a>;
}

export function Profiles({ compact = false }) {
  const links = compact ? [...profiles, ...socialProfiles] : profiles;
  return <div className={compact ? "profiles compact" : "profiles"}>
    {!compact && <DepartmentProfile />}
    {links.map(([name, href, Icon]) => <a key={name} aria-label={name} title={name}
      href={href} target="_blank" rel="noreferrer"><Icon aria-hidden="true" />
      {!compact && <>{name} <FiArrowUpRight /></>}
    </a>)}
  </div>;
}

export function Intro({ title, tag, children }) {
  return <div className="intro"><Contours />
    <div className="wrap"><div className="kicker">{tag}</div><h1>{title}</h1>
      <p>{children}</p>
    </div>
  </div>;
}

export function Contours() {
  return <svg className="contours" viewBox="0 0 940 580" fill="none" preserveAspectRatio="none" aria-hidden="true">
    {Array.from({length: 41}, (_, i) =>
      <path key={i} d={`M${-90+i*9} 640 C${400+i*2} ${470-i*4}, ${115+i*11} ${215+i*4}, ${540+i*10} ${220-i*9} S${750+i*6} -40 900 -140`} />)}
  </svg>;
}

export function Heading({ children, to, label }) {
  return <div className="section-head"><h2>{children}</h2>
    {to && <Link className="text-link" to={to}>{label} <FiArrowRight /></Link>}
  </div>;
}

export function Rows({ items }) {
  return <ul className="records">{items.map(({title,dates,organisation,text,bullets,details,logos,url}, i) =>
    <li key={title+i} className="record">
      {dates && <span className="date">{dates}</span>}
      <div className="record-copy">
        <h3>{url ? <a href={url}>{title} <FiArrowUpRight /></a> : title}</h3>
        {organisation && <p className="org">{organisation}</p>}
        {text && <p>{text}</p>}
        {details?.map(d => <p key={d.label}><b>{d.label}:</b> {d.text}</p>)}
        {bullets && <ul className="bullets">{bullets.map(t => <li key={t}>{t}</li>)}</ul>}
      </div>
      {logos && <div className="logos">{logos.map(logo =>
        <img key={logo} loading="lazy" src={"/marks/"+logo} className={logo.split(".")[0]} alt="" />)}</div>}
    </li>)}
  </ul>;
}

export function More({ title, children }) {
  return <details><summary>{title}</summary>{children}</details>;
}
