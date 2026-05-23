import { Routes, Route, Link } from "react-router-dom";
import Portfolio from "./pages/Portfolio";
import ComponentsPractice from "./pages/ComponentsPractice";
import Blog from "./pages/Blog";

function App() {
  return (
    <>
      <nav className="navbar">
        <h2>Week 1 Assignment</h2>
        <div>
          <Link to="/">Portfolio</Link>
          <Link to="/components">Components</Link>
          <Link to="/blog">Blog UI</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/components" element={<ComponentsPractice />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </>
  );
}

export default App;