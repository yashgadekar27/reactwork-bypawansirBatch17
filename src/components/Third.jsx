import { useContext } from "react";
import { CounterContext, DataContext } from "../App";

function Third(){
    let {dataMessage} = useContext(DataContext);
    let {counter,setCounter} = useContext(CounterContext);
    return <>
      <h4>Third Component..{dataMessage} : {counter}</h4>
      <button onClick={()=>{setCounter(counter+1)}}>Increment Counter</button>
    </>
}

export default Third;