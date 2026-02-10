import Gallery from "@/components/gallery/Gallery"
import styles from "./Ensaio.module.css"
import photos_shoot from "@/photos_shoot/photos_shoot.json"
import { icons } from "@/functions/list_icons"

type ParamsProps = {
    params:{
        id:string
    }
}

async function page({params}:ParamsProps) {
    const {id} = await params
    const data = photos_shoot.find(shoot=>shoot.id === id)
   
    return (
        <main className={styles.photos_shoot}>
            <header className={styles.photos_shoot__header}>
                <h1 className={styles.photos_shoot__headerTitle}>{data?.title}</h1>
                <p className={styles.photos_shoot__headerInfo}>Ensaio de {data?.category} {(data?.category !== undefined) && icons[data?.category]} - <time dateTime={`${data?.year}`}>{data?.year}</time></p>
            </header>
            <section className={styles.photoShoot__section}>
                <Gallery props={data?.photos||[]}/>
            </section>
        </main>
    )
}

export default page