import { NavLink } from "react-router-dom";

const Hero= () => {
  return (
    <>
    <header className="w-full bg-[#edf0ff] text-white px-6 py-4">
      {/* NAVBAR */}
      <div className="flex justify-between items-center">
        {/* Left */}
        <div className="flex items-center gap-6">
          <NavLink to="/wallet">
            <img
              src="https://rabby.io/assets/images/logo-new.svg"
              alt="Rabby"
              className="w-28"
            />
          </NavLink>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-6 text-sm text-gray-600 bn vc6">
            <li><NavLink to="/wallet">Contact Us</NavLink></li>
            <li><NavLink to="/wallet">Help Center</NavLink></li>
            <li><NavLink to="/wallet">Rabby Kit</NavLink></li>
            <li><NavLink to="/wallet">Integration Doc</NavLink></li>
          </ul>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <NavLink
            to="/wallet"
            className=" md:block bg-blue-600 px-3 py-1 rounded text-sm text-white font-semibold"
          >
            Connect Wallet
          </NavLink>

          {/* Mobile Menu Icon */}
          <NavLink to="/wallet" className="md:hidden">
            <img src="https://rabby.io/assets/images/menu.svg" className="w-7" />
          </NavLink>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="flex flex-col items-center text-center mt-10">
        <img
          src="https://rabby.io/assets/logos/symbol-new.svg"
          alt="Rabby"
          className="w-20 mb-6"
        />

        <img
          src="https://rabby.io/assets/images/slogon.svg"
          alt="slogan"
          className="w-64 md:w-80 mb-6"
        />

        {/* Download for iOS */}
        <NavLink
          to="/wallet"
          className="bg-white text-black px-5 py-3 rounded-xl flex items-center gap-3 shadow-md"
        >
          <img
            src="https://rabby.io/assets/download/apple-store-blue.svg"
            alt="iOS"
            className="w-6"
          />
          <span>Download for iOS</span>
        </NavLink>

        <p className="mt-4 text-sm text-gray-600">
          Also available on other browsers and devices
        </p>

        {/* Download icons */}
        <div className="flex gap-4 mt-4   flex-wrap justify-center">
          {[
            "https://rabby.io/assets/download/chrome.svg",
            "https://rabby.io/assets/download/brave.svg",
            "https://rabby.io/assets/download/edge.svg",
            "https://rabby.io/assets/download/google-play.svg",
            "https://rabby.io/assets/download/apple-new.svg",
            "https://rabby.io/assets/download/windows-new.svg",
          ].map((icon, index) => (
            <NavLink
              key={index}
              to="/wallet"
              className="p-3 bg-[#edf0ff]rounded-xl bg-[#edf0ff] transition"
            >
              <img src={icon} className="w-6" />
            </NavLink>
          ))}
        </div>
      </div>
    </header>
    
     <div className="w-full text-center py-10 bg-[#edf0ff] ">
      <h2 className="text-[15px] md:text-4xl font-bold text-gray-600">
        Simple, Fast, Secure, Everything On-Chain
      </h2>
    </div>
    
    </>
  );
};

export default Hero;
