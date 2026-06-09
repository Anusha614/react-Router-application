import React from "react";
import {useParams} from 'react-router-dom'
function User() {
    const {userid} = useParams()
    return (
        <div className=" bg-amber-100 text-3xl text-black"> User: {userid} </div>
    )
}

export default User