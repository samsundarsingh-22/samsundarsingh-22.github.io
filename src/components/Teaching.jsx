import React from "react";

const positions = [
  {
    period: "2024–Present",
    role: "Subject Matter Expert",
    place: "Independent / Institutional Engagements · Bengaluru",
    detail:
      "Delivered lectures and workshops on Numerical Methods, Artificial Intelligence, Machine Learning, Python, R, Deep Learning, Applied Probability, Regression & Time Series, and Econometrics.",
  },
  {
    period: "Nov 2025",
    role: "FDP Resource Person",
    place: "Kristu Jayanti Institute of Management · Bengaluru",
    detail:
      "Delivered a Faculty Development Programme session on Model Evaluation and Interpretation for Research Insights, as part of an FDP on Machine Learning Using Python for Management Researchers.",
  },
  {
    period: "2025–2026",
    role: "Visiting Faculty – BCA",
    place: "ASC Degree College · Bengaluru",
    detail: "Taught Data Wrangling and Feature Engineering using applied datasets, data-cleaning workflows, and model-ready data preparation.",
  },
  {
    period: "2024–2025",
    role: "Visiting Faculty – B.Com Analytics",
    place: "St. Joseph's College of Commerce (SJCC) · Bengaluru",
    detail: "Data Mining using R · Data Visualisation using Power BI · Python Programming for Analytics · R Programming for Analytics · Database Management Systems with SQL.",
  },
  {
    period: "2024–2025",
    role: "Visiting Faculty – MBA",
    place: "Kristu Jayanti University (KJU) · Bengaluru",
    detail: "Taught Natural Language Processing (NLP), including text preprocessing, classification, model evaluation, and interpretation.",
  },
  {
    period: "2024–2025",
    role: "Visiting Faculty – B.Com Analytics",
    place: "Jain School of Commerce · Bengaluru",
    detail: "Business Variable Analytics · Data Visualisation using Power BI · Big Data.",
  },
  {
    period: "2024–2025",
    role: "Visiting Faculty – B.Sc. Data Science and Analytics",
    place: "Jain School of Sciences · Bengaluru",
    detail: "Taught NoSQL Systems, including database design, document models, and data-retrieval methods.",
  },
  {
    period: "2024–2025",
    role: "Visiting Faculty – BA Economics and Public Policy",
    place: "Jain School of Humanities and Social Sciences · Bengaluru",
    detail: "Taught Policy Formulation, Implementation, and Evaluation, with emphasis on policy design, monitoring, and evidence-based assessment.",
  },
  {
    period: "2024–2025",
    role: "Visiting Faculty – BCA",
    place: "Akshaya College · Puttur, Karnataka",
    detail: "Taught Advanced Data Analytics, Probability, and Machine Learning Foundations.",
  },
  {
    period: "May 2024",
    role: "Workshop Instructor",
    place: "Akshaya College · Puttur, Karnataka",
    detail: "Conducted a hands-on undergraduate workshop: Introduction to Python.",
  },
  {
    period: "Mar 2023",
    role: "Guest Speaker",
    place: "Sri Sairam Engineering College · Chennai, Tamil Nadu",
    detail: "Delivered an invited lecture: \"Irrigation Water – A Free Good or a Commodity?\"",
  },
];

const Teaching = () => (
  <div className="min-h-screen p-6 bg-white text-gray-800">
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-900 mb-1">Teaching</h1>
      <p className="text-blue-700 font-medium mb-4">
        Environmental &amp; Resource Economics · Sustainability Education · Water &amp; Climate Policy ·
        Quantitative Methods · GIS &amp; Data Analytics
      </p>
      <p className="text-lg leading-relaxed text-gray-700">
        I have taught undergraduate and postgraduate students in public policy, statistics, data
        analytics, R, Python, SQL, data visualisation, machine learning, and research-oriented computing
        at institutions across Bengaluru. I focus on simplifying technical concepts for diverse student
        backgrounds using live examples and visual tools.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mt-8">
        <div className="border border-blue-100 rounded-lg p-4 bg-blue-50/50">
          <h2 className="font-semibold text-blue-900 mb-1">Environmental &amp; Policy Areas</h2>
          <p className="text-gray-700">
            Environmental Economics · Resource Economics · Agricultural Economics · Water Economics ·
            Sustainability Policy · Public Policy · Policy Evaluation
          </p>
        </div>
        <div className="border border-blue-100 rounded-lg p-4 bg-blue-50/50">
          <h2 className="font-semibold text-blue-900 mb-1">Research &amp; Quantitative Areas</h2>
          <p className="text-gray-700">
            Quantitative Methods · Statistics · Regression Analysis · Research Methods · Data Analytics ·
            Econometrics
          </p>
        </div>
        <div className="border border-blue-100 rounded-lg p-4 bg-blue-50/50">
          <h2 className="font-semibold text-blue-900 mb-1">Programming &amp; Data Areas</h2>
          <p className="text-gray-700">
            R Programming · Python for Analytics · Data Mining · Data Wrangling · GIS · SQL · NoSQL
            Systems · Power BI · Machine Learning Foundations
          </p>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold text-blue-900 mb-3">Teaching Approach</h2>
        <p className="text-gray-700 leading-relaxed">
          I prepare standard learning materials for every assigned course, including lecture
          presentations, study materials, programming code, case studies, practical exercises, and
          structured datasets. These materials support classroom teaching, computer practicals,
          independent learning, and assessment preparation — helping students from diverse academic
          backgrounds build applied, hands-on skills.
        </p>
      </div>

      <div className="mt-10 mb-4">
        <h2 className="text-2xl font-bold text-blue-900 mb-4">Teaching Experience</h2>
        <div className="space-y-5">
          {positions.map((p, i) => (
            <div key={i} className="border-l-4 border-blue-600 pl-4">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-semibold text-gray-900">{p.role}</span>
                <span className="text-gray-500 text-sm">{p.period}</span>
              </div>
              <p className="text-gray-600">{p.place}</p>
              <p className="text-gray-700">{p.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Teaching;
