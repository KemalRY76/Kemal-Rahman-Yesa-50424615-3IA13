import { useState, useEffect } from "react";

const KEY = "buku";
const kosong = { judul: "", penulis: "", tahun: "", kategori: "", stok: "" };

function App() {
  const [books, setBooks] = useState(() => {
  const saved = localStorage.getItem(KEY);
  return saved ? JSON.parse(saved) : [];
  });
  const [form, setForm] = useState(kosong);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(books));
  }, [books]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function resetForm() {
    setForm(kosong);
    setEditingId(null);
  }

  // crate+upd
  function handleSubmit(e) {
    e.preventDefault();

    const data = {
      judul: form.judul.trim(),
      penulis: form.penulis.trim(),
      tahun: Number(form.tahun),
      kategori: form.kategori.trim(),
      stok: Number(form.stok),
    };

    if (!data.judul || !data.penulis || !data.kategori) {
      alert("Judul, penulis, dan kategori wajib diisi!");
      return;
    }

    if (editingId) {
      setBooks(books.map((b) => (b.id === editingId ? { ...b, ...data } : b)));
    } else {
      setBooks([...books, { id: Date.now(), ...data }]);
    }
    resetForm();
  }

 
  function editBuku(b) {
    setForm(b);
    setEditingId(b.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

 
  function hapusBuku(id) {
    if (!window.confirm("Yakin ingin menghapus buku ini?")) return;
    setBooks(books.filter((b) => b.id !== id));
    if (editingId === id) resetForm();
  }

  const kata = search.toLowerCase();
  const hasil = books.filter(
    (b) =>
      b.judul.toLowerCase().includes(kata) ||
      b.penulis.toLowerCase().includes(kata)
  );

  return (
    <div className="container">
      <h1>Pendataan Buku</h1>

      <form onSubmit={handleSubmit}>
        <input name="judul" placeholder="Judul" value={form.judul} onChange={handleChange} required />
        <input name="penulis" placeholder="Penulis" value={form.penulis} onChange={handleChange} required />
        <input name="tahun" type="number" placeholder="Tahun terbit" min="1000" max="2100" value={form.tahun} onChange={handleChange} required />
        <input name="kategori" placeholder="Kategori" value={form.kategori} onChange={handleChange} required />
        <input name="stok" type="number" placeholder="Stok" min="0" value={form.stok} onChange={handleChange} required />

        <button type="submit">{editingId ? "Update Buku" : "Tambah Buku"}</button>
        {editingId && (
          <button type="button" className="btn-batal" onClick={resetForm}>
            Batal
          </button>
        )}
      </form>

      <input
        type="search"
        className="cari"
        placeholder="Cari judul atau penulis..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {hasil.length === 0 ? (
        <p>Belum ada data buku.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No</th><th>Judul</th><th>Penulis</th><th>Tahun</th>
                <th>Kategori</th><th>Stok</th><th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {hasil.map((b, i) => (
                <tr key={b.id}>
                  <td>{i + 1}</td>
                  <td>{b.judul}</td>
                  <td>{b.penulis}</td>
                  <td>{b.tahun}</td>
                  <td>{b.kategori}</td>
                  <td>{b.stok}</td>
                  <td>
                    <button onClick={() => editBuku(b)}>Edit</button>
                    <button className="btn-hapus" onClick={() => hapusBuku(b.id)}>Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;