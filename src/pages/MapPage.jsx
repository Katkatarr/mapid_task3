import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function MapPage() {
  return (
    <main className="map-page">
      <aside className="sidebar">
        <p className="eyebrow">LANDORA LAYERS</p>
        <h1>Layer Peta</h1>

        <div className="layer-list">
          {[
            "Batas Administrasi",
            "Jaringan Jalan",
            "Fasilitas Umum",
            "Tata Ruang",
            "Risiko Banjir",
            "Risiko Longsor",
            "Kepadatan Penduduk",
            "Lokasi Potensial",
          ].map((item, index) => (
            <label key={index} className="layer-item">
              <span>{item}</span>
              <input type="checkbox" defaultChecked={index < 5 || index === 7} />
            </label>
          ))}
        </div>

        <div className="filter-box">
          <label>Risiko Bencana</label>
          <select>
            <option>Rendah</option>
            <option>Sedang</option>
            <option>Tinggi</option>
          </select>
        </div>

        <div className="filter-box">
          <label>Zona Tata Ruang</label>
          <select>
            <option>Permukiman</option>
            <option>Perdagangan</option>
            <option>Industri</option>
            <option>Konservasi</option>
          </select>
        </div>

        <button className="map-button">Terapkan Filter</button>
      </aside>

      <section className="map-main">
        <div className="map-wrapper">
          <MapContainer
            center={[-6.595, 106.816]}
            zoom={9}
            className="leaflet-map"
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={[-6.595, 106.816]}>
              <Popup>
                <strong>Kawasan Sukamaju</strong>
                <br />
                Skor Kelayakan: 82 / 100
              </Popup>
            </Marker>
          </MapContainer>

          <div className="map-floating-card">
            <h3>Kawasan Sukamaju</h3>
            <p>
              Luas Area <span>125,4 Ha</span>
            </p>
            <p>
              Zona <span>Permukiman</span>
            </p>
            <p>
              Risiko <span>Rendah</span>
            </p>
            <p>
              Skor <strong>82 / 100</strong>
            </p>
          </div>
        </div>

        <div className="summary-grid">
          <div className="summary-card">
            <p>Total Fasilitas Umum</p>
            <h2>1.248</h2>
            <span>▲ 12 dari bulan lalu</span>
          </div>

          <div className="summary-card">
            <p>Area Risiko Tinggi</p>
            <h2>235</h2>
            <span className="danger">▼ 8 dari bulan lalu</span>
          </div>

          <div className="summary-card">
            <p>Lokasi Potensial</p>
            <h2>87</h2>
            <span>Klik untuk bandingkan</span>
          </div>

          <div className="summary-card">
            <p>Rata-rata Skor</p>
            <h2>72,4</h2>
            <span>Klik untuk analisis</span>
          </div>
        </div>

        <div className="analysis-grid">
          <div className="chart-card">
            <h3>Jumlah Fasilitas per Kecamatan</h3>
            <div className="bar-chart">
              <span style={{ height: "80%" }}></span>
              <span style={{ height: "52%" }}></span>
              <span style={{ height: "66%" }}></span>
              <span style={{ height: "40%" }}></span>
              <span style={{ height: "46%" }}></span>
              <span style={{ height: "80%" }}></span>
              <span style={{ height: "94%" }}></span>
            </div>
          </div>

          <div className="chart-card">
            <h3>Tingkat Risiko Banjir</h3>
            <div className="risk-list">
              <p><span></span> Rendah 45%</p>
              <p><span></span> Sedang 30%</p>
              <p><span></span> Tinggi 15%</p>
              <p><span></span> Sangat Tinggi 10%</p>
            </div>
          </div>

          <div className="chart-card">
            <h3>Top 5 Lokasi Skor Tertinggi</h3>
            <ol className="rank-list">
              <li>Kawasan Sukamaju <span>82</span></li>
              <li>Kawasan Mekarjaya <span>79</span></li>
              <li>Kawasan Sentosa <span>76</span></li>
              <li>Kawasan Mandiri <span>74</span></li>
              <li>Kawasan Harapan <span>72</span></li>
            </ol>
          </div>
        </div>
      </section>

      <aside className="info-panel">
        <p className="eyebrow">INFORMASI LOKASI</p>
        <h2>Kawasan Sukamaju</h2>
        <p>Kec. Sukamaju, Kab. Makmur, Provinsi Sejahtera</p>

        <div className="score-circle">
          <h3>82</h3>
          <span>/100</span>
        </div>

        <div className="info-box">
          <h3>Ringkasan Informasi</h3>
          <p>Luas Area <span>125,4 Ha</span></p>
          <p>Zona <span>Permukiman</span></p>
          <p>Akses Jalan <span>2,1 km</span></p>
          <p>Risiko Banjir <span>Rendah</span></p>
          <p>Fasilitas <span>12 fasilitas</span></p>
        </div>

        <button className="map-button">Analisis Lokasi Ini</button>

        <div className="panel-buttons">
          <button>Bandingkan</button>
          <button>Export</button>
        </div>
      </aside>
    </main>
  );
}

export default MapPage;