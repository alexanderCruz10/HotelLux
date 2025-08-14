import { BrowserRouter as Router, Routes, Route } from "react-router";
import Nav from "./Components/Nav/Nav";
import Index from "./Components/Pages/Index";
import Rooms from "./Components/Pages/Rooms";
import RoomsDetails from "./Components/Pages/RoomsDetails";
import Checkout from "./Components/Pages/Checkout";
import Footer from "./Components/Footer/Footer";
import About from "./Components/Pages/About";
import Blog from "./Components/Pages/Blogs";
import Contact from "./Components/Pages/Contact";
import Services from "./Components/Pages/Services";

function App() {
  return (
    <>
      <Router>
        <Nav />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/rooms" element={<Rooms />} />
          <Route path="/room/:id" element={<RoomsDetails />} />
          <Route path="/checkout/:id" element={<Checkout />} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
