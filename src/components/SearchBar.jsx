export default function SearchBar({ query, setQuery, onSearch }) {
  return (
    <div className="input-group mb-4">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
        className="form-control"
        placeholder="Search for movies..."
      />
      <button onClick={onSearch} className="btn btn-outline-primary">
        Search
      </button>
    </div>
  );
}
