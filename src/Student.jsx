function Student(props){
    return(
    <div>
        <p>My name is : {props.name}</p>
        <p>I'm {props.years}</p>
        <p>Student : {props.isStudent ? "Yes" : "No"}</p>
    </div>
    )
}


export default Student