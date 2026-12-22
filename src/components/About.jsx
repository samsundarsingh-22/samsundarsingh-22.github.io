import { Heading, Intro, More, Rows } from "./Shared";
import { education, fellowships, fieldwork, awards, service, memberships, community, skills, coursework, training, forecastingWorkshop } from "../academic";

function Certificates() {
  return <section className="part" id="certificates" tabIndex="-1" aria-labelledby="certificate-heading">
    <Heading><span id="certificate-heading">Certificates and diplomas</span></Heading>
    <ul className="credentials">
      {[forecastingWorkshop, ...training].map(({title, dates, organisation, text}) =>
        <li key={title}>
          <span className="date">{dates} · {organisation}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>)}
    </ul>
    <More title="Course completion certificates · Udemy, 2025">
      <ul className="course-list">
        {coursework.map(({title, hours}) =>
          <li key={title}>{title}<span>{hours} hours</span></li>)}
      </ul>
    </More>
    <More title="Research publications and conferences">
      <ul className="bullets">
        <li><b>2026 · Roorkee Water Conclave.</b> Presented research on trade-offs between water, energy and food in agriculture at IIT Roorkee.</li>
        <li><b>2024 · NGP-DST Geo Innovation Challenge.</b> Presented a geospatial analysis of the social value of irrigation water at Anna University.</li>
        <li><b>2022 · TIFAC and IIASA.</b> Attended the International Conference on Systems Analysis for Enabling Integrated Policy Making in New Delhi.</li>
        <li><b>2019 · Soil Conservation Society of India.</b> Co-authored a poster for the 28th National Conference in Ooty on how recharge pits in red loamy soil can replenish dug wells.</li>
        <li><b>2017 · IJARIIE.</b> Received a publication certificate for our study of air-entraining admixtures in M40 grade concrete.</li>
      </ul>
    </More>
    <More title="Civil engineering workshops and internship">
      <ul className="bullets">
        <li><b>2018 · National Centre for Sustainable Coastal Management.</b> Completed an internship in Chennai as part of my master’s programme at Anna University.</li>
        <li><b>2017 · The Salem Land Survey Institute.</b> Attended a practical workshop on surveying at New Prince Shri Bhavani College of Engineering and Technology, Chennai.</li>
        <li><b>2015 · SRM University.</b> Attended a national workshop on construction management practices at Kattankulathur.</li>
      </ul>
    </More>
    <More title="Teaching, academic service and recognition">
      <ul className="bullets">
        <li><b>2025 · Kristu Jayanti Institute of Management.</b> Led a faculty development session on model evaluation and interpretation for management researchers.</li>
        <li><b>2023 · Operational Research Society of India, Karnataka.</b> Co-chaired a technical session at the 56th ORSI Annual Convention and 10th ICBAI at IISc.</li>
        <li><b>2021–2023 · Indian Institute of Science.</b> Received a certificate of appreciation for serving as Returning Officer for the Students’ Council election.</li>
        <li><b>2018 · Anna University.</b> Received a certificate of appreciation as a member of the M.E. Irrigation Water Management programme when the department received the Best Green Department award.</li>
      </ul>
    </More>
    <More title="Music, sport and school achievements">
      <ul className="bullets">
        <li><b>Drums.</b> I played the drums at Kalaivani School of Music’s fourth anniversary celebration in 2014.</li>
        <li><b>Academic proficiency.</b> I received certificates of merit in four consecutive school years, including two first-place awards.</li>
        <li><b>Public speaking.</b> I placed second in an English oratory competition.</li>
        <li><b>Kabaddi.</b> Our team finished as runners-up at the annual school sports meet.</li>
        <li><b>Community service.</b> Global Cancer Concern India recognised my contribution to its cancer awareness and relief programme.</li>
      </ul>
    </More>
  </section>;
}

export default function About() {
  return <>
    <Intro title="About me" tag="Sam Sundar Singh E">I trained as a civil engineer and studied irrigation systems in Tamil Nadu. My research now connects the way canals deliver water with the costs and choices farmers face.</Intro>
    <div className="wrap section">
      <section>
        <Heading to="/about/#certificates" label="Certificates and diplomas">Education</Heading>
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
      <Certificates />
      <section className="part">
        <Heading>Methods and professional activities</Heading>
        <More title="Methods and technical skills">{skills.map(({label,text}) => <p key={label}><b>{label}:</b> {text}</p>)}</More>
        <More title="Professional memberships"><Rows items={memberships} /></More>
        <More title="Academic service and leadership"><Rows items={service} /></More>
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
