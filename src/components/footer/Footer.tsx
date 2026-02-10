import styles from "./Footer.module.css"

function Footer() {
  const date = new Date()
  const year = date.getFullYear()
  return (
    <footer className={styles.footer}>
      <img src="/logo/marcos-matheus-fotografias-logo.png" alt="logo do fotografo" className={styles.footer__img}/>
      <p className={styles.footer__copy}>&copy; Todos os direitos reservados - {year}</p>
      <p className={styles.footer__name}>Marcos Matheus Fotógrafo</p>
    </footer>
  )
}

export default Footer