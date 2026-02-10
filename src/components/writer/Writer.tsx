"use client"
import styles from "./Writer.module.css"
import{ useEffect, useRef } from 'react';
import Typed from 'typed.js';

function Writer() {
  // Create reference to store the DOM element containing the animation
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ['Fotografe memórias.', 'Eternizando momentos.','Cada foto, uma emoção.',"Vamos criar lembranças?","Agende seu ensaio"],
      typeSpeed: 50,
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);

  return (
    <div className={styles.writer}>
      <span ref={el} />
    </div>
  );
}

export default Writer