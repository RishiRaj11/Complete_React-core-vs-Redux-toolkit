import { FETCH_POST_FAILURE, FETCH_POST_REQUEST, FETCH_POST_SUCCESS } from "./action";

const inialState={
    loading:false,
    post:null,
    error:null
}
export default function postReducer(state=inialState,action){
    switch(action.type){
        case FETCH_POST_REQUEST:
            return {...state,loading:true,error:null}
        case FETCH_POST_SUCCESS:
            return {loading:false,error:null,post:action.payload}    
        case FETCH_POST_FAILURE:
            return {loading:false,error:action.payload,post:null}
        default:
            return state
        }

}