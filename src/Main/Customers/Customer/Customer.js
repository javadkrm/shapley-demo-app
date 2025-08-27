import React from 'react'
import './Customer.css'

export default function Customer(props) {

    let {name, image} = props

    return (
        <div className='Customer-img'>
            <img src={image} />
            <p className='customer-name'>{name}</p>
        </div>
    )
}
