import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) {
      setBooks([]);
      return;
    }

    const debounceTimer = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://www.googleapis.com/books/v1/volumes?q=${query}`
        );
        const data = await response.json();

        setBooks(data.items || []);
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [query]);

  return (
    <div className="App">
      <h1>Find a Book</h1>

      <input
        type="text"
        placeholder="Search for books..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p>Loading...</p>}

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <strong>{book.volumeInfo.title}</strong>
            {book.volumeInfo.authors && (
              <p>Author: {book.volumeInfo.authors.join(", ")}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

