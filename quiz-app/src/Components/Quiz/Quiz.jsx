import React from 'react'
import './Quiz.css'

const Quiz = () => {
  return (
    <div className='container'>
        <h1>Quiz App</h1>
      <hr />
      <h2>1.Which device is used for ineternet connection?</h2>
      <ul>
        <li>Mouse</li>
        <li>Router</li>
        <li>Pen drive</li>
        <li>LAN Cable</li>
      </ul>
    <button>Next</button>
    <div className="index">1 of 5 questions</div>
    </div>
  )
}

export default Quiz
