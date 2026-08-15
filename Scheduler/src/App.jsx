import { useState } from 'react'
import './App.css'

function App() {
  let first = "Bob";
  let second = "Joe";
  let third = "James";
  return (
    <>
    <div className = "top">
      <div className="button">+</div>
      <div></div>
      <div className="button">Dashboard</div>
      <div className="button">Friends</div>
      <div className="button">Groups</div>
      <div></div>
    </div>
    <hr/>
    <div className = "mid">
      <div></div>
      <div className="bigbtn"><div className="flex">Calendar</div></div>
      <div></div>
      <div className="bigbtn">
        <div className="flex">Leaderboard</div>
        <ol>
          <li>{first}:</li>
          <li>{second}:</li>
          <li>{third}:</li>
        </ol>
      </div>
      <div></div>
    </div>

      
    </>
  )
}

export default App
