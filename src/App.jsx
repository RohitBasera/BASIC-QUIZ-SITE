import React, { useState } from 'react'
import Quiz from './Components/Quiz/Quiz'
import SubjectSelect from './Components/SubjectSelect/SubjectSelect'

function App() {
  const [subject, setSubject] = useState(null);

  return (
    <>
      {subject ? (
        <Quiz subject={subject} onBack={() => setSubject(null)} />
      ) : (
        <SubjectSelect onSelect={(s) => setSubject(s)} />
      )}
    </>
  )
}

export default App