import { useState } from "react";

function Guess(){
  const [num,setnum]=useState()
  const handlebtn=()=>{
    setnum(Math.round(Math.random()*10))
  }
  return(
    <>
    <p>{num}</p>
    <button onClick={handlebtn}>guess</button>
    </>
  )
}
export {Guess}