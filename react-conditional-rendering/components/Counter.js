import {useState} from 'react'


const Counter = ({counterName, children: applecounter}) => {
    const [count, setCount] = useState(0)
    console.log(applecounter)
  return (
    <div style={{textAlign: 'center'}}>
        <h1>{count}</h1>
        <button onClick={()=>{
           setCount(count+1) /* -- this wont increase count two times if you call two times, as count is state used for first time */
         /*   setCount((previousState) => previousState + 1)
           setCount((previousState) => previousState + 1) // this will increase , because previousState is not const. This is kind of batch update */
        }}>Increase Count
        </button>
        {
          applecounter
        }

    </div>
  )
}

export default Counter
