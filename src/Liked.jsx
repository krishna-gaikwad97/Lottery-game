import React from 'react';
import { useState } from 'react';
export default function Liked(){
    const [liked,setliked]=useState(false);

    let Onclick=()=>{
        setliked(!liked);
        console.log(liked);
    }



    return (
        <div>
            <h2 onClick={Onclick}>liked</h2>
            {liked ? <i class="fa-solid fa-heart" style={{color:"red"}}></i> : <i class="fa-regular fa-heart"></i>}

        </div>
    )
}