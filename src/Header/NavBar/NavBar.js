import './NavBar.css'
import Links from '../Links/Links'
import SearchBox from '../SearchBox/SearchBox'
import SiteLogo from '../SiteLogo/SiteLogo'

function NavBar () {

    return (
        <div className='NavBar'>
            <SiteLogo/>
            <div className='navbar-container'>
            <Links/>
            <SearchBox/>
            </div>
        </div>
    )
}

export default NavBar