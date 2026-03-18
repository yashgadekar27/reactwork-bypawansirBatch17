import { useContext } from "react";
import Third from "./Third";
import { CounterContext, DataContext } from "../App";

function Second(){
    let {counter,setCounter} = useContext(CounterContext);
    let {dataMessage} = useContext(DataContext)
    return <>
      <h3>Second Component...{dataMessage} : {counter}</h3>
      <Third/>
    </>
}

export default Second;