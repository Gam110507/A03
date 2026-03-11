import style from './card.module.css' ;
import Image from 'next/image';

export default function Card() {
    return (
        <div className={style.card}>
        <div className={style.cardimg}>
            <Image src='/img/meeting.jpg' alt='meeting' fill={true} objectFit='cover'/>
        </div>
        <div className={style.cardtext}>
            <div>Meeting Room A</div>
            <p>Modern meeting room suitable for team discussions, workshops, and small business meetings.</p>
        </div>
    </div>
    ) ;
}