import React from 'react'
import { data } from '../../assets/data'
import './SubjectSelect.css'

const SubjectSelect = ({ onSelect }) => {
  return (
    <div className="subject-container">
      <h1>Choose a Subject</h1>
      <div className="subject-grid">
        {Object.keys(data).map((subject) => (
          <div
            key={subject}
            className="subject-card"
            onClick={() => onSelect(subject)}
          >
            <h2>{subject}</h2>
            <p>{data[subject].length} Questions</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SubjectSelect