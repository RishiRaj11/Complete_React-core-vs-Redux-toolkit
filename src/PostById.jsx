import React from 'react'
import { useSelector } from 'react-redux'
const PostById = () => {
    const {loading,post}=useSelector(state=>state.post)
  return (
    <div>
        {
            loading?<h1>Loading...</h1>:<p>{post?.body}</p>
        }
    </div>
  )
}

export default PostById