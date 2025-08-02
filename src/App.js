import { useEffect, useState } from "react";
import data from "./data.json";
import ChartWrapper from "./components/ChartWrapper";



function App() {
  const[charts, setCharts]=useState([]);
  useEffect(()=>{
    setCharts(data);
  },[])
  return (
    <div className="App">
     <h1>test</h1>
     {charts.map((chart,index)=>(
      <ChartWrapper key={index} chart={chart}/>
     ))}
    </div>
  );
}

export default App;
