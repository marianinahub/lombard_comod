import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
import Services from "./components/services/Services";
import Calculator from "./components/calculator/Calculator";
import About from "./components/about/About";
import Reviews from "./components/reviews/Reviews";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import Shop from "./components/shop/Shop";
import ProductPage from "./components/pages/ProductPage";
import AddProduct from "./components/shop/AddProduct";
import ScrollTop from "./components/scrollTop/ScrollTop";
import FestiveExperience from "./components/festive/FestiveExperience";
import "./styles/professional.css";

function Home() {

  return (

    <main>

      {/* HERO */}

      <Hero />

      {/* CALCULATOR */}

      <Calculator />

      {/* SHOP */}

      <Shop />

      {/* SERVICES */}

      <Services />

      {/* ABOUT */}

      <About />

      {/* REVIEWS */}

      <Reviews />

      {/* CONTACT */}

      <Contact />

    </main>

  );

}

function RouteScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname === "/" && !hash) {
      window.history.scrollRestoration = "manual";
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {

  return (

    <>

      <FestiveExperience />

      <RouteScrollManager />

      <Header />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/product/:id"
          element={<ProductPage />}
        />

        <Route
          path="/admin/add-product"
          element={<AddProduct />}
        />

      </Routes>

      <Footer />

      <ScrollTop />

    </>

  );

}
