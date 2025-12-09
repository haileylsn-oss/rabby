// src/components/Progress.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const downloadData = [
  {
    category: "Extension",
    icon: "https://rabby.io/assets/download/extension-new.svg",
    items: [
      { name: "Chrome", icon: "https://rabby.io/assets/images/chrome-new.svg" },
      { name: "Brave", icon: "https://rabby.io/assets/images/brave.svg" },
      { name: "Edge", icon: "https://rabby.io/assets/images/edge-new.svg" },
    ],
  },
  {
    category: "Mobile",
    icon: "https://rabby.io/assets/download/mobile-2.svg",
    items: [
      { name: "AppStore", icon: "https://rabby.io/assets/download/app-store-origin.svg" },
      { name: "Google Play", icon: "https://rabby.io/assets/download/google-play-origin.svg" },
    ],
  },
  {
    category: "Desktop",
    icon: "https://rabby.io/assets/download/desktop-2.svg",
    items: [
      { name: "macOS", icon: "https://rabby.io/assets/download/apple-origin.svg" },
      { name: "Windows", icon: "https://rabby.io/assets/download/windows-origin.svg" },
    ],
  },
];


const comments = [
  {
    avatar: "https://static-assets.debank.com/files/a09c8b29-a35c-4dca-8708-3b5a75d1ef1a.jpg",
    name: "Zach Rynes | CLG",
    handle: "@ChainLinkGod",
    verified: true,
    content:
      "MetaMask is the Internet Explorer of Web3, garbage software. To say using @Rabby_io is a night and day difference would be the understatement of the century.",
  },
  {
    avatar: "https://static-assets.debank.com/files/65f8d112-d0ef-4e3f-a8a9-1825c1712947.jpg",
    name: "Aylo",
    handle: "@alpha_pls",
    verified: true,
    content:
      "Random reminder that everyone should be using @Rabby_io. The wallet simulates and shows you what will happen after you sign any transaction, which is essential if you interact with apps every day. Just saved me from signing a malicious transaction & having my wallet drained.",
  },
  {
    avatar: "https://static-assets.debank.com/files/441491eb-e498-4127-ae8d-472de7a35d75.jpg",
    name: "aibra.🐻⛓️",
    handle: "@aibra",
    verified: true,
    content:
      "Holy shit.. @Ledger nano X + @Rabby_io Mobile APP is DOPE AF. Signing txn on the go with ease, where has this been all my life",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Maxwell",
    handle: "@max_codes",
    verified: false,
    content: "Rabby.io just saved me hours of manual transaction checking. Amazing UX!",
  },
  {
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Elena",
    handle: "@cryptoqueen",
    verified: true,
    content: "I switched from MetaMask to Rabby and the difference is night and day.",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
    name: "Jordan",
    handle: "@blockchainbro",
    verified: false,
    content: "Finally a wallet that explains what transactions actually do. Kudos!",
  },
  {
    avatar: "https://randomuser.me/api/portraits/women/22.jpg",
    name: "Sofia",
    handle: "@web3wizard",
    verified: true,
    content: "Rabby’s transaction simulation feature is a total lifesaver.",
  },
];

const Progress = () => {

   const navigate = useNavigate();

  const handleClick = () => {
    navigate("/wallet");
  };


  return (
    <>
      {/* Header Section */}
      <section className="py-6 flex flex-col items-center gap-4 bg-[#edf0ff]">
        <img
          className="w-6 h-6 sm:w-8 sm:h-8"
          src="https://rabby.io/assets/images/twitter.svg"
          alt="twitter"
        />
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
          Chosen, Used, Recommended — Across Web3
        </h2>
      </section>

      {/* Comments Section */}
      <div className="w-full p-6 bg-[#edf0ff] text-white">
        <h2 className="text-2xl font-bold mb-4 text-gray-500">User Comments</h2>

        {/* Horizontal scrolling container with animation */}
        <div className="overflow-hidden relative">
          <div className="flex animate-scroll gap-4">
            {comments.map((comment, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-80 p-4 bg-gray-800 rounded-xl shadow-md"
              >
                <div className="flex items-center mb-3">
                  <img
                    src={comment.avatar}
                    alt={comment.name}
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <div className="flex items-center gap-1 font-semibold">
                      {comment.name}
                      {comment.verified && (
                        <img
                          src="/assets/images/IconVerify.svg"
                          alt="verified"
                          className="w-4 h-4"
                        />
                      )}
                    </div>
                    <div className="text-gray-400 text-sm">{comment.handle}</div>
                  </div>
                </div>
                <p className="text-gray-100 text-sm">{comment.content}</p>
              </div>
            ))}
            {/* Duplicate comments for infinite scroll feel */}
            {comments.map((comment, index) => (
              <div
                key={`dup-${index}`}
                className="flex-shrink-0 w-80 p-4 bg-gray-800 rounded-xl shadow-md"
              >
                <div className="flex items-center mb-3">
                  <img
                    src={comment.avatar}
                    alt={comment.name}
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <div className="flex items-center gap-1 font-semibold">
                      {comment.name}
                      {comment.verified && (
                        <img
                          src="/assets/images/IconVerify.svg"
                          alt="verified"
                          className="w-4 h-4"
                        />
                      )}
                    </div>
                    <div className="text-gray-400 text-sm">{comment.handle}</div>
                  </div>
                </div>
                <p className="text-gray-100 text-sm">{comment.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tailwind custom animation */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          display: flex;
          animation: scroll 2s linear infinite;
        }
      `}</style>


       <div className="py-10 px-4  mx-auto bg-[#4c65ff] m-auto flex justify-center flex-col">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-white">
        Get Started with Rabby Wallet
      </h2>

      <div className="flex flex-col justify-center m-auto gap-10 ">
        {downloadData.map((section, idx) => (
          <div key={idx} className="bg-gray-100 p-2 rounded-lg ">
            {/* Section Header */}
            <div className="flex items-center gap-2 mb-4 text-lg bg-gray-100 font-semibold">
              <img src={section.icon} alt={section.category} className="w-6 h-6" />
              {section.category}
            </div>

            {/* Section Items */}
            <div className="flex flex-wrap gap-4">
              {section.items.map((item, index) => (
                <div
                  key={index}
                  onClick={handleClick}
                  className="flex flex-col items-center justify-center gap-2 p-4 bg-gray-100 rounded-lg  cursor-pointer transition"
                >
                  <img src={item.icon} alt={item.name} className="w-10 h-10" />
                  <div className="font-medium">{item.name}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default Progress;
