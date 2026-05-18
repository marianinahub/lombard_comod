import { Routes, Route } from "react-router-dom";

import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
import Services from "./components/services/Services";
import Calculator from "./components/calculator/Calculator";
import Advantages from "./components/advantages/Advantages";
import About from "./components/about/About";
import Reviews from "./components/reviews/Reviews";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import Shop from "./components/shop/Shop";
import ProductPage from "./components/pages/ProductPage";
import AddProduct from "./components/shop/AddProduct";
import ScrollTop from "./components/scrollTop/ScrollTop";

function Home() {

  return (

    <main>

      {/* HERO */}

      <Hero />

      {/* SERVICES */}

      <Services />

      {/* CALCULATOR */}

      <Calculator />

      {/* ADVANTAGES */}

      <Advantages />

      {/* SHOP */}

      <Shop />

      {/* ABOUT */}

      <About />

      {/* REVIEWS */}

      <Reviews />

      {/* CONTACT */}

      <Contact />

    </main>

  );

}

export default function App() {

  return (

    <>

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
