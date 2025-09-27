import { useEffect, useRef, useState } from 'react'
import './StopWatch.css'
function StopWatch(){
    const [check,setCheck] = useState(false);
    const [timerecord, setTimerecord] = useState(0);
    const lastTime = useRef(null)
    const startTime = useRef(0)
    useEffect(()=>{
    let intervalid; 
    if(check){
        intervalid = setInterval(() => {
            lastTime.current = Date.now() - startTime.current
            setTimerecord(lastTime.current)                
        }, 10);
    }
    return ()=> clearInterval(intervalid);
    },[check])

        

    
    function start(){
        setCheck(true)
        startTime.current = Date.now() - timerecord
    }
    function pause(){
        setCheck(false) 
    }
    function reset(){
        setTimerecord(0)
        setCheck(false)

    
    }
    function formatTime(){
        let hours = Math.floor(timerecord /3600000)
        let minutes = Math.floor((timerecord % 3600000 ) / 60000)
        let seconds = Math.floor((timerecord % 60000) / 1000)
        let miliseconds = Math.floor((timerecord % 1000)/10)
        return `${padzero(hours)}:${padzero(minutes)}:${padzero(seconds)}:${padzero(miliseconds)}`
    }
    function padzero(num){
        return num<10 ? '0'+ num : num
    }

    return(
        <div className = "stopwatchdiv">
            <span className ="time">{formatTime()}</span>
            <div className='allbutton'>
            <button className = "start" onClick={start}>START</button>
            <button className ="pause" onClick={pause}>PAUSE</button>
            <button className="reset" onClick ={reset}>RESET</button>
            </div>
        </div>
    )

}
export default StopWatch