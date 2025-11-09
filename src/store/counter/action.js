export const INCREMENT="INCREMENT"
export const DECREMENT="DECREMENT"
export const RESET="RESET"
export const INCREMENT_BY="INCREMENT_BY"

//action creator

export const increment=()=>({type:INCREMENT})
export const decrement=()=>({type:DECREMENT})
export const reset=()=>({type:RESET})
export const incrementBy=(value)=>({type:INCREMENT_BY,payload:value})
