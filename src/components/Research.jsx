import { FiArrowUpRight, FiMap, FiMaximize2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { projects, resources, earlier, computing, education } from "../academic";
import { papers } from "../papers";
import { Heading, Intro, More, Rows } from "./Shared";
import Landscape from "./Landscape";
import Rainfall from "./Rainfall";
import "./Research.css";

const valuation = papers.find(paper => paper.url?.endsWith("agwat.2026.110521"));
const atlases = [
  {
    atlas: resources[1], anchor: "atlas", map: "current_commands.png",
    preview: "india-commands.webp", width: 968, title: "Irrigation command areas in India",
    alt: "Green polygons show irrigation service areas across India, with a broad belt along the northern plains.",
    caption: "Green marks land within mapped irrigation schemes. The boundaries alone cannot tell us which reservoir supplies each area.",
    action: "Explore the India atlas",
  },
  {
    atlas: resources[2], anchor: "map", map: "study-area.png",
    preview: "friant-canals.webp", width: 1071, title: "Canals and crops in California’s Friant Division",
    alt: "The Madera and Friant–Kern canals run through irrigation districts coloured by crop and land use, with monitoring sites marked.",
    caption: "The two main canals connect a patchwork of crops and irrigation districts. The atlas lets you compare water allocations with actual deliveries.",
    action: "Explore the Friant atlas",
  },
];

function AtlasMaps() {
  return <section className="research-atlases" id="resources" tabIndex="-1" aria-label="Atlases and research software">
    <Heading>Atlases and research software</Heading>
    <div className="atlas-pair">
      {atlases.map(({atlas, anchor, map, preview, width, title, alt, caption, action}) =>
        <figure key={atlas.url}>
          <a className="map-preview" href={atlas.url + "assets/" + map} target="_blank" rel="noreferrer"
            aria-label={"Open full-size map: " + title}>
            <img src={"/maps/" + preview} width={width} height="1100" alt={alt} loading="lazy" decoding="async" />
            <span><FiMaximize2 aria-hidden="true" /> Full size</span>
          </a>
          <figcaption>
            <h3>{title}</h3>
            <p>{caption}</p>
            <a className="text-link" href={atlas.url + "#" + anchor}>
              <FiMap aria-hidden="true" /> {action}
            </a>
          </figcaption>
        </figure>)}
    </div>
    <Rows items={[resources[0]]} />
  </section>;
}

function Study({ id, scene, title, children }) {
  return <article className="study" id={id} tabIndex="-1">
    <Landscape scene={scene} />
    <div><h2>{title}</h2>{children}</div>
  </article>;
}

export default function Research() {
  return <>
    <Intro title="Research" tag="Water, agriculture and policy">
      I combine crop budgets, field observations and satellite data to understand what water shortages mean for farmers and for the people who manage irrigation systems.
    </Intro>
    <div className="wrap section research-page">
      <div className="jump">
        <a href="#pennaiyar">Pennaiyar</a><a href="#resources">Maps and software</a>
        <a href="#cauvery">Cauvery Delta</a><a href="#vaigai">Vaigai</a><a href="#projects">Other projects</a>
      </div>
      <article id="pennaiyar" className="pennaiyar" tabIndex="-1" aria-labelledby="pennaiyar-title">
        <div className="basin-study">
          <div>
            <div className="kicker">Doctoral research · Tamil Nadu</div>
            <h2 id="pennaiyar-title">Valuing water in the Pennaiyar River Basin</h2>
            <p>What is another cubic metre of irrigation water worth to a farmer? I studied paddy, coconut and sugarcane across seven districts over five agricultural years.</p>
            <p>I found lower values in Cuddalore than in Villupuram or Krishnagiri. Rainfall helps explain the difference: when rain meets more of a crop’s needs, extra irrigation adds less to revenue.</p>
            <p>These estimates measure the value of water to farmers. Setting a tariff also requires knowing what it costs to deliver water, how much reaches farms and what farmers can afford.</p>
            <a className="button" href={valuation.url}>Read the journal article</a>
          </div>
          <Rainfall source={valuation.url} />
        </div>
        <div className="nexus-study">
          <figure>
            <a href="/photos/roorkee.webp" target="_blank" rel="noreferrer">
              <img src="/photos/roorkee.webp" width="1920" height="1280" loading="lazy"
                alt="Sam Sundar Singh E presenting at the Roorkee Water Conclave" />
            </a>
            <figcaption>Discussing water, energy and food at the Roorkee Water Conclave, February 2026.</figcaption>
          </figure>
          <div>
            <h3>Water, energy and food</h3>
            <p>{projects[6].text}</p>
            <More title="Doctoral thesis">
              <p>{education[0].details[1].text}</p>
              <p>For 2017–18 to 2021–22, I compared the revenue left after other production costs with estimates from Cobb–Douglas and Translog production functions.</p>
            </More>
          </div>
        </div>
      </article>
      <AtlasMaps />
      <Study id="cauvery" scene="canal" title="Paddy farming in the Cauvery Delta">
        <p>The first study tracks where farmers planted early in the season. The second compares the returns from growing one or two paddy crops on the same farms.</p>
        <h3>{projects[1].title}</h3>
        <p>I compared satellite observations on either side of the Grand Anicut Canal command boundary during the 2022 supply interruption. Compared with the 2017–2021 average, early-season paddy detection fell 7.8 percentage points more on the canal side than in the neighbouring irrigation area.</p>
        <h3>{projects[0].title}</h3>
        <p>I compared 49 plots on 16 farms that recorded both cropping patterns in 2020–21. On average, annual operating margins were ₹39,553 per hectare higher on plots with two recorded paddy crops than on plots with one.</p>
        <p className="note">These are manuscript findings. The difference in margins is an observed comparison, not an estimate of the effect of adding a second crop.</p>
        <Link to="/publications" className="text-link">See manuscript status <FiArrowUpRight /></Link>
      </Study>
      <Study id="vaigai" scene="tank" title="Water and ecosystems in the Vaigai tank systems">
        <p>How would managing <em>Prosopis juliflora</em> affect irrigation and households that use the trees as fuel? A reduction in tree water use does not necessarily mean more water reaches farms.</p>
        <p>I used QSWAT+ and SWAT+ to build a pilot model that connects the water balance of a tank system to crop production, energy use, farm returns and ecosystem conditions. I checked rainfall and gauge records and compared simulated flows with measurements from the same dates.</p>
        <p className="note">Field validation is planned. The pilot does not yet establish water savings from tree removal.</p>
      </Study>
      <section className="part" id="projects" tabIndex="-1">
        <Heading>Other research projects</Heading>
        <Rows items={[...projects.slice(3,6), ...projects.slice(7)]} />
        <More title="Computing and analytics projects"><Rows items={computing} /></More>
        <More title="Earlier academic projects"><Rows items={earlier} /></More>
      </section>
    </div>
  </>;
}
