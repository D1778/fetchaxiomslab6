import React, { useEffect, useState } from 'react'
import './index.css'
import Home from './pages/Home.jsx';
import Contact from './pages/Contact.jsx';
import { fetchBreeds } from './services/api'
import BreedCard from './components/BreedCard'



export default function App() {
  const [breeds, setBreeds] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [route, setRoute] = useState('home') // 'home' | 'contact'

 
  useEffect(() => {
    let mounted = true
    setLoading(true)
    setError(null)

    fetchBreeds()
      .then((res) => {
        console.log('fetchBreeds response:', res)
       
        const items = res?.data?.data ?? res?.data ?? []
        if (mounted) setBreeds(items)
      })
      .catch((err) => {
        console.error('fetchBreeds error:', err)
        if (mounted) setError(err.message || String(err))
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => { mounted = false }
  }, [])


  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Nav */}
        <nav className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <span className=" w-10 h-10 bg-slate-800 text-white rounded-full flex items-center justify-center font-bold">D</span>
            <div>
              <div className="text-lg font-semibold text-slate-800">Dog Breed Explorer</div>
              <div className="text-xs text-slate-500">Browse breeds from the public Dog API</div>
            </div>
          </div>

          <div className="space-x-4">
            <button
              onClick={() => setRoute('home')}
              className={`px-3 py-2 rounded ${route === 'home' ? 'bg-slate-800 text-white' : 'text-slate-700 hover:bg-slate-100'}`}
              aria-current={route === 'home' ? 'page' : undefined}
            >
              Home
            </button>

            <button
              onClick={() => setRoute('contact')}
              className={`px-3 py-2 rounded ${route === 'contact' ? 'bg-slate-800 text-white' : 'text-slate-700 hover:bg-slate-100'}`}
              aria-current={route === 'contact' ? 'page' : undefined}
            >
              Contact
            </button>
          </div>
        </nav>

        {/* Page content */}
        {route === 'contact' ? (
          <Contact />
        ) : (
          <>
            <header className="mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Explore Breeds</h2>
              <p className="text-slate-600">Browse breeds fetched from the public Dog API.</p>
            </header>

            {loading && <div className="text-center py-12">Loading breeds…</div>}
            {error && <div className="text-red-600">Error: {error}</div>}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {breeds.map((b) => (
                <BreedCard key={b.id ?? b._id ?? b.name} breed={b} />
              ))}
            </div>
          </>
        )}

        <footer className="mt-8 text-sm text-slate-500">Data from dogapi.dog</footer>
      </div>
    </div>
  )
}