import { useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import MovieList from "./components/MovieList";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <div>
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <HeroSection />
      <MovieList searchTerm={searchTerm} />
    </div>
  );
}

export default App;
