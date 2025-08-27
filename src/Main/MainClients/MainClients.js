import './MainClients.css'
import MainClient from './MainClient/MainClient'

export default function MainClients () {

    let OurClients = [
        {propsimage: 'html5-logo.png'},
        {propsimage: 'css-logo.png'},
    ]

    return (
        <div className='MainClients-container'>
            <h1>Our Main Clients</h1>
            <div className='clients'>
                <MainClient {...OurClients[0]}/>
                <MainClient {...OurClients[1]}/>
                <MainClient {...OurClients[0]}/>
                <MainClient {...OurClients[1]}/>
            </div>
        </div>
    )
}