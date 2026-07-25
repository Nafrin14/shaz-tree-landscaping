import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Blog from "./components/Blog";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";


function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
         <Blog />
        <Contact />
      </main>

      <Footer />
    </>
  );
}


function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/privacy"
        element={
          <>
            <Navbar />
            <Privacy />
            <Footer />
          </>
        }
      />

      <Route
        path="/terms"
        element={
          <>
            <Navbar />
            <Terms />
            <Footer />
          </>
        }
      />

    </Routes>
  );
}


export default App;