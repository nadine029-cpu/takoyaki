
"use client";

import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
};

const defaultImage =
  "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const formatPrice = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  async function fetchProducts() {
    try {
      const response = await fetch("/api/products");
      if (!response.ok) throw new Error("Gagal mengambil produk");

      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error(error);
      alert("Gagal mengambil data produk dari database.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  async function addProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !price || Number(price) <= 0 || !description.trim()) {
      alert("Mohon isi semua data produk dengan benar!");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          price: Number(price),
          description: description.trim(),
          image: defaultImage,
        }),
      });

      if (!response.ok) throw new Error("Gagal menyimpan produk");

      setName("");
      setPrice("");
      setDescription("");

      await fetchProducts();
      alert("Produk berhasil disimpan ke database!");
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan produk. Periksa koneksi database.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteProduct(id: number) {
    if (!confirm("Yakin ingin menghapus produk ini?")) return;

    try {
      const response = await fetch("/api/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) throw new Error("Gagal menghapus produk");

      await fetchProducts();
      alert("Produk berhasil dihapus!");
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus produk.");
    }
  }

  return (
    <main>
      <nav className="navbar">
        <a href="#beranda" className="logo">
          <span className="logo-icon">た</span>
          TAKOYAKI <span>YUMI</span>
        </a>

        <div className="nav-links">
          <a href="#beranda">Beranda</a>
          <a href="#produk">Produk</a>
          <a href="#tentang">Tentang Kami</a>
        </div>
      </nav>

      <section className="hero" id="beranda">
        <div className="hero-content">
          <p className="eyebrow">JAPANESE STREET FOOD</p>
          <h1>
            Takoyaki Lezat,
            <br />
            Hangat, dan
            <br />
            <span>Fresh</span> Setiap Gigitan!
          </h1>
          <p className="hero-description">
            Bulat, renyah di luar, lembut di dalam. Dibuat saat dipesan
            dengan saus dan topping pilihan.
          </p>
          <a href="#produk" className="primary-button">
            Lihat Menu
          </a>
        </div>

        <div className="hero-image">
          <img
            src={defaultImage.replace("w=600", "w=1000")}
            alt="Hidangan takoyaki"
          />
          <span className="image-label">Enak & Bikin Nagih!</span>
        </div>
      </section>

      <div className="features">
        <span>DIBUAT FRESH</span>
        <span>ISIAN GURIH</span>
        <span>COCOK UNTUK SEMUA SUASANA</span>
      </div>

      <section className="products-section" id="produk">
        <div className="section-heading">
          <h2>Katalog Produk</h2>
          <p>Pilihan rasa favorit pelanggan Takoyaki Yumi.</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <img src={product.image || defaultImage} alt={product.name} />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <strong>{formatPrice(product.price)}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="add-section" id="tambah">
        <div className="add-description">
          <h2>Tambah Produk Baru</h2>
          <p>
            Punya varian rasa baru? Isi formulir, klik simpan, dan
            produk langsung muncul di katalog dan daftar produk.
          </p>
        </div>

        <form className="product-form" onSubmit={addProduct}>
          <label htmlFor="product-name">Nama Produk</label>
          <input
            id="product-name"
            type="text"
            placeholder="Contoh: Takoyaki Spesial"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label htmlFor="product-price">Harga (Rp)</label>
          <input
            id="product-price"
            type="number"
            min="1"
            placeholder="Contoh: 20000"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />

          <label htmlFor="product-description">Deskripsi</label>
          <textarea
            id="product-description"
            placeholder="Contoh: Isian gurih dengan saus manis pedas"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <button type="submit" disabled={saving}>
            {saving ? "Menyimpan..." : "Simpan Produk"}
          </button>
        </form>
      </section>

      <section className="list-section">
        <div className="section-heading">
          <h2>Daftar Produk</h2>
          <p>{products.length} produk tersedia</p>
        </div>

        <div className="product-list">
          {loading ? (
            <p className="empty-message">Memuat produk...</p>
          ) : (
            <>
              {products.map((product) => (
                <div className="list-item" key={product.id}>
                  <img src={product.image || defaultImage} alt={product.name} />
                  <div className="list-description">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                  </div>
                  <strong>{formatPrice(product.price)}</strong>
                  <button
                    className="delete-button"
                    onClick={() => deleteProduct(product.id)}
                    type="button"
                  >
                    Hapus
                  </button>
                </div>
              ))}

              {products.length === 0 && (
                <p className="empty-message">Belum ada produk tersedia.</p>
              )}
            </>
          )}
        </div>
      </section>

      <section className="about-section" id="tentang">
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900"
          alt="Proses penyajian makanan"
        />
        <div>
          <h2>Tentang Kami</h2>
          <p>
            Takoyaki Yumi adalah usaha kuliner rumahan yang membawa
            cita rasa jajanan Jepang ke meja Anda. Setiap bola takoyaki
            dimasak segar, dengan adonan lembut, isian gurih, dan saus
            racikan sendiri.
          </p>
          <p>
            Kami percaya makanan enak tidak harus rumit: bahan
            sederhana, dimasak dengan perhatian.
          </p>
        </div>
      </section>

      <footer className="footer">
        <div className="logo footer-logo">
          <span className="logo-icon">た</span>
          TAKOYAKI <span>YUMI</span>
        </div>
        <p>Dibuat oleh Nadine Alzena Elysia Athaya - NIM 241011701409</p>
        <small>Website UMKM | Tugas Cloud Computing</small>
      </footer>
    </main>
  );
}
