import React,{useState,useRef,useEffect} from "react";

function StopWatch(){

    const [isRunning,setIsRunning] = useState(false);
    const [elapsedtime,setelapsedTime] = useState(0);
    const intervelIdRef = useRef(null);
    const startTimeref = useRef(0);

    useEffect(() =>{
        if(isRunning){
           intervelIdRef.current =  setInterval(() => {
                setelapsedTime(Date.now() - startTimeref.current)
            },10)
        }

        return () =>{
            clearInterval(intervelIdRef.current);
        }

    },[isRunning])


    function start(){
        setIsRunning(true);
        startTimeref.current = Date.now() - elapsedtime;

        }
    function stop(){
        setIsRunning(false);
    }
    function reset(){
        setelapsedTime(0);
        setIsRunning(false);
    }
    function formatTime(){
        let hours = Math.floor(elapsedtime / (1000* 60 * 60))
        let minutes = Math.floor(elapsedtime / (1000 * 60) % 60)
        let seconds = Math.floor(elapsedtime / (1000 %60))
        let millieseconds = Math.floor(elapsedtime % 1000 / 10)
        return `${minutes}:${seconds}:${millieseconds}`;
    }


    return(
      <div className="stop-watch">
        <div className="display">{formatTime()}</div>
        <div className="controls">
            <button className="button-start" onClick={start}>Start</button>
            <button className="button-stop" onClick={stop}>stop</button>
            <button className="button-reset" onClick={reset}>reset</button>
        </div>
      </div>
    );
}

export default  StopWatch