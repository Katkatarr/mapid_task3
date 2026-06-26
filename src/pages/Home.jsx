import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      {/* SECTION 1 - HERO */}
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">SMART WEBGIS FOR LAND INTELLIGENCE</p>
          <h1>
            LANDORA helps you analyze land feasibility with spatial intelligence.
          </h1>
          <p className="hero-desc">
            Platform WebGIS untuk menganalisis potensi lahan, risiko wilayah,
            aksesibilitas, fasilitas, dan peluang pengembangan regional secara
            visual dan interaktif.
          </p>

          <div className="hero-buttons">
            <Link to="/map" className="btn-primary">
              Explore Map
            </Link>
            <Link to="/about" className="btn-secondary">
              About Creator
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <div className="globe"></div>
          <h3>Regional Scoring</h3>
          <p>Land feasibility, risk layer, POI, road access, and zoning insight.</p>
        </div>
      </section>

      {/* SECTION 2 - PROBLEMS */}
      <section className="problem-section">
        <p className="eyebrow">THE CHALLENGE</p>
        <h2>Land development is no longer a simple location decision.</h2>
        <p className="section-desc">
          Developer, investor, dan pemerintah sering mengambil keputusan
          berdasarkan data yang terpisah-pisah. Akibatnya, banyak proyek
          menghadapi risiko aksesibilitas, keterbatasan infrastruktur, konflik
          tata ruang, hingga potensi bencana yang tidak teridentifikasi sejak awal.
        </p>

        <div className="problem-grid">
          <div className="problem-card">
            <h3>Incomplete Data</h3>
            <p>
              Data kependudukan, akses jalan, fasilitas publik, dan tata ruang
              sering berada pada sistem yang berbeda.
            </p>
          </div>

          <div className="problem-card">
            <h3>Poor Site Selection</h3>
            <p>
              Pemilihan lokasi masih banyak mengandalkan intuisi dan survei
              manual yang memakan waktu.
            </p>
          </div>

          <div className="problem-card">
            <h3>Development Risk</h3>
            <p>
              Risiko banjir, kepadatan penduduk, dan keterbatasan infrastruktur
              sering ditemukan setelah investasi dilakukan.
            </p>
          </div>

          <div className="problem-card">
            <h3>Slow Decision Making</h3>
            <p>
              Proses analisis lokasi membutuhkan pengumpulan data dari berbagai
              sumber yang memakan waktu berminggu-minggu.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3 - DATA */}
      <section className="data-section">
        <div>
          <p className="eyebrow">DATA-DRIVEN INSIGHT</p>
          <h2>Indonesia's regional development challenges.</h2>
          <p className="section-desc">
            LANDORA mengintegrasikan berbagai sumber data spasial dan statistik
            seperti data BPS, jaringan jalan, fasilitas umum, kepadatan penduduk,
            dan risiko wilayah untuk membantu identifikasi lokasi pembangunan
            yang lebih tepat.
          </p>
        </div>

        <div className="data-stats">
          <div>
            <h3>38</h3>
            <p>Provinces</p>
          </div>
          <div>
            <h3>514</h3>
            <p>Regencies & Cities</p>
          </div>
          <div>
            <h3>17K+</h3>
            <p>Islands</p>
          </div>
          <div>
            <h3>270M+</h3>
            <p>Population</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Data Indicator</th>
                <th>Source Example</th>
                <th>Why It Matters for LANDORA</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Population Density</td>
                <td>BPS Population Statistics</td>
                <td>Menentukan potensi pasar dan kebutuhan infrastruktur.</td>
              </tr>
              <tr>
                <td>Poverty Rate</td>
                <td>BPS Social Welfare Statistics</td>
                <td>Mengukur tingkat kesejahteraan dan prioritas pembangunan.</td>
              </tr>
              <tr>
                <td>GRDP / PDRB</td>
                <td>BPS Regional Economic Statistics</td>
                <td>Mengidentifikasi kekuatan ekonomi suatu wilayah.</td>
              </tr>
              <tr>
                <td>Road Infrastructure</td>
                <td>OSM / Government Spatial Data</td>
                <td>Menilai aksesibilitas kawasan terhadap jaringan jalan.</td>
              </tr>
              <tr>
                <td>Public Facilities</td>
                <td>OSM / Local Government Data</td>
                <td>Mengukur kesiapan layanan publik di sekitar lokasi.</td>
              </tr>
              <tr>
                <td>Housing Demand</td>
                <td>BPS Housing Statistics</td>
                <td>Menunjukkan kebutuhan pengembangan properti dan permukiman.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 4 - TARGET SECTOR */}
      <section className="sector-section">
        <p className="eyebrow">WHO IS LANDORA FOR</p>
        <h2>Built for decision makers.</h2>

        <div className="sector-grid">
          <div className="sector-card">
            <h3>Property Developers</h3>
            <p>
              Menentukan lokasi pembangunan perumahan, kawasan komersial, dan
              kawasan industri.
            </p>
          </div>

          <div className="sector-card">
            <h3>Government</h3>
            <p>
              Mendukung perencanaan wilayah dan pembangunan daerah berbasis data
              spasial.
            </p>
          </div>

          <div className="sector-card">
            <h3>Investors</h3>
            <p>
              Mengidentifikasi wilayah dengan potensi pertumbuhan ekonomi dan
              nilai investasi tertinggi.
            </p>
          </div>

          <div className="sector-card">
            <h3>Consultants</h3>
            <p>
              Menyediakan analisis spasial yang cepat, rapi, dan terukur untuk
              kebutuhan klien.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5 - WHY LANDORA */}
      <section className="why-section">
        <div className="why-left">
          <p className="eyebrow">WHY CHOOSE LANDORA</p>
          <h2>From fragmented data to clear location intelligence.</h2>
          <p className="section-desc">
            LANDORA membantu pengguna memahami kondisi wilayah secara menyeluruh
            sebelum menentukan lokasi pembangunan atau investasi.
          </p>
          <Link to="/map" className="btn-primary">
            Launch Dashboard
          </Link>
        </div>

        <div className="why-grid">
          <div className="why-item">
            <span>01</span>
            <h3>Multi-Layer Spatial Intelligence</h3>
            <p>
              Menggabungkan data geospasial, statistik, infrastruktur, dan risiko
              wilayah dalam satu dashboard.
            </p>
          </div>

          <div className="why-item">
            <span>02</span>
            <h3>Faster Site Assessment</h3>
            <p>
              Mengurangi waktu analisis lokasi dari berminggu-minggu menjadi
              hitungan menit.
            </p>
          </div>

          <div className="why-item">
            <span>03</span>
            <h3>Data-Driven Decision Making</h3>
            <p>
              Setiap rekomendasi lokasi didukung oleh indikator yang dapat
              diverifikasi.
            </p>
          </div>

          <div className="why-item">
            <span>04</span>
            <h3>Development Risk Visibility</h3>
            <p>
              Mengidentifikasi potensi hambatan pembangunan sebelum investasi
              dilakukan.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6 - WORKFLOW */}
      <section className="workflow-section">
        <p className="eyebrow">LANDORA WORKFLOW</p>
        <h2>How LANDORA turns spatial data into regional intelligence.</h2>

        <div className="workflow-grid">
          <div>Collect Data</div>
          <div>Integrate Spatial Layers</div>
          <div>Generate Land Score</div>
          <div>Analyze Opportunity & Risk</div>
          <div>Make Better Decisions</div>
        </div>
      </section>

      {/* SECTION 7 - CTA */}
      <section className="cta-section">
        <h2>Transform spatial data into regional intelligence.</h2>
        <p>
          Explore land feasibility, development opportunities, accessibility, and
          regional potential through one integrated WebGIS platform.
        </p>

        <div className="hero-buttons">
          <Link to="/map" className="btn-primary">
            Launch Dashboard
          </Link>
          <Link to="/about" className="btn-secondary">
            Let's Collaboration
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;