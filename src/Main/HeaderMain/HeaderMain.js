import './HeaderMain.css'
import Button from '../VioletButton/Button'
import ParentBtn from '../ParentBtn/ParentBtn'

export default function HeaderMain (props) {

    return (
        <div className='Header-main'>
            <h1 className='HeaderMain-title'>
                {props.title}
            </h1>
            <p className='HeaderMain-text'>
                {props.txt}
            </p>
            <div className='HeaderMain-buttons'>
                <Button buttonWord="DOWNLOAD NOW"/>
                <ParentBtn buttonWord="READ MORE"/>
            </div>
        </div>
    )
}