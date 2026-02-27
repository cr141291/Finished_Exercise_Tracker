import React, {useState, useEffect} from "react";

function DurationExercise({name}){
    const [seconds, setSeconds]=useState(0);
    const [isRunning, setIsRunning]= useState(false);

    useEffect(()=> {
        let timer;

        if (isRunning){
            timer=setInterval(()=>{
                setSeconds((prev)=>prev+1);
            }, 1000);
        }
        return ()=> clearInterval(timer);
    }, [isRunning]);
    const formatTime=()=>{
        const mins = String(Math.floor(seconds/60)).padStart(2,"0");
        const secs = String(seconds%60).padStart(2,"0");
        return `${mins}:${secs}`;
    };
    return (
        <div>
            <h2>{name}</h2>
            <p>{formatTime()}</p>

            <button onClick={()=> setIsRunning(true)}>
                Start
            </button>

            <button onClick={()=> setIsRunning(false)}>
                Stop
            </button>

            <button onClick={()=>{
                setSeconds(0);
                setIsRunning(false);
            }}>
                Reset
            </button>
        </div>
    );
}

export default DurationExercise;