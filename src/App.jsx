import React from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/LandingPage/Hero.jsx";
import Sect2 from "./components/LandingPage/Sect2.jsx";
import Sect3  from "./components/LandingPage/Sect3.jsx";
import Sect4  from "./components/LandingPage/Sect4.jsx";
import Sect5  from "./components/LandingPage/Sect5.jsx";
import Footer from "./components/Footer.jsx";
import "./index.css";


const App = () => {
  return (
	<>
    <div id="scroll-container" className="h-screen overflow-y-scroll snap-y snap-mandatory">
      <section className="section snap-start min-h-screen bg-blue-600">
        <Hero />
      </section>

      <section className="section snap-start min-h-screen bg-amber-400">
        <Sect2 />
      </section>

      <section className="section snap-start min-h-screen">
        <Sect3 />
      </section>

      <section className="section snap-start min-h-screen bg-fuchsia-900">
        <Sect4 />
      </section>
	   <section className="section snap-start min-h-screen bg-indigo-900">
        <Sect5 />
      </section>
    </div>
      <section className="" >
        <Footer />
      </section>
	</>
  );
};

export default App;
