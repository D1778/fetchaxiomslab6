import React from 'react'

export default function BreedCard({ breed }) {
  
  const {
    name = 'Unknown',
    // Dog API sometimes places temperament/description in different fields.
    description = breed?.temperament ?? 'No description available',
    life_span = breed?.life_span ?? breed?.lifeSpan ?? 'N/A',
    weight,
    hypoallergenic,
  } = breed || {}

  const formatWeight = (w) => {
    if (!w) return 'N/A'
    if (typeof w === 'string') return w
    if (w.metric) return w.metric + ' kg'
    if (w.imperial) return w.imperial + ' lb'
    if (w.min || w.max) return `${w.min ?? '?'} - ${w.max ?? '?'}`
    return JSON.stringify(w)
  }

  const hypo = (h) => {
    if (h === undefined || h === null) return 'Unknown'
    if (typeof h === 'number') return h ? 'Yes' : 'No'
    if (typeof h === 'string') return h === '1' || h.toLowerCase() === 'yes' ? 'Yes' : 'No'
    return Boolean(h) ? 'Yes' : 'No'
  }

  return (
    <article className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
      <h2 className="text-xl font-semibold mb-1 text-slate-800">{name}</h2>
      <p className="text-sm text-slate-600 mb-3">{description}</p>

      <ul className="text-sm text-slate-700 space-y-1">
        <li><strong>Life span:</strong> {life_span}</li>
        <li><strong>Weight:</strong> {formatWeight(weight)}</li>
        <li><strong>Hypoallergenic:</strong> {hypo(hypoallergenic)}</li>
      </ul>
    </article>
  )
}