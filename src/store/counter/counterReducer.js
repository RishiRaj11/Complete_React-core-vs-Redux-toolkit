import { DECREMENT, INCREMENT, INCREMENT_BY, RESET } from "./action";

const inialState={
    count:0
}
export  function reducer(state=inialState,action){
    switch(action.type){
        case INCREMENT:
            return {count:state.count+1}
        case DECREMENT:
            return {count:state.count-1}    
        case INCREMENT_BY:
            return {count:state.count+action.payload}
        case RESET:
            return {count:0}    
        default:
            return state
    }    
}