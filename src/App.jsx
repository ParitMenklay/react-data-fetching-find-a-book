import "./App.css";
import axios from "axios";
import { useState, useEffect } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [bookList, setBookList] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query.trim()) {
      setBookList([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const response = await axios.get(
          `https://www.googleapis.com/books/v1/volumes?q=${query}`
        );
        setBookList(response.data.items || []);
        setError("");
      } catch (err) {
        setError("ไม่สามารถดึงข้อมูลหนังสือได้");
        setBookList([]);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="App">
      <h1>Find a book</h1>

      <input
        type="text"
        placeholder="Search book..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {bookList.map((book) => (
          <li key={book.id}>{book.volumeInfo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
