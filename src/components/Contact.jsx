import React from "react";
import { FaEnvelope, FaLinkedin, FaPhoneAlt, FaMapMarkerAlt, FaOrcid } from "react-icons/fa";

function Contact() {
  return (
    <div className="min-h-screen bg-white text-gray-800 p-6">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-blue-900 mb-6">Contact</h1>
        <div className="space-y-3 text-lg">
          <p className="flex items-center justify-center gap-2 text-gray-700">
            <FaEnvelope className="text-blue-700" />
            <a href="mailto:samsundar@iisc.ac.in" className="hover:text-blue-700 hover:underline">
              samsundar@iisc.ac.in
            </a>
          </p>
          <p className="flex items-center justify-center gap-2 text-gray-700">
            <FaEnvelope className="text-blue-700" />
            <a href="mailto:enoch.sam444@gmail.com" className="hover:text-blue-700 hover:underline">
              enoch.sam444@gmail.com
            </a>
          </p>
          <p className="flex items-center justify-center gap-2 text-gray-700">
            <FaPhoneAlt className="text-blue-700" />
            <a href="tel:+918056706913" className="hover:text-blue-700 hover:underline">
              +91-8056706913
            </a>
          </p>
          <p className="flex items-center justify-center gap-2 text-gray-700">
            <FaMapMarkerAlt className="text-blue-700" />
            Bengaluru, India
          </p>
          <p className="flex items-center justify-center gap-2 text-gray-700 pt-2">
            <FaLinkedin className="text-blue-700" />
            <a
              href="https://www.linkedin.com/in/sam-sundar-singh-e/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700 hover:underline"
            >
              LinkedIn
            </a>
          </p>
          <p className="flex items-center justify-center gap-2 text-gray-700">
            <FaOrcid className="text-blue-700" />
            <a
              href="https://orcid.org/0009-0001-1051-6815"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700 hover:underline"
            >
              ORCID: 0009-0001-1051-6815
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Contact;