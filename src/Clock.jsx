import './Clock.css'
import { useState, useEffect } from 'react';
function Clock(){
    const [time,setTime] = useState(new Date())
    useEffect(()=>{
        const intervalid = setInterval(() => {
            setTime(new Date())
        }, 1000);
        return (()=> clearInterval(intervalid))
    },[])
    function formatTime(){
        let hours = time.getHours()
        let minutes = time.getMinutes()
        let seconds = time.getSeconds()
        let cal = ""
        if (hours>12){
            cal = "PM"
        } else cal = "AM"
        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${cal}`

        }
    
    function padZero(num){
        return ((num<10) ? '0':'') + num
    }
    return(
        <div className='clockdiv'>
            <span className='clocktitle'>{formatTime()}</span>
        </div>
    )
}

export default Clock