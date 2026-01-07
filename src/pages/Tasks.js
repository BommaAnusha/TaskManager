import { useState } from "react";


function Tasks(){
    const[task, setTask] = useState("")
    const[item, setitem] = useState("")

    function handleevent(e){
        setTask(e)
    }

    function additem(){
        return(
            <div>
                
            </div>
        )
    }

    return(
        <div>
            <input type="text" onChange={(e)=>handleevent}></input>
        </div>
    )

}