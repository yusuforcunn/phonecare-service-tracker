function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <label className="form-label fw-semibold">
          Cihaz Ara
        </label>

        <input
          type="text"
          className="form-control"
          placeholder="Müşteri adı, telefon veya cihaz modeli..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
}

export default SearchBar;