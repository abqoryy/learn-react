import CardInterest from './CardInterest'

export default function Main(props) {
    return (
        <main>
            <div className="about">
                <h2>About</h2>
                <p>
                    I am a frontend developer with a particular interest in making things simple and automating daily tasks. 
                    I try to keep up with security and best practices, and am always looking for new things to learn.
                </p>
            </div>
            <div className="interest">
                <h2>Thing I'm interested in</h2>

                {props.children}
            </div>
            
        </main>
    ) 
}