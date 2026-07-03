import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-white text-gray-800 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
          <img
            src={process.env.PUBLIC_URL + "/Sam_IISc.jpeg"}
            alt="Sam Sundar Singh"
            className="w-32 h-32 rounded-full shadow-lg object-cover flex-shrink-0"
          />
          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-bold text-blue-900 mb-1">About Me</h1>
            <p className="text-lg text-gray-600">
              PhD Candidate, Department of Management Studies, IISc Bangalore
            </p>
            <p className="text-gray-500">2020 – Expected June 2026</p>
          </div>
        </div>

        <div className="space-y-5 text-lg leading-relaxed text-gray-700">
          <p>
            I am a PhD Research Scholar at the Indian Institute of Science (IISc), Bengaluru, with
            research and teaching experience in environmental economics, agricultural economics, water
            resources management, sustainability policy, quantitative methods, GIS, and applied data
            analytics. My research examines irrigation water valuation, agricultural resource allocation,
            Water–Energy–Food nexus interactions, and irrigation pricing.
          </p>
          <p>
            My dissertation, <em>"Economic Valuation of Irrigation Water and Water–Energy–Food Nexus
            Analysis Using Production Function Approaches: Evidence from the Pennaiyar River Basin,
            India,"</em> is supervised by Prof. Parthasarathy Ramachandran. I apply production-function
            estimation, residual value methods, fixed effects, instrumental variables, and dynamic panel
            models to district-level data from the Pennaiyar River Basin, Tamil Nadu.
          </p>
          <p>
            Alongside my doctoral work, I have taught undergraduate and postgraduate students in public
            policy, statistics, data analytics, R, Python, SQL, data visualisation, machine learning, and
            research-oriented computing at several institutions in Bengaluru.
          </p>
        </div>

        {/* Education */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Education</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-600 pl-4">
              <p className="font-semibold text-gray-900">PhD in Management Studies</p>
              <p className="text-gray-600">Indian Institute of Science (IISc), Bengaluru · 2020 – Expected June 2026</p>
              <p className="text-gray-600">Specialisation: Environmental and Agricultural Economics</p>
            </div>
            <div className="border-l-4 border-blue-600 pl-4">
              <p className="font-semibold text-gray-900">M.E. in Irrigation Water Management</p>
              <p className="text-gray-600">Anna University (CEG), Chennai · 2017 – 2019</p>
            </div>
            <div className="border-l-4 border-blue-600 pl-4">
              <p className="font-semibold text-gray-900">B.E. in Civil Engineering</p>
              <p className="text-gray-600">Anna University (NPSB), Chennai · 2013 – 2017</p>
            </div>
          </div>
        </div>

        {/* Research interests / Teaching */}
        <div className="grid sm:grid-cols-2 gap-4 mt-10">
          <div className="border border-blue-100 rounded-lg p-4 bg-blue-50/50">
            <h2 className="font-semibold text-blue-900 mb-1">Research Interests</h2>
            <p className="text-gray-700">
              Environmental &amp; Resource Economics · Agricultural Economics · Irrigation Water Valuation
              · Water Pricing · Water–Energy–Food Nexus · Applied Econometrics · GIS &amp; Remote Sensing
            </p>
          </div>
          <div className="border border-blue-100 rounded-lg p-4 bg-blue-50/50">
            <h2 className="font-semibold text-blue-900 mb-1">Teaching</h2>
            <p className="text-gray-700">
              Statistics for AI · Applied Python &amp; R · Data Analytics · Econometrics · Machine Learning
              Foundations · NLP · GIS · Public Policy
            </p>
          </div>
        </div>

        {/* Technical Skills */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Technical Skills</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Programming &amp; Analysis</h3>
              <p className="text-gray-700">Python, R, Stata, SQL</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Geospatial &amp; Visualisation</h3>
              <p className="text-gray-700">QGIS, ArcGIS, Google Earth Engine, Power BI</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Research Workflow</h3>
              <p className="text-gray-700">LaTeX, econometric modelling, reproducible data workflows</p>
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Languages</h2>
          <p className="text-gray-700">
            English (C2) · Tamil (C2, mother tongue) · Hindi (A2) · Malayalam (A2) · Telugu (A2) · Kannada (A2)
          </p>
        </div>

        {/* Professional Memberships */}
        <div className="mt-10 mb-4">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Professional Memberships</h2>
          <ul className="space-y-2 text-gray-700 list-disc list-inside">
            <li>Member, European Association of Environmental and Resource Economists (EAERE) · 2025–2027</li>
            <li>Affiliate Member, Institute of Analytics (IoA), United Kingdom · 2025–2026</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
