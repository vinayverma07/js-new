import { useEffect, useState } from "react";

function Clock(){

    const [time, setTime] = useState(new Date().toLocaleTimeString())

    const [show, setShow] = useState(true);

    useEffect(()=>{

        if(!show)
            return;

        const intervalID = setInterval(()=>{
            setTime(new Date().toLocaleTimeString())
            console.log("hii")
        },1000)

        return ()=>{
            clearInterval(intervalID);
        }

    },[show])

    return (
        <>
        <button onClick={()=>setShow(!show)}>{show?"Hide":"Show"}</button>
        {
            show&&<h1>Clock Time : {time}</h1>
        }
        </>
    )
}

export default Clock;