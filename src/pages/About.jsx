function About() {
  return (
    <main>
      {/* SECTION 1 - CREATOR HERO */}
      <section className="about-hero">
        <div className="about-photo-wrapper">
          <img
            src="https://media.licdn.com/dms/image/v2/C5603AQF0JJ4FzJ5P4g/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1643809053451?e=1784160000&v=beta&t=8LVoRY-qwm0k4gGqQrTdW-3mwK2V5iYuMEc4uxNcbdM"
            alt="Creator LANDORA"
            className="about-photo"
          />
        </div>

        <div className="about-hero-content">
          <p className="eyebrow">LANDORA CREATOR</p>
          <h1>
            Hi, I am <span>Katarina A</span>
          </h1>

          <h2 className="typing-text"></h2>

          <p>
            LANDORA dibuat sebagai platform WebGIS untuk membantu analisis
            kelayakan lahan, potensi pembangunan wilayah, dan pengambilan
            keputusan berbasis data spasial.
          </p>
        </div>
      </section>

      {/* SECTION 2 - EDUCATION */}
      <section className="education-section">
        <p className="eyebrow">EDUCATION BACKGROUND</p>
        <h2>Latar Belakang Pendidikan</h2>

        <div className="education-grid">
          <div className="education-card">
            <span>01</span>
            <h3>Information Technology</h3>
            <p>
              Berpengalaman di bidang Teknologi Informasi dengan fokus pada pengembangan aplikasi web, sistem informasi geografis (WebGIS), pengolahan data spasial, manajemen basis data, serta implementasi teknologi untuk mendukung analisis wilayah dan pengambilan keputusan berbasis data.
            </p>
          </div>

          <div className="education-card">
            <span>02</span>
            <h3>MAPID Academy</h3>
            <p>
              Menyelesaikan program pelatihan MapID Academy dengan fokus pada Geographic Information System (GIS), WebGIS Development, analisis spasial, pengelolaan data geospasial, dan pembangunan dashboard interaktif berbasis peta.
            </p>
          </div>

          {/* <div className="education-card">
            <span>03</span>
            <h3>Regional Development</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Memahami
              konsep pembangunan wilayah, infrastruktur, dan potensi ekonomi
              daerah.
            </p>
          </div> */}
        </div>
      </section>

      {/* SECTION 3 - CONTACT */}
      <section className="contact-section">
        <p className="eyebrow">CONTACT INFORMATION</p>
        <h2>Connect With Landora Group</h2>

        <div className="contact-grid">
          <a href="https://www.instagram.com/katar.andrea?igsh=OThnZTZrcTJ4Yzhl" target="_blank" className="contact-card">
            <h3>Instagram</h3>
            <p>@katar.andrea</p>
          </a>

          <a href="https://wa.me/" target="_blank" className="contact-card">
            <h3>WhatsApp</h3>
            <p>+62 812-3456-7890</p>
          </a>

          <a href="https://www.linkedin.com/in/katarina-laurentia/" target="_blank" className="contact-card">
            <h3>TikTok</h3>
            <p>Katarina Laurentia</p>
          </a>
        </div>
      </section>

      {/* SECTION 4 - CONTACT FORM */}
      <section className="contact-form-section">
        <div className="contact-form-content">
          <p className="eyebrow">HUBUNGI KAMI</p>
          <h2>Kirim Pesan Untuk Landora</h2>
          <p>
            Isi form berikut untuk menghubungi tim LANDORA terkait analisis
            lokasi, kerja sama, atau pengembangan WebGIS.
          </p>
        </div>

        <form className="contact-form">
          <div className="form-group">
            <label>Nama</label>
            <input type="text" placeholder="Masukkan nama Anda" />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Masukkan email Anda" />
          </div>

          <div className="form-group">
            <label>Pesan</label>
            <textarea rows="6" placeholder="Tulis pesan Anda"></textarea>
          </div>

          <button type="submit" className="btn-primary">
            Kirim Pesan
          </button>
        </form>
      </section>
    </main>
  );
}

export default About;