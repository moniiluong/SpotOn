import './Home.css'
import ChatWidget from '../assets/chatBox'
import NavBar from '../assets/navBar'


function Home() {
    return(
        <div>
            <NavBar />
            <div className="header">    
                <div className=''>
                    <h1>Welcome To SpotOn</h1>
                </div>
            </div>
            <div className='mainBody'>
                <div className="introduction">
                    <h1>Our mission</h1>
                    <p>To provide the best studying location around you</p>
                </div>
                <h1 className='teamHeading'>Our Target</h1>
                <h1 className='teamHeading'>Our Team</h1>
            </div>
        </div>
    )
}

export default Home