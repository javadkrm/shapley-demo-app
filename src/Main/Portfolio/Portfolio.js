import './Portfolio.css'
import Button from '../VioletButton/Button'

export default function Portfolio () {

    return (
        <div className='Portfolio-container'>
            <img className='Portfolio-img' src='./flexible-portfolio.png' alt='seo' />
            <div className='Portfolio-texts'>
                <h3 className='Portfolio-title'>
                    Portfolio Section
                </h3>
                <p className='Portfolio-txt'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam pulvinar luctus sem, eget porta orci. Maecenas molestie dui id diam feugiat, eu tincidunt mauris aliquam. Duis commodo vitae ligula et interdum. Maecenas faucibus mattis imperdiet. In rhoncus ac ligula id ultricies.
                </p>
                <Button buttonWord='SEE IN ACTION'/>
            </div>
        </div>
    )
}