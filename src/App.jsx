import { useDispatch, useSelector } from "react-redux"
import { increment } from "./slicer"

function App() {
  let value=useSelector((prev)=>prev.count)
  console.log(value)

  let d=useDispatch()
  return (
    <>
      <h1>
        {value}
      </h1>

      <button onClick={()=>{
        d(increment())
      }}>
        Add
      </button>
    </>
  )
}

export default App
