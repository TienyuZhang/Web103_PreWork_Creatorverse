// src/pages/ViewCreator.jsx
import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from '../client'

const ViewCreator = () => {
  const { id: nameParam } = useParams()
  const [creator, setCreator] = useState(null)

  useEffect(() => {
    const fetchCreator = async () => {
      const { data, error } = await supabase
        .from('creators')
        .select()
        .eq('name', decodeURIComponent(nameParam))
        .single()

      if (error) {
        console.error('Error fetching creator:', error)
      } else {
        setCreator(data)
      }
    }

    fetchCreator()
  }, [nameParam])

  if (!creator) return <p style={{ color: 'white', textAlign: 'center', marginTop: '2rem' }}>Loading...</p>

  return (
    <div className="creator-view">
      <h2>{creator.name}</h2>
      {creator.imageURL && (
        <img
          src={creator.imageURL}
          alt={creator.name}
          style={{ width: '300px', borderRadius: '8px', marginBottom: '1rem' }}
        />
      )}
      <p>{creator.description}</p>
      <a
        href={creator.url}
        target="_blank"
        rel="noopener noreferrer"
        className="creator-link"
      >Visit Channel</a>
      <br />
        <Link to={`/edit/${encodeURIComponent(creator.name)}`} className="creator-edit-link">
        Edit
        </Link>
    </div>
  )
}

export default ViewCreator
