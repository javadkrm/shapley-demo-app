import './Customers.css'
import Customer from './Customer/Customer'

export default function Customers () {

    let OurCustomers = [
        {name: 'Jone Due', image: 'mike.jpg'},
        {name: 'Johny Syns', image: 'Aigars.jpg'},
        {name: 'Cristiano Ronaldo', image: 'Aigars.jpg'},
    ]

    return (

        <div className='Customers-container'>
            <h1>
                What Our Customers Say
            </h1>
            <p>
                Integer ut rutrum nulla, sit amet fringilla nisi. Nam nisl velit, vehicula at nibh sed, porttitor sollicitudin ante. Sed justo augue, vestibulum ut efficitur vitae, euismod et justo. Mauris sed mattis ante. Ut ligula lectus, consequat vitae neque ac, gravida hendrerit ante.
            </p>
            <Customer {...OurCustomers[2]}/>
        </div>
    )
}