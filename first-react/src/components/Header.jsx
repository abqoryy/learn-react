import profilePhoto from '../assets/photo-profile.png'
import email from '../assets/email.png'
import linkedin from '../assets/linkedin.png'


export default function Header() {
    return(
        <header>
            <img src={profilePhoto} alt="Profile Photo" />
            <h1>Muflih Abqori</h1>
            <h3>Fullstack Developer</h3>
            <a href="https://example.com">Clickable Link Text</a>
            <div>
                <button className='email-btn'><img src={email} alt="Email Logo" />Email</button>
                <button className='linkedin-btn'><img src={linkedin} alt="Email Logo" />LinkedIn</button>
            </div>
        </header>
    )
}