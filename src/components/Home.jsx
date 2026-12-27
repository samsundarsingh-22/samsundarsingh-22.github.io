import { Link } from "react-router-dom";
import { FiArrowRight, FiMail, FiMap, FiCode, FiArrowUpRight } from "react-icons/fi";
import { Contours, DepartmentProfile, Heading, Profiles } from "./Shared";
import { NewsBox } from "./Events";
import Landscape from "./Landscape";
import { resources } from "../academic";
import { PaperList } from "./Publications";
import { papers } from "../papers";

const features = [
  ["river", "Pennaiyar River Basin", "Valuing irrigation water", "How much does another cubic metre of water contribute to crop revenue?", "pennaiyar"],
  ["canal", "Cauvery Delta", "Canal reliability and paddy", "What happens to early-season planting and farm earnings when irrigation is uncertain?", "cauvery"],
  ["tank", "Vaigai tank systems", "Water, energy, food and ecosystems", <>How would managing <em>Prosopis juliflora</em> change water use, farm returns and rural energy supplies?</>, "vaigai"],
];

export function Resources() {
  return <div className="resources">
    {[resources[1], resources[2], resources[0]].map(({title, url, text, organisation}) =>
      <a key={url} href={url} target="_blank" rel="noreferrer">
        {organisation ? <FiCode /> : <FiMap />}
        <div><h3>{title}</h3><p>{organisation || text.split(". ")[0]+"."}</p></div>
        <FiArrowUpRight />
      </a>)}
  </div>;
}

export default function Home() {
  return <>
    <div className="hero">
      <Contours />
      <NewsBox />
      <div className="wrap hero-layout">
        <div className="biography">
          <div className="kicker">Agricultural &amp; resource economics</div>
          <h1>Sam Sundar Singh E</h1>
          <DepartmentProfile className="affiliation">Indian Institute of Science, Bengaluru</DepartmentProfile>
          <p className="lead">I study how the price and reliability of irrigation water shape what farmers grow, what they earn and how they adapt to water shortages.</p>
          <div className="actions">
            <Link className="button" to="/research">Explore research <FiArrowRight /></Link>
            <Link className="button light" to="/contact"><FiMail /> Get in touch</Link>
          </div>
          <Profiles compact />
        </div>
        <div className="portrait"><img src="/sam-sundar-singh-e.jpeg" alt="Sam Sundar Singh E at the Indian Institute of Science" fetchPriority="high" /></div>
      </div>
    </div>
    <section className="wrap section" id="research" tabIndex="-1" aria-label="Featured research">
      <Heading to="/research" label="All research">Featured research</Heading>
      <div className="features">{features.map(([scene, area, name, question, id]) =>
        <Link key={id} className="feature" to={"/research#"+id}>
          <Landscape scene={scene} />
          <div className="feature-copy">
            <span>{area}</span><h3>{name} <FiArrowRight /></h3><p>{question}</p>
          </div>
        </Link>)}</div>
    </section>
    <section className="band"><div className="wrap section">
      <Heading to="/publications" label="All publications">Journal articles</Heading>
      <PaperList items={papers.filter(item => item.status === "Published")} />
    </div></section>
    <section className="wrap section">
      <Heading to="/research#resources" label="View details">Open research tools</Heading>
      <Resources />
    </section>
  </>;
}
