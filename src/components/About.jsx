import { Heading, Intro, More, Rows } from "./Shared";
import { education, fellowships, fieldwork, awards, service, memberships, community, skills, coursework, training } from "../academic";

export default function About() {
  return <>
    <Intro title="About me" tag="Sam Sundar Singh E">I trained as a civil engineer and studied irrigation systems in Tamil Nadu. My research now connects the way canals deliver water with the costs and choices farmers face.</Intro>
    <div className="wrap section">
      <section>
        <Heading>Education</Heading>
        <Rows items={education} />
      </section>
      <section className="part">
        <Heading>Research experience</Heading>
        <p>Junior and Senior Research Fellowships supported my doctoral research at the Indian Institute of Science.</p>
        <Rows items={fellowships} />
      </section>
      <section className="part">
        <Heading>Fieldwork and internships</Heading>
        <Rows items={fieldwork} />
      </section>
      <section className="part" id="awards" tabIndex="-1">
        <Heading>Awards and research support</Heading><Rows items={awards} />
      </section>
      <section className="part">
        <Heading>Methods and professional activities</Heading>
        <More title="Methods and technical skills">{skills.map(({label,text}) => <p key={label}><b>{label}:</b> {text}</p>)}</More>
        <More title="Professional memberships"><Rows items={memberships} /></More>
        <More title="Academic service and leadership"><Rows items={service} /></More>
        <More title="Technical diplomas and further training">
          <Rows items={training} /><h3>Online coursework · Udemy, 2025</h3>
          <ul className="bullets">{coursework.map(item => <li key={item}>{item}</li>)}</ul>
        </More>
        <More title="Community engagement"><ul className="bullets">{community.map(item => <li key={item}>{item}</li>)}</ul></More>
      </section>
      <section className="part">
        <Heading>Languages and interests</Heading>
        <p><strong>Tamil (<span lang="ta">தமிழ்</span>)</strong> is my native language. I am proficient in English and have basic knowledge of Hindi, Malayalam, Telugu and Kannada. I hold Prathamic and Parichaya qualifications in Hindi.</p>
        <p>Outside my research, I collect stamps and coins and take part in discussions on farm livelihoods and fair access to water.</p>
      </section>
    </div>
  </>;
}
