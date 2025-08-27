import React from 'react'
import './Button.css'

export default function Button(props) {

    let {buttonWord} = props

  return (

    <a href="#" class="violet-btn">{buttonWord}</a>
  )
}
