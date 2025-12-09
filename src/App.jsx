
import Progress from "./components/Progress/Progress";
import Eco from "./components/Eco/Eco";
import ConnectorApp from "./components/Connect/ConnectorApp";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import AOS from "aos";
import "aos/dist/aos.css";
import Eco2 from "./components/Eco/Eco2";
import ChainsRow from "./components/Eco/chainrow";
import ContactUs from "./components/Footer/contact";

AOS.init({ duration: 1200 });


const App = () => {
  return (
    <>
      
          <Hero />
          <Eco/>
          {/* <Eco2/> */}
           <ChainsRow/>
            <ChainsRow/>
          <ConnectorApp/>
          <ChainsRow/>
     {/* <Footer/> */}
   
     
        <Progress />
        <ContactUs/>
        <Footer/>
  
      
    </>
  );
};

export default App;
