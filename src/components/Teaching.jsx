import { appointments, talks, workshops } from "../academic";
import { Heading, Intro, More, Rows } from "./Shared";

export default function Teaching() {
  return <>
    <Intro title="Teaching" tag="Undergraduate and postgraduate">
      I teach students to turn a real dataset into an answer they can explain. In my classes, students use Python, R, SQL and visualisation tools to test ideas in business, economics and public policy.
    </Intro>
    <div className="wrap section">
      <div className="jump"><a href="#appointments">Visiting faculty</a><a href="#talks">Talks and workshops</a><a href="#case">Teaching case</a></div>
      <section className="teaching-note">
        <div><h2>In the classroom</h2><p>I prepare course materials and assessments, lead practical sessions and mentor student projects. In each course, students work with real data, check their assumptions and present their findings.</p></div>
        <div><span className="kicker">Student feedback</span><strong>4.42 <small>/ 5</small></strong>Average across 462 numerical responses</div>
      </section>
      <section id="appointments" className="part"><Heading>Visiting faculty appointments</Heading>
        <Rows items={appointments} />
      </section>
      <section id="talks" className="part"><Heading>Invited talks, workshops and training</Heading>
        <Rows items={talks} />
        <More title="Workshops and policy events attended"><Rows items={workshops} /></More>
      </section>
      <section id="case" className="part"><Heading>Teaching case</Heading>
        <p>I am preparing <em>Spatiotemporal Optimisation of Pitch-Side Advertising Exposure</em> and an instructor note for submission to Ivey Publishing.</p>
      </section>
    </div>
  </>;
}
