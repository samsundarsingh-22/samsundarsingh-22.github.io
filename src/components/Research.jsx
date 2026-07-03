import React from "react";

const publications = [
  {
    status: "Published",
    title:
      "Economic Valuation of Irrigation Water Using Production Functions: A Case Study from the Pennaiyar River Basin, Tamil Nadu, India",
    venue: "Agricultural Water Management (Elsevier), 2026",
    detail: "DOI: 10.1016/j.agwat.2026.110521",
    link: "https://doi.org/10.1016/j.agwat.2026.110521",
  },
  {
    status: "Under Review",
    title: "Governance Transitions in Irrigation Water Pricing: Global Valuation Approaches and Policy Implications for India",
    venue: "Agricultural Water Management",
    detail: "Manuscript No.: AGWAT-D-26-01724",
  },
  {
    status: "Under Consideration",
    title:
      "A Hybrid Volumetric Tariff for Canal Irrigation: Integrating Cost Recovery, Collection Efficiency, and Affordability in the Sathanur Reservoir Command, India",
    venue: "Water Resources Management",
    detail: "Manuscript No.: WARM-D-26-02118",
  },
  {
    status: "In Preparation",
    title:
      "Water–Energy–Food Nexus Trade-offs in Irrigated Agriculture: A Cobb–Douglas Fixed-Effects Instrumental Variable Framework",
    venue: "Target journal: Environmental and Resource Economics",
  },
  {
    status: "In Preparation",
    title: "Water Mispricing under Environmental Scarcity: Evidence from Irrigated Agriculture in South India",
    venue: "Target journal: Journal of Environmental Economics and Management",
  },
];

const conferences = [
  {
    year: "2026",
    title: "Irrigation Water Valuation: A Review of Global Approaches and Implications for India",
    venue: "WCERE 2026 – 7th World Congress of Environmental and Resource Economists, Carcavelos–Cascais, Portugal",
  },
  {
    year: "2026",
    title: "Quantifying Water–Energy–Food Nexus Trade-offs in Agriculture: A Cobb-Douglas Dynamic Panel Approach",
    venue: "Roorkee Water Conclave (RWC) 2026, IIT Roorkee (co-authored with Dr. Parthasarathy Ramachandran)",
  },
  {
    year: "2024",
    title: "Determining the Economic Value of Irrigation Water in the Pennaiyar River Basin, Tamil Nadu, India: The Cobb–Douglas Residual Value Method",
    venue: "XI Conference of the Spanish-Portuguese Association of Natural and Environmental Resource Economists (AERNA), Nova School of Business and Economics, Portugal",
  },
  {
    year: "2022",
    title: "International Conference on Systems Analysis for Enabling Integrated Policy Making",
    venue: "TIFAC & IIASA, Scope Convention Centre, New Delhi",
  },
  {
    year: "2019",
    title: "Farmers' Friendly Soil and Water Conservation Technologies for Mitigating Climate Change Impact",
    venue: "28th National Conference of Soil Conservation Society of India, New Delhi",
  },
];

const grants = [
  {
    year: "2024",
    title: "GeoInnovate for a Sustainable Nation: Geoinnovation Challenge Program",
    detail:
      "Funded by the Department of Science & Technology, India. Selected in the Top 25 nationally for: Assessing the Social Value of Irrigation Water through Geospatial Analysis: A Multi-dimensional Approach.",
  },
  {
    year: "2024",
    title: "Travel Grant Awardee, XI AERNA Conference 2024",
    detail: "Nova School of Business and Economics, Carcavelos, Portugal.",
  },
  {
    year: "2019",
    title: "Think Blue Contest – 1st Runner-up",
    detail: "WET IC · L&T Construction, Chennai. Paper presentation on sustainable water management, World Water Day 2019.",
  },
];

const Research = () => (
  <div className="min-h-screen p-6 bg-white text-gray-800">
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-900 mb-4">Research</h1>
      <p className="text-lg leading-relaxed text-gray-700">
        My research examines irrigation water valuation, agricultural resource allocation, Water–Energy–Food
        nexus interactions, and irrigation pricing. I apply production-function estimation, residual value
        methods, fixed effects, instrumental variables, dynamic panel models, and geospatial analysis
        (GIS, remote sensing) across river basins in India to support policy reform.
      </p>

      {/* Doctoral research */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold text-blue-900 mb-3">Doctoral Research</h2>
        <p className="text-gray-700 mb-3">
          <em>
            Economic Valuation of Irrigation Water and Water–Energy–Food Nexus Analysis Using Production
            Function Approaches: Evidence from the Pennaiyar River Basin, India
          </em>{" "}
          — supervised by Prof. Parthasarathy Ramachandran, IISc Bengaluru.
        </p>
        <ul className="list-disc list-inside space-y-1 text-gray-700">
          <li>Estimated irrigation water values across seven districts in the Pennaiyar River Basin using agricultural, hydrological, and economic data.</li>
          <li>Applied Residual Value, Cobb–Douglas, and Translog production-function approaches to estimate crop-wise and district-wise water shadow prices.</li>
          <li>Examined interactions among irrigation water, energy inputs, crop output, and agricultural productivity within a Water–Energy–Food nexus framework.</li>
          <li>Used Fixed Effects–Instrumental Variable models and dynamic panel methods to address endogeneity in resource-productivity analysis.</li>
          <li>Produced evidence relevant to volumetric pricing, affordability, cost recovery, water governance, and climate-sensitive agricultural policy.</li>
        </ul>
      </div>

      {/* Publications */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold text-blue-900 mb-3">Publications</h2>
        <div className="space-y-4">
          {publications.map((pub, i) => (
            <div key={i} className="border-l-4 border-blue-600 pl-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-wide text-blue-700 bg-blue-50 rounded px-2 py-0.5 mb-1">
                {pub.status}
              </span>
              <p className="font-semibold text-gray-900">
                {pub.link ? (
                  <a href={pub.link} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-blue-700">
                    {pub.title}
                  </a>
                ) : (
                  pub.title
                )}
              </p>
              <p className="text-gray-600">{pub.venue}</p>
              {pub.detail && <p className="text-gray-500 text-sm">{pub.detail}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Conference presentations */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold text-blue-900 mb-3">Conference Presentations</h2>
        <div className="space-y-4">
          {conferences.map((c, i) => (
            <div key={i} className="flex gap-4">
              <span className="text-blue-700 font-semibold w-14 flex-shrink-0">{c.year}</span>
              <div>
                <p className="font-semibold text-gray-900">{c.title}</p>
                <p className="text-gray-600">{c.venue}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grants & Awards */}
      <div className="mt-10 mb-4">
        <h2 className="text-2xl font-bold text-blue-900 mb-3">Research Programs, Grants &amp; Awards</h2>
        <div className="space-y-4">
          {grants.map((g, i) => (
            <div key={i} className="flex gap-4">
              <span className="text-blue-700 font-semibold w-14 flex-shrink-0">{g.year}</span>
              <div>
                <p className="font-semibold text-gray-900">{g.title}</p>
                <p className="text-gray-600">{g.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Research;
