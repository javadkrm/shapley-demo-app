import React from 'react'
import './ParentBtn.css'

export default function ParentBtn(props) {

    let { buttonWord } = props

    return (

        <a href="#" class="parent-btn">{buttonWord}</a>
    )
  
}
