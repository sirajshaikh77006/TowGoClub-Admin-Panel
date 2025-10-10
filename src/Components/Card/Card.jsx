import React from 'react'
import './Card.css'

const Card = (props) => {
    return (
        <div className='card'>
            <div className='flex justify-between '>
                <span className='card-title'>{props.title}</span>
                {props.icon}
            </div>
            <div>
                <h2 className='total-numbers'>{props.totalNumbers}</h2>
                <p className='subtitle'>{props.subtitle}</p>
            </div>

        </div>
    )
}

export default Card
