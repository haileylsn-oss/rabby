// src/components/ContactUs.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const contactLinks = [
  { name: "X", icon: "https://rabby.io/assets/contact/x-new.svg" },
  { name: "Discord", icon: "https://rabby.io/assets/contact/discord-new.svg" },
  { name: "GitHub", icon: "https://rabby.io/assets/contact/github-new.svg" },
  { name: "Email", icon: "https://rabby.io/assets/contact/email.svg" },
  { name: "DeBank", icon: "https://rabby.io/assets/contact/debank.svg" },
];

const ContactUs = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/wallet");
  };

  return (
    <div className="py-10 px-4mx-auto text-center bg-[#edf0ff]">
      <h2 className="text-2xl font-bold mb-8">Find Us Here</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {contactLinks.map((contact, index) => (
          <div
            key={index}
            onClick={handleClick}
            className="cursor-pointer transition transform hover:scale-110"
          >
            <img
              src={contact.icon}
              alt={contact.name}
              width={64}
              height={64}
              className="mx-auto"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactUs;
