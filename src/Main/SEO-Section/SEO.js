import './SEO.css'
import Button from '../VioletButton/Button'

export default function SEO () {

    return (
        <div className='seo-container'>
            <img className='seo-img' src='./seo.png' alt='seo' />
            <div className='seo-texts'>
                <h3 className='seo-title'>
                    SEO Friendly
                </h3>
                <p className='seo-txt'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam pulvinar luctus sem, eget porta orci. Maecenas molestie dui id diam feugiat, eu tincidunt mauris aliquam. Duis commodo vitae ligula et interdum. Maecenas faucibus mattis imperdiet. In rhoncus ac ligula id ultricies.
                </p>
                {/* <a href='#' className='violet-btn'>
                    READ MORE
                </a> */}
                <Button buttonWord='READ MORE'/>
            </div>
        </div>
    )
}