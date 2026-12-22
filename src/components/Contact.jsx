import { FiMail, FiMapPin } from "react-icons/fi";
import { Download, Intro, Profiles, SocialLinks } from "./Shared";

export default function Contact() {
  return <>
    <Intro tag="Sam Sundar Singh E" title="Contact">I welcome questions about my research, opportunities to collaborate and invitations to teach or speak.</Intro>
    <div className="wrap section contact">
      <section>
        <h2>Get in touch</h2>
        <p>Department of Management Studies<br />Indian Institute of Science</p>
        <p><FiMapPin /> Bengaluru, India</p>
        {["samsundar@iisc.ac.in","enoch.sam444@gmail.com"].map(email =>
          <a className="text-link" key={email} href={"mailto:"+email}><FiMail /> {email}</a>)}
        <Download />
      </section>
      <section><h2>Academic profiles</h2><Profiles /></section>
    </div>
    <SocialLinks />
  </>;
}
