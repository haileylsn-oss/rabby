import React from "react";
import { Link } from "react-router-dom";

const cards = [
  {
    img: "https://static-assets.rabby.io/files/77a04411-dbc5-4197-96b8-4d2239bf6d58.png",
    video: "https://static-assets.rabby.io/files/0ed559a8-02d9-46cc-80b2-e356f941e915.mp4",
    offset: "-40px",
  },
  {
    img: "https://static-assets.rabby.io/files/1be93705-8648-465c-b02e-9416d7c39820.png",
    video: "https://static-assets.rabby.io/files/da9ddb2e-aad2-44ac-aa42-c7d1d8f18b69.mp4",
    offset: "-20px",
  },
  {
    img: "https://static-assets.rabby.io/files/f7c069f9-46e4-4968-8c31-02acc6344aca.png",
    video: "https://static-assets.rabby.io/files/bb4c22d4-761c-4e90-b48f-13cf15f74fa1.mp4",
    offset: "0px",
  },
  {
    img: "https://static-assets.rabby.io/files/32bb2ac2-060d-4cb8-8faf-24c2cd323b6b.png",
    video: "https://static-assets.rabby.io/files/ce451e2a-f573-47c4-a5c8-4fe56b0e3217.mp4",
    offset: "20px",
  },
  {
    img: "https://static-assets.rabby.io/files/64656aec-8d65-4b6c-9212-e431eb689e3b.png",
    video: "https://static-assets.rabby.io/files/d75024c2-2c63-4108-8e34-1ea1e1d33f87.mp4",
    offset: "40px",
  },
];

const Eco2 = () => {
  return (
    <div className="w-full bg-[#edf0ff] py-12 overflow-hidden">
      <div className="relative w-full flex overflow-hidden">
        {/* TRACK */}
        <div className="flex animate-eco-scroll whitespace-nowrap">
          {[...cards, ...cards].map((card, index) => (
            <Link
              to="/wallet"
              key={index}
              className="inline-flex"
              style={{
                transform: `translateY(${card.offset})`,
              }}
            >
              <div className="w-[260px] h-[350px] rounded-2xl bg-black overflow-hidden shadow-lg mx-4">
                <video
                  src={card.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  disablePictureInPicture
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Eco2;
