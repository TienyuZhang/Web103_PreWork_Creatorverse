// src/pages/ShowCreators.jsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../client'

const ShowCreators = () => {
  const [creators, setCreators] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCreators = async () => {
      const { data, error } = await supabase.from('creators').select()
      if (error) {
        console.error('Error fetching creators:', error)
      } else {
        setCreators(data)
      }
      setLoading(false)
    }

    fetchCreators()
  }, [])

  if (loading) {
    return <p style={{ textAlign: 'center', color: 'white' }}>Loading creators...</p>
  }

  if (creators.length === 0) {
    return <p style={{ textAlign: 'center', color: 'white', marginTop: '2rem' }}>No content creators found. Add one to get started!</p>
  }

  return (
    <div className="grid">
      {creators.map((creator) => (
        <div key={creator.name} className="card">
          {creator.imageURL && (
            <img
              src={creator.imageURL}
              alt={creator.name}
              style={{ width: '100%', borderRadius: '8px' }}
            />
          )}
          <h3>{creator.name}</h3>
          <p>{creator.description}</p>
          <a href={creator.url} target="_blank" rel="noopener noreferrer">
            Visit Channel
          </a>
          <br />
          <Link to={`/view/${encodeURIComponent(creator.name)}`}>View</Link>
        </div>
      ))}
    </div>
  )
}

export default ShowCreators
