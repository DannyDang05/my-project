import { useState } from "react";
import  './ColorPicker.css';
function ColorPick (){
    const [color,setColor] = useState("#FFFFFF");
    function selectColor(event){
        setColor(event.target.value)

    }
    return (
        <div className ='DivTong'>
            <h1 className="title"> Color Picker</h1>
            <div className="colordisplay" style={{backgroundColor: color}}>
                <p>Selected Color: {color}</p>
            </div>
            <label>Select a color</label>
            <input type="color" value={color} onChange={selectColor}></input>
        </div>
        
    );
}
export default ColorPick