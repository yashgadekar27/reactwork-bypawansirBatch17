import { useContext } from "react";
import Second from "./Second";
import { CounterContext } from "../App";

function First(){
    let {counter,setCounter}= useContext(CounterContext);
    return <>
     <h2>First Compoent...{counter}</h2>
     <Second/>
    </>
}

export default First;