function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h2>LANDORA</h2>
          <p>
            Smart WebGIS Platform for Land Feasibility, Regional Development,
            and Spatial Intelligence.
          </p>
        </div>

        <div className="footer-links">
          <h3>Navigation</h3>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/map">Map Dashboard</a>
        </div>

        <div className="footer-links">
          <h3>Contact</h3>
          <p>landora@gmail.com</p>
          <p>+62 812-3456-7890</p>
          <p>Bogor, Indonesia</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 LANDORA. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;