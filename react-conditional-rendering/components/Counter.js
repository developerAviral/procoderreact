import {useState} from 'react'
import styles from './Counter.module.css' // Styles CC module to not apply style on whole page


const Counter = ({counterName, children: applecounter}) => {
    const [count, setCount] = useState(0)
    console.log(applecounter)
  return (
    <div style={{textAlign: 'center'}}>
        <h1 className = {styles['text-x1']}>{count}</h1>  {/* Styles having class name as "-" in name needs to be plugged in this way styles['classname']*/}
        <button
        className={[styles.button, styles['text-x1']].join(' ')}  /* Multiple css classess needs to be passed in form of array*/ 
        onClick={()=>{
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
