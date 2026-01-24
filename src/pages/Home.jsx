import './Home.css'
import ChatWidget from '../assets/chatBox'


function Home() {
    return(
        <div>
            <div className="header">    
                <div className=''>
                    <h1>Welcome To SpotOn</h1>
                </div>
            </div>
            <div className='mainBody'>
                <ChatWidget backendUrl="http://localhost:8000/chat" />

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