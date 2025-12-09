import React from "react";
import { Link } from "react-router-dom";

const chains = [
  "https://static.debank.com/image/chain/logo_url/abs/c59200aadc06c79d7c061cfedca85c38.png",
  "https://static.debank.com/image/chain/logo_url/astar/398c7e0014bdada3d818367a7273fabe.png",
  "https://static.debank.com/image/chain/logo_url/bera/89db55160bb8bbb19464cabf17e465bc.png",
  "https://static.debank.com/image/chain/logo_url/bob/4e0029be99877775664327213a8da60e.png",
  "https://static.debank.com/image/chain/logo_url/canto/47574ef619e057d2c6bbce1caba57fb6.png",
  "https://static.debank.com/image/chain/logo_url/core/ccc02f660e5dd410b23ca3250ae7c060.png",
  "https://static.debank.com/image/chain/logo_url/cyber/3a3c0c5da5fa8876c8c338afae0db478.png",
  "https://static.debank.com/image/chain/logo_url/duck/b0b13c10586f03bcfc12358c48a22c95.png",
  "https://static.debank.com/image/chain/logo_url/flr/9ee03d5d7036ad9024e81d55596bb4dc.png",
  "https://static.debank.com/image/chain/logo_url/goat/b324eea675692ec1c99a83e415386ed0.png",
  "https://static.debank.com/image/chain/logo_url/hyper/0b3e288cfe418e9ce69eef4c96374583.png",
  "https://static.debank.com/image/chain/logo_url/klay/4182ee077031d843a57e42746c30c072.png",
  "https://static.debank.com/image/chain/logo_url/lens/d41e14ba300d526518fb8ad20714685b.png",
  "https://static.debank.com/image/chain/logo_url/mnt/0af11a52431d60ded59655c7ca7e1475.png",
  "https://static.debank.com/image/chain/logo_url/mode/466e6e12f4fd827f8f497cceb0601a5e.png",
  "https://static.debank.com/image/chain/logo_url/morph/2b5255a6c3a36d4b39e1dea02aa2f097.png",
];

const ChainsRow = () => {
  return (
    <div className="w-full overflow-hidden bg-[#edf0ff]">
        <Link to={'/wallet'} >
         <div className="flex gap-6 animate-scroll whitespace-nowrap">
        {[...chains, ...chains].map((src, i) => (
          <img
            key={i}
            src={src}
            className="w-5 h-12 object-contain rounded-xl"
          />
        ))}
      </div> 
        </Link>
    
    </div>
  );
};

export default ChainsRow;
