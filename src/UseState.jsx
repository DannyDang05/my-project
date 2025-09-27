import {useState} from 'react'
function UseState(){
    const [name,setName] = useState();
    const updateName = () =>{
        setName("Danny Dang")
    }
    const [age,setAge] = useState(0);
    const increase = () =>{
        setAge(age+1);
    }

    return (
        <div>
            <p>My name is : {name}</p>
            <button onClick={updateName}>click on me </button>
            <p>Age : {age}</p>
            <button onClick = {increase}>click to increase age</button>
        </div>
    )
}
export default UseState