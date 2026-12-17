import Styles from "../Footer/Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear;

  return (
    <footer className={Styles.footer}>
      <div className={Styles.container}>
        <div className={Styles.content}>
          <div className={Styles.brand}>
            <span className={Styles.logo}>Straumes</span>
            <p className={Styles.tagLine}>Utvikler med fokus på clean kode og rolig design</p>
          </div>

          <div className={Styles.socials}>
            <a href="https://github.com" target="_blank" rel="noreferrer">
              GitHub kommer snart
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              Kommer snart
            </a>
            <a href="mailto:kommersnart@epost.no">E-post</a>
          </div>
        </div>
        <div className={Styles.bottom}>
          <p>&copy; {currentYear} Sverre Straume. Alle rettigheter reservert.</p>
        </div>
      </div>
    </footer>
  );
}
