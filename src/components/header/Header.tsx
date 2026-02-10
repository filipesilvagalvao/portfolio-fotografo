import Link from "next/link"
import styles from "./Header.module.css"

function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.header__container}>

                <h1 className={styles.header__logo}>
                    <Link href="/">
                        <img src="/logo/marcos-matheus-fotografias-logo.png" alt="logo do matheus" />
                    </Link>
                </h1>

                <nav className={styles.header__nav}>
                    <a href="/#works">Trabalhos <i className="fa-solid fa-arrow-down"></i></a>

                    <div className={styles.header__social}>
                        <a href="https://www.behance.net/marcosmatheus3" target="_blank">
                            <i className="fa-brands fa-behance"></i>
                        </a>
                        <a href="https://www.instagram.com/marcosmatheusfotografias/" target="_blank">
                            <i className="fa-brands fa-instagram"></i>
                        </a>
                        <a href="https://www.tiktok.com/@marcosmatheusfotografias" target="_blank">
                            <i className="fa-brands fa-tiktok"></i>
                        </a>
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default Header