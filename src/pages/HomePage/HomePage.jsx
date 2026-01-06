import './HomePage.css'

const HomePage = () => {
    return (
        <div className="container box">
            <div className="profile-picture">
                <img src="./profilepic.png" alt="img..." />
            </div>
            <div className="profile-description">
                <p className='fw-bold text-secondary p-1'>Hello, I'm</p>
                <h1>Vrunda Kamate </h1>
                <h3>Full Stack developer</h3>
                <div className="buttons">
                    <button type="button" className='btn btn-secondary'>Download CV</button>
                    <button type="button" className='btn btn-secondary'>Contact Info</button>
                </div>
            </div>
        </div>
    )
}

export default HomePage;