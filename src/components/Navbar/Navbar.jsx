import { Link } from "react-router-dom";
import Styles from "../Navbar/Navbar.module.css";

export default function Navbar() {
  return (
    <header className={Styles.navbar}>
      <div className={Styles.navContainer}>
        <Link to="/" className={Styles.navbarLogo}>
          Straumes
        </Link>

        <nav className={Styles.navLinks}>
          <Link to="/">Prosjekter</Link>
          <Link to="/">Fakta</Link>
          <Link to="/" className={Styles.navCta}>
            Kontakt meg
          </Link>
        </nav>
      </div>
    </header>
  );
}
