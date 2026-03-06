import styles from "./CardAtivos.module.css"
import type { ReactNode } from "react"

type Props = {
    titulo: string
    children: ReactNode
}

export function CardAtivo({ titulo, children }: Props){

    return(
        <div className={styles.card}>
            <h2>{titulo}</h2>

            <div>
                {children}
            </div>
        </div>
    )
}