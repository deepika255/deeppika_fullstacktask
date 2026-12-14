import { useState } from 'react'

function Student({ name, subject }) {
  const [marks, setMarks] = useState(75)

  function addMark() {
    setMarks((currentMarks) => currentMarks + 1)
  }

  function removeMark() {
    setMarks((currentMarks) => Math.max(0, currentMarks - 1))
  }

  return (
    <section>
      <h2>Student Marks</h2>

      <p><strong>Name:</strong> {name}</p>
      <p><strong>Subject:</strong> {subject}</p>
      <p><strong>Marks:</strong> {marks}</p>

      <button onClick={addMark}>Add Mark</button>
      <button onClick={removeMark}>Remove Mark</button>
    </section>
  )
}

export default Student