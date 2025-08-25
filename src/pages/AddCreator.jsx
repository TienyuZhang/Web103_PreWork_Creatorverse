// src/pages/AddCreator.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../client'

const AddCreator = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    url: '',
    description: '',
    imageURL: ''
  })

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async e => {
    e.preventDefault()

    const { error } = await supabase.from('creators').insert([form])

    if (error) {
      console.error('Insert error:', error)
      alert('Failed to add creator. See console for details.')
    } else {
      navigate('/')
    }
  }

  return (
    <form className="creator-form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="url"
        placeholder="Channel URL"
        value={form.url}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
        rows="4"
      />
      <input
        name="imageURL" // ✅ corrected name
        placeholder="Image URL (optional)"
        value={form.imageURL}
        onChange={handleChange}
      />
      <button type="submit">Add Creator</button>
    </form>
  )
}

export default AddCreator

