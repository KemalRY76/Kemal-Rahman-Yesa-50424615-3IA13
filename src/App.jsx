import { useEffect, useState } from "react";

function App() {
  const key = "buku";

  const [buku, setBuku] = useState([]);
  const [judul, setJudul] = useState("");
  const [penulis, setPenulis] = useState("");
  const [tahun, setTahun] = useState("");
  const [kategori, setKategori] = useState("");
  const [stok, setStok] = useState("");
  const [cari, setCari] = useState("");
  const [editId, setEditId] = useState(null);

  // ambil data dari localStorage
  const getData = () => {
    const data = localStorage.getItem(key);
    setBuku(data ? JSON.parse(data) : []);
  };

 
  useEffect(() => {
    getData();
  }, []);

  // simpan ke localStorage
  const simpanKeStorage = (dataBaru) => {
    localStorage.setItem(key, JSON.stringify(dataBaru));
    setBuku(dataBaru);
  };

  const resetForm = () => {
    setJudul("");
    setPenulis("");
    setTahun("");
    setKategori("");
    setStok("");
    setEditId(null);
  };

  // Creat+Upd
  const simpanData = (e) => {
    e.preventDefault();

    if (!judul.trim() || !penulis.trim() || !kategori.trim()) {
      alert("Judul, penulis, dan kategori wajib diisi!");
      return;
    }

    const dataBaru = {
      judul: judul.trim(),
      penulis: penulis.trim(),
      tahun: Number(tahun),
      kategori: kategori.trim(),
      stok: Number(stok),
    };

    if (editId === null) {
      simpanKeStorage([...buku, { id: Date.now(), ...dataBaru }]);
      alert("Data berhasil ditambahkan!");
    } else {
      simpanKeStorage(
        buku.map((b) => (b.id === editId ? { ...b, ...dataBaru } : b))
      );
      alert("Data berhasil diubah!");
    }

    resetForm();
  };

  // Isi formulir dengan data buku yang mau diedit
  const editData = (item) => {
    setJudul(item.judul);
    setPenulis(item.penulis);
    setTahun(item.tahun);
    setKategori(item.kategori);
    setStok(item.stok);
    setEditId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Hapus
  const hapusData = (id) => {
    const konfirmasi = window.confirm("Yakin ingin menghapus buku ini?");
    if (konfirmasi) {
      simpanKeStorage(buku.filter((b) => b.id !== id));
      if (editId === id) resetForm();
      alert("Data berhasil dihapus!");
    }
  };

  // pencarian buku berdasarkan judul atau penulis
  const kata = cari.toLowerCase();
  const hasil = buku.filter(
    (b) =>
      b.judul.toLowerCase().includes(kata) ||
      b.penulis.toLowerCase().includes(kata)
  );

  return (
    <div className="container">
      <h1>Pendataan Buku</h1>

      <form onSubmit={simpanData}>
        <input
          type="text"
          placeholder="Judul"
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Penulis"
          value={penulis}
          onChange={(e) => setPenulis(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Tahun terbit"
          min="1000"
          max="2100"
          value={tahun}
          onChange={(e) => setTahun(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Kategori"
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Stok"
          min="0"
          value={stok}
          onChange={(e) => setStok(e.target.value)}
          required
        />

        <button type="submit">
          {editId === null ? "Tambah Buku" : "Update Buku"}
        </button>
        {editId !== null && (
          <button type="button" className="btn-batal" onClick={resetForm}>
            Batal
          </button>
        )}
      </form>

      <input
        type="search"
        className="cari"
        placeholder="Cari judul atau penulis..."
        value={cari}
        onChange={(e) => setCari(e.target.value)}
      />

      {hasil.length === 0 ? (
        <p>Belum ada data buku.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Judul</th>
                <th>Penulis</th>
                <th>Tahun</th>
                <th>Kategori</th>
                <th>Stok</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {hasil.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.judul}</td>
                  <td>{item.penulis}</td>
                  <td>{item.tahun}</td>
                  <td>{item.kategori}</td>
                  <td>{item.stok}</td>
                  <td>
                    <button type="button" onClick={() => editData(item)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn-hapus"
                      onClick={() => hapusData(item.id)}
                    >
                      Hapus
                    </button>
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