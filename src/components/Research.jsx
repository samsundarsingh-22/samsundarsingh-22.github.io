import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { projects, resources, earlier, computing, education } from "../academic";
import { papers } from "../papers";
import { Heading, Intro, More, Rows } from "./Shared";
import Landscape from "./Landscape";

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
    <div className="wrap section">
      <div className="jump">
        <a href="#pennaiyar">Pennaiyar</a><a href="#cauvery">Cauvery Delta</a><a href="#vaigai">Vaigai</a>
        <a href="#resources">Atlases and software</a><a href="#projects">Other projects</a>
      </div>
      <Study id="pennaiyar" scene="river" title="Valuing water in the Pennaiyar River Basin">
        <p>What is another cubic metre of irrigation water worth to a farmer? My doctoral research compares paddy, coconut and sugarcane across seven districts in Tamil Nadu. I estimated how crop revenue changes with water use and compared that with the revenue left after other production costs.</p>
        <p>The estimates differ across crops, districts and years. Setting a charge also requires evidence on delivery costs, the volume farmers receive and what they can afford.</p>
        <h3>Water, energy and food</h3>
        <p>{projects[6].text}</p>
        <a className="text-link" href={papers[0].url}>Read the journal article <FiArrowUpRight /></a>
        <More title="Doctoral thesis"><p>{education[0].details[1].text}</p></More>
      </Study>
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
      <section className="part" id="resources" tabIndex="-1">
        <Heading>Atlases and research software</Heading>
        <Rows items={[resources[1],resources[2],resources[0]]} />
      </section>
      <section className="part" id="projects">
        <Heading>Other research projects</Heading>
        <Rows items={[...projects.slice(3,6), ...projects.slice(7)]} />
        <More title="Computing and analytics projects"><Rows items={computing} /></More>
        <More title="Earlier academic projects"><Rows items={earlier} /></More>
      </section>
    </div>
  </>;
}
