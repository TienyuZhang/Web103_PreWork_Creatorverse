// src/components/Card.jsx
import { Link } from 'react-router-dom'

const Card = ({ creator }) => {
  return (
    <div className="card">
      {creator.imageURL && <img src={creator.imageURL} alt={creator.name} style={{ width: '100%' }} />}
      <h2>{creator.name}</h2>
      <p>{creator.description}</p>
      <a href={creator.url} target="_blank" rel="noopener noreferrer">Visit Channel</a>
      <div>
        <Link to={`/view/${encodeURIComponent(creator.name)}`}>View</Link> |{' '}
        <Link to={`/edit/${encodeURIComponent(creator.name)}`}>Edit</Link>
      </div>
    </div>
  )
}

export default Card
