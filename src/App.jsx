import { useState } from 'react'
import { useRoutes } from 'react-router-dom'
// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import ShowCreators from './pages/ShowCreators'
import ViewCreator from './pages/ViewCreator'
import EditCreator from './pages/EditCreator'
import AddCreator from './pages/AddCreator'
import './App.css'
import background from './NightSky.jpg' // Import the background image

function App() {
  return (
    <div className="app-container" style={{ backgroundImage: `url(${background})` }}>
      <Router>
        <header className="header">
          <h1>CREATORVERSE</h1>
          <nav className="nav-buttons">
            <Link to="/">View All Creators</Link>
            <Link to="/add">Add Creator</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<ShowCreators />} />
            <Route path="/add" element={<AddCreator />} />
            <Route path="/view/:id" element={<ViewCreator />} />
            <Route path="/edit/:id" element={<EditCreator />} />
          </Routes>
        </main>
      </Router>
    </div>
  )
}

export default App

