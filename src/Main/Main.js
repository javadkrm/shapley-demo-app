import './Main.css'
import HeaderMain from './HeaderMain/HeaderMain'
import SEO from './SEO-Section/SEO'
import Portfolio from './Portfolio/Portfolio'
import Limitless from './Limitless/limitless'
import OurProjects from './OurProjects/OurProjects'
import Customers from './Customers/Customers'
import MainClients from './MainClients/MainClients'
import WordPress from './Wordpress/Wordpress'

export default function Main () {

    return (
        <div className='Main'>
            <HeaderMain title='We Change Everything WordPress' txt='This is the only WordPress theme you will ever want to use.'/>
            <SEO/>
            <Portfolio/>
            <HeaderMain title='Small Parallax Section' txt='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus imperdiet rhoncus porta. Ut quis sem quis purus lobortis dictum. Aliquam nec dignissim nisl. Vivamus cursus feugiat sapien, eget tincidunt leo ornare quis.'/>
            <Limitless/>
            <OurProjects/>
            <Customers/>
            <MainClients/>
            <WordPress/>
        </div>
    )
}