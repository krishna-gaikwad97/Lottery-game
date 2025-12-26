import React from 'react';  
import { useState } from 'react';
import './Lottery.css';
import { generateTicket,sum } from './helper';

export default function Lottery(){
    let[Ticket,setTicket]=useState(generateTicket(3));
    let isWinning=sum(Ticket)===15;

    let newTicket=()=>{
        setTicket(generateTicket(3));   
    }
    return (
        <div>
            <h2>Lottery Component</h2>
            <div className='ticket'>
                <span>{Ticket[0]}</span>
                <span>{Ticket[1]}</span>
                <span>{Ticket[2]}</span>

            </div>
            <button onClick={newTicket}>New Ticket</button>
            <h3>{isWinning ? "Congratulations! You Win!" : "Try Again!"}</h3>
        </div>
    )
}