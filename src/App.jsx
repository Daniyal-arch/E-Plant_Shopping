import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import LandingPage from "./components/LandingPage";
import ProductList from "./components/ProductList";
import ShoppingCart from "./components/ShoppingCart";
import Blog from "./components/Blog";
import About from "./components/About";
import PlantRecommender from "./components/PlantRecommender";
import { Box } from "@chakra-ui/react";
import "./styles/App.css"; // Import global styles
import "./styles/Header.css"; // Import header styles

function App() {
  return (
    <Router>
      <Box bg="gray.50" minH="100vh">
        <Header /> {/* This ensures the Header appears on every page */}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/cart" element={<ShoppingCart />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/recommendations" element={<PlantRecommender />} />
        </Routes>
      </Box>
    </Router>
  );
}

export default App;
