import styles from "./About_me.module.css"

function About_me() {
    return (
        <section className={styles.about}>
             <h2 className={styles.about__title}>Sobre mim</h2>
            <div className={styles.about__container}>

                <figure className={styles.about__figure}>
                    <img src="/foto-fotografo/foto-marcos-matheus.jpg" alt="foto do fotografo" />
                </figure>

                <div className={styles.about__text}>
                    <p>
                        Olá, sou Marcos Matheus, mais conhecido como Matheus. Tenho 25 anos e sou apaixonado por tudo que envolve o mundo fotográfico. A cada ensaio, busco entregar minha melhor versão como pessoa e fotógrafo.
                    </p>
                    <p>
                        Aprendo com cada pessoa que cruza meu caminho e tento compartilhar o que sei. Acredito que meu propósito vá além de apenas registrar momentos: quero torná-los inesquecíveis tanto para quem confia em mim quanto para mim mesmo..
                    </p>
                    <p>
                        Não sei se estou fazendo do jeito certo, estou apenas fazendo. Mergulhei de cabeça nessa aventura através das lentes, sem pretensão de parar. Fotografar me faz bem, me faz sentir mais vivo e dá sentido à minha vida.
                    </p>
                    <div className={styles.about__social}>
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
                    <a href="" className={styles.about__zap}>Falar no WhatsApp <i className="fa-brands fa-whatsapp"></i></a>
                </div>
            </div>
        </section>
    )
}

export default About_me