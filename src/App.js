import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch books from API
  const searchBooks = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `https://openlibrary.org/search.json?title=${query}`
      );
      setBooks(res.data.docs.slice(0, 20)); // limit to 20 results
    } catch (err) {
      console.error("Error fetching books:", err);
    }
    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    searchBooks();
  };

  return (
    <div className="App">
      <h1>📚 Book Finder</h1>

      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Search by book title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="loader">Loading books...</p>}

      <div className="book-list">
        {books.map((book, index) => (
          <div key={index} className="book-card">
            <img
              src={
                book.cover_i
                  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                  : "https://via.placeholder.com/150x200?text=No+Cover"
              }
              alt={book.title}
            />
            <h3>{book.title}</h3>
            <p>Author: {book.author_name ? book.author_name.join(", ") : "N/A"}</p>
            <p>First Published: {book.first_publish_year || "Unknown"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
