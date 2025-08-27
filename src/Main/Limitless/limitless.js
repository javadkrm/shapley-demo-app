import './Limitless.css'
import Button from '../VioletButton/Button'

export default function Limitless () {

    return (

        <div className='Limitless-container'>
            <div className='Limitless-title'>
                <h3 className='Limitless-h3'>
                    Limitless Options
                </h3>
                <p className='Limitless-txt'>
                    Phasellus sed nisi ac dui interdum semper. Etiam consequat fermentum sollicitudin. Fusce vulputate porta faucibus. Vivamus nulla tellus, accumsan non efficitur id, pretium quis ante
                </p>
                <Button buttonWord='DOWNLOAD NOW'/>
            </div>
            <div className='Limitless-img'>
                <img src='Limitless.jpg'/>
            </div>
        </div>

    )
}