import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { decrement, increment, incrementBy, reset } from './storeRTK/counter/counterSlice'
import { fetchPost } from './storeRTK/post/postSlice'
// import { fetchPost } from './store/post/action'
// import { decrement, increment, incrementBy, reset } from './store/counter/action'
const Counter = () => {
    const dispatch=useDispatch()
    const count=useSelector(state=>state.counter.count)

  return (
    <div>
    <h2>{count}</h2>
        <button onClick={()=>dispatch(increment())} >INCREMENT</button>
        <button onClick={()=>dispatch(decrement())} >DECREMENT</button>
        <button onClick={()=>dispatch(reset())} >RESET</button>
        <button onClick={()=>dispatch(incrementBy(4))} >INCREMENT BY</button>

        <button onClick={()=>dispatch(fetchPost())} >Get Data</button>
    </div>
  )
}

export default Counter