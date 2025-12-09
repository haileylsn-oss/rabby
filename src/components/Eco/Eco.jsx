import React from "react";
import { Link } from "react-router-dom";

const cards = [
  {
    img: "https://static-assets.rabby.io/files/80a81992-2394-4405-81be-afce56c4ba93.png",
    video: "https://static-assets.rabby.io/files/9e4554df-f8f4-4705-be93-7949fcf4bb7b.mp4",
  },
  {
    img: "https://static-assets.rabby.io/files/042b7d5b-926a-43ec-80b1-6dc5186bc016.png",
    video: "https://static-assets.rabby.io/files/b33e469f-7aec-479f-b647-803a1ce7f2e3.mp4",
  },
  {
    img: "https://static-assets.rabby.io/files/0feab942-cccf-4034-a652-3d478339b0bb.png",
    video: "https://static-assets.rabby.io/files/fcf778ce-d1a6-4e1a-bb0a-d4b6237f20ab.mp4",
  },
  {
    img: "https://static-assets.rabby.io/files/47cf47d9-ca2e-46d5-862b-cf3602f2492d.png",
    video: "https://static-assets.rabby.io/files/63144c29-f832-4939-b195-71fb75522a1f.mp4",
  },
  {
    img: "https://static-assets.rabby.io/files/6704ff3a-0733-4c2d-9c0d-cc6c708a34f2.png",
    video: "https://static-assets.rabby.io/files/21a32b98-ffd4-46c5-a7aa-4ab1f08175f2.mp4",
  },
];

const Eco = () => {
  return (
    <div className="w-full bg-[#edf0ff] overflow-hidden py-12">
      <div className="flex gap-6 animate-scroll hover:pause-scroll whitespace-nowrap">
        
        {[...cards, ...cards].map((card, i) => (
          <Link
            to="/wallet"
            key={i}
            className="min-w-[260px] h-[350px] bg-[#1d1f27] rounded-2xl overflow-hidden shadow-xl border border-gray-700 block"
          >
            <video
              src={card.video}
              autoPlay
              loop
              muted
              playsInline
              disablePictureInPicture
              className="w-full h-full object-cover"
            />
          </Link>
        ))}

      </div>
    </div>
  );
};

export default Eco;
