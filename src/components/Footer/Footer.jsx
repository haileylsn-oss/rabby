// src/components/Footer.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const footerSections = [
  {
    title: "Contact Us",
    links: ["X", "GitHub", "Discord", "Email", "DeBank Hi"],
  },
  {
    title: "Download",
    links: ["Chrome", "AppStore", "Google Play"],
  },
  {
    title: "Support",
    links: ["Help Center", "Rabby Kit", "Integration Doc", "Chain Dashboard"],
  },
  {
    title: "Security & Transparency",
    links: [
      "Open Source on GitHub",
      "Audited by SlowMist",
      "Audited by Least Authority",
      "Terms of Use",
      "Privacy Policy",
    ],
  },
];

const Footer = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/wallet");
  };

  return (
    <footer className="bg-[#edf0ff] text-white py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
        {/* Logo */}
        <div className="flex flex-col items-start md:items-start gap-2">
          <img
            src="https://rabby.io/assets/images/logo-new.svg"
            alt="rabby"
            className="w-32"
          />
          <div className="text-gray-400 text-sm">
            © 2025 rabby.io All rights reserved.
          </div>
        </div>

        {/* Sections */}
        <div className="flex flex-wrap gap-10">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold text-lg mb-3 text-black">{section.title}</h3>
              <div className="flex flex-col gap-2">
                {section.links.map((link, idx) => (
                  <button
                    key={idx}
                    onClick={handleClick}
                    className="text-gray-400 hover:text-gray-700 text-sm text-left"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
