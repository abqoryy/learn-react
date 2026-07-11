
export default function CardInterest(props) {
    return(

    <div className="card" 
            style={{backgroundImage: `linear-gradient(
            to bottom, 
            rgba(0,0,0,0) 0%, 
            rgba(0,0,0,1) 100%),  
            url(${props.img.src})`
        }}>
            
            <h3>{props.title}</h3>
            
        </div>
    )
}