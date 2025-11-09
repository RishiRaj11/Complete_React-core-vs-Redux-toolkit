import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchPost=createAsyncThunk("post/fetchPost",async()=>{
    const res =await fetch("https://jsonplaceholder.typicode.com/posts/1");
    return await res.json()
})

const postSlice=createSlice({
    name:"post",
    initialState:{
        loading:false,
        error:null,
        post:null
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchPost.pending,(state,action)=>{
            state.loading=true,
            state.error=null;
        })
        .addCase(fetchPost.fulfilled,(state,action)=>{
            state.loading=false,
            state.error=null;
            state.post=action.payload
        })
        .addCase(fetchPost.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.payload;
            state.post=null
        })
    }
})

export default postSlice.reducer