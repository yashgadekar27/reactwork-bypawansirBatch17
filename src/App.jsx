import { createContext, useState } from "react";
import First from "./components/First";

export const DataContext = createContext();
export const CounterContext = createContext();
function App(){
  const [counter,setCounter] = useState(100);
  let dataMessage = "Good Morning..";
  return <>
    <h1>App component...{counter}</h1>
    <DataContext.Provider value={{dataMessage}}>
      <CounterContext.Provider value={{counter,setCounter}}>
       <First/>
      </CounterContext.Provider> 
    </DataContext.Provider>
  </>
}
export default App;