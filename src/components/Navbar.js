import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="wrap navbar-row">
        <a href="#home" className="logo" aria-label="Mark Kenneth Peña, back to top">
          MKP
        </a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
