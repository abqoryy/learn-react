
import instagram from '../assets/instagram.png'
import thread from '../assets/threads.png'
import github from '../assets/github-sign.png'


export default function Footer() {
    return (
        <footer>
            <img src={instagram} alt="Instagram Logo" />
            <img src={thread} alt="Thread Logo" />
            <img src={github} alt="GitHub Logo" />
        </footer>
    )
}