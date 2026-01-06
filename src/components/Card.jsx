export default function Card({title,instructor,duration,level, children}){
    return(
        <div className="card">
            <h3>{title}</h3>
            <p><strong>Instructor:</strong> {instructor}</p>
            <p> <strong>Duration:</strong> {duration}</p>
            <p><strong>Level:</strong> {level}</p>

            {children}
        </div>
    )
}

