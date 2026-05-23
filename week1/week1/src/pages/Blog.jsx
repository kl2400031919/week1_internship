import { useState } from "react";
import posts from "../data/posts.json";

function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || post.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page">
      <h1 className="title">React Blog UI</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search blog..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          <option>React</option>
          <option>Frontend</option>
          <option>JavaScript</option>
        </select>
      </div>

      <div className="blog-grid">
        {filteredPosts.map((post) => (
          <div className="card" key={post.id}>
            <h2>{post.title}</h2>
            <span>{post.category}</span>
            <p>{post.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;