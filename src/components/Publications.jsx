import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { papers } from "../papers";
import { Heading, Intro, More, Rows } from "./Shared";
import { conferences, participation } from "../academic";

export function PaperList({ items }) {
  return <ul className="papers">
    {items.map(({title, authors, year, journal, status, url, link, note}) =>
      <li key={title}>
        <div className="paper-meta">{year && <span>{year}</span>}<span>{status === "Working papers" ? "Working paper" : status}</span></div>
        <div>
          <h3>{url ? <a href={url} target="_blank" rel="noreferrer">{title} <FiArrowUpRight /></a> : title}</h3>
          {authors && <p>{authors}</p>}
          {journal && <p><em>{journal}</em></p>}
          {note && <p className="note">{note}</p>}
          {link && <a className="text-link" href={url} target="_blank" rel="noreferrer">{link}</a>}
        </div>
      </li>)}
  </ul>;
}

const groups = ["Published", "Under review", "Submitted", "Book chapter", "Working papers"];
export default function Publications() {
  const [filter, setFilter] = useState("All");
  return <>
    <Intro title="Publications" tag="Writing and presentations">My work examines how water is valued, how irrigation is financed and how farmers respond to uncertain deliveries.</Intro>
    <div className="wrap section">
      <div className="filters" role="group" aria-label="Filter publications">
        {["All", ...groups].map(group =>
          <button key={group} onClick={() => setFilter(group)} aria-pressed={filter === group}>{group}</button>)}
      </div>
      <div aria-live="polite">
        <PaperList items={groups.flatMap(group => papers.filter(p => p.status === group && (filter === "All" || filter === group)))} />
      </div>
      <section id="conferences" className="part"><Heading>Conference presentations</Heading>
        <Rows items={conferences} />
        <More title="Conference participation"><Rows items={participation} /></More>
      </section>
      <section className="part"><Heading>Journal peer review</Heading>
        <p>In 2025 I reviewed a manuscript for <em>Environmental and Resource Economics</em>.</p>
      </section>
    </div>
  </>;
}
