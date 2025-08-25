// src/pages/EditCreator.jsx
import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from '../client'

const EditCreator = () => {
  const { id: nameParam } = useParams() // 'id' from URL is actually the name
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    url: '',
    description: '',
    imageURL: ''
  })

  const [loading, setLoading] = useState(true)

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
        setForm(data)
      }

      setLoading(false)
    }

    fetchCreator()
  }, [nameParam])

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async e => {
    e.preventDefault()

    await supabase
      .from('creators')
      .update({
        url: form.url,
        description: form.description,
        imageURL: form.imageURL
      })
      .eq('name', form.name)

    navigate('/')
  }

  const handleDelete = async () => {
    await supabase.from('creators').delete().eq('name', form.name)
    navigate('/')
  }

  if (loading) {
    return <p style={{ color: 'white', textAlign: 'center', marginTop: '2rem' }}>Loading creator...</p>
  }

  return (
    <form className="creator-form" onSubmit={handleSubmit}>
      <input
        name="name"
        value={form.name}
        disabled
        readOnly
        style={{ backgroundColor: '#f0f0f0', cursor: 'not-allowed' }}
      />
      <input
        name="url"
        value={form.url}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        required
        rows="4"
      />
      <input
        name="imageURL"
        value={form.imageURL}
        onChange={handleChange}
      />
      <button type="submit">Update</button>
      <button type="button" className="delete-button" onClick={handleDelete}>
        Delete
      </button>
    </form>
  )
}

export default EditCreator
