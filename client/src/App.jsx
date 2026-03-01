import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [jokes, setJokes] = useState([])

  useEffect(() => {
    axios.get('http://localhost:5000/api/jokes')
      .then((response) => {
        console.log("API DATA:", response.data) // 👈 debug line
        setJokes(response.data)
      })
      .catch((error) => {
        console.error("API ERROR:", error)
      })
  }, [])

  return (
    <div>
      <h1>Jokes List</h1>

      {Array.isArray(jokes) ? (
        jokes.map((joke, index) => (
          <div key={index}>
            <h3>{joke.title}</h3>
            <p>{joke.content}</p>
          </div>
        ))
      ) : (
        <p>Loading jokes...</p>
      )}
    </div>
  )
}

export default App