import {useState} from 'react'

export default function App() {
const[count,setcount]=useState<number>(0);
const increment=():void=>{
  setcount(count+1);

};
  return (
    <div>
      <h1>React+TypeScript Example-2500080272-Ankita</h1>
      <h2>Count:{count}</h2>
      <button onClick={increment}>Increment</button>
    </div>
  )
}
