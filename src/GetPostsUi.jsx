
import React, { useState } from 'react'
import { Actions, PostAction } from './Actions'
import { useDispatch, useSelector } from 'react-redux'

function GetPostsUi() {
    const dispstch = useDispatch();

    const loading = useSelector((store) => store.loading);
    const posts = useSelector((store) => store.Posts);
    const error = useSelector((store) => store.error);
    const [state, setState] = useState('');


    if (error) {
        return <p>{error}</p>
    }
    return (
        <div>
            <input type="text" placeholder='enter your title' onChange={(e) => setState(e.target.value)} />
            <button onClick={() => dispstch(PostAction(state))}>Add Post</button><br />
            <button onClick={() => dispstch(Actions())}>Get Posts</button>

            {
                loading && <h2>LOading...</h2>
            }



            <div>
                {
                    posts.map((val) => {
                        return <h4 key={val.id}>{val.title}</h4>
                    })
                }
            </div>
        </div>
    )
}

export default GetPostsUi