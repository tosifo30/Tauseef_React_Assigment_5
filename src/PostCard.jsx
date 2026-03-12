import React, { useState } from 'react'
import './SocialPost.css'

const PostCard = () => {

  const [likes, setLikes] = useState(0)
  const [comment, setComment] = useState(0)
  const [share, setshare] = useState(0)

  let handleLike = () => {
    setLikes(likes + 1)
  }
  let handlecomment=()=>{
        setComment(comment+1)
  }
  let handleShare=()=>{
    setshare(share+1)
  }

  return (
    <div className="postCard">

        <div className="postHeader">
            <h2>Tosifo Developer</h2>
            <p>1 mint ago</p>
        </div>

        <div className="postImage">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkCrVGsWGPEkgDOqTplqKutzAgbZo9gUxseg&s" alt="post" />
        </div>

        <div className="postContent">
            <p>
                Learning React is amazing and have so experience in Js also React
            </p>
        </div>

        <div className="postStats">
            <span>👍 {likes} Likes</span>
            <span>💬 {comment} Comment</span>
            <span>🔗 {share} Share</span>
        </div>

        <div className="postActions">
            <button onClick={handleLike}>👍     Like</button>
            <button onClick={handlecomment}>💬 Comment</button>
            <button onClick={handleShare}>🔗 Share</button>
        </div>

    </div>
  )
}

export default PostCard
