import React from 'react'
import './Mainclient.css'

export default function MainClient(props) {

    let {propsimage} = props 

  return (

    <img src={propsimage}/>
  )
}
