import Link from "next/link"
import styles from "./Card.module.css"
import { Photos_Shoot_Props } from "@/ts_types"
import { icons } from "@/functions/list_icons"

function Card({id,title, category, cover, year}:Photos_Shoot_Props) {
    return (
        <article className={styles.card}>

            <figure className={styles.card__figure}>

                <img
                    src={cover}
                    alt={"Foto de "+title}
                    className={styles.card__img}
                />

                <figcaption className={styles.card__caption}>
                    <h3>{title} - {category} {icons[`${category}`]}</h3>
                    <time dateTime={`${year}`}>{year} <i className="fa-regular fa-calendar"></i></time>
                </figcaption>

            </figure>

            <Link href={`/ensaio/${id}`} className={styles.card__link}>
                <i className="fa-regular fa-camera"></i>
            </Link>
        </article>
    )
}

export default Card