import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <p>© 2026 {site.name}</p>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
