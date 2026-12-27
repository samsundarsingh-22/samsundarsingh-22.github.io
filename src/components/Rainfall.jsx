import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

// Table 4, Singh & Ramachandran (2026), Agricultural Water Management 333.
// Use the published basin series rather than recomputing it from rounded values.
const years = ["2017–18", "2018–19", "2019–20", "2020–21", "2021–22"];
const rainfall = {
  "Basin average": [1044, 1078, 1011, 821, 1120],
  Cuddalore: [1032, 1145, 998, 810, 1179],
  Dharmapuri: [1004, 987, 1012, 789, 1044],
  Krishnagiri: [1076, 1110, 1030, 856, 1121],
  Salem: [1018, 1029, 987, 808, 1099],
  Thiruvannamalai: [1056, 1074, 1010, 823, 1132],
  Vellore: [1098, 1102, 1045, 841, 1150],
  Villupuram: [1024, 1088, 999, 832, 1116],
};

export default function Rainfall({ source }) {
  const [area, setArea] = useState("Basin average");
  const values = rainfall[area];
  const driest = Math.min(...values);
  return <figure className="rainfall" aria-labelledby="rain-title">
    <div className="rain-plot">
      <h3 id="rain-title">Annual rainfall in the Pennaiyar basin</h3>
      <div className="rain-controls">
        <label>
          <select aria-label="Rainfall by district" value={area} onChange={e => setArea(e.target.value)}>
            {Object.keys(rainfall).map(name => <option key={name}>{name}</option>)}
          </select>
          <FiChevronDown aria-hidden="true" />
        </label>
        <span>Millimetres</span>
      </div>
      <ul className="rain-bars" aria-label={area + " rainfall in millimetres"}>
        {values.map((mm, i) => <li key={years[i]}>
          <span>{years[i]}</span>
          <span className="rain-track" aria-hidden="true">
            <span className={mm === driest ? "driest" : ""} style={{width: (mm / 1200 * 100) + "%"}} />
          </span>
          <strong>{mm.toLocaleString("en-IN")}</strong>
        </li>)}
      </ul>
      <p aria-live="polite" aria-atomic="true">
        All seven districts had their driest year in 2020–21.
        {" "}{area === "Basin average" ? "The basin averaged" : area + " recorded"} <strong>{driest} mm</strong> that year.
      </p>
    </div>
    <figcaption>Source: <a href={source}>Singh &amp; Ramachandran (2026), Table 4</a>.</figcaption>
  </figure>;
}
