import Card from "../card/Card"
import styles from "./Card_list.module.css"
import photos_shoot from "@/photos_shoot/photos_shoot.json"

const photos:any = photos_shoot

function Card_list() {
  return (
    <section className={styles.cardList} id="works">
        <h2 className={styles.card_list__title}>Trabalhos</h2>
        <div className={styles.card_list__container}>
            {
              photos.map(({id,title, category, cover, year}:any)=>(
                <Card id={id} category={category} cover={cover} year={year} title={title} key={id}/>
              ))
            }
        </div> 
    </section>
  )
}

export default Card_list