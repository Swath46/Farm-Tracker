'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [farmName, setFarmName] = useState('')
  const [workspace, setWorkspace] = useState('farmer')
  const [fieldName, setFieldName] = useState('')
  const [crop, setCrop] = useState('')
  const [notes, setNotes] = useState('')
  const [acres, setAcres] = useState('')
  const [message, setMessage] = useState('')

  async function handleSave() {
    setMessage('Saving...')

    if (!farmName || !fieldName) {
      setMessage('Farm name and field name are required.')
      return
    }

    try {
      // 1. Check if the farm already exists
      const { data: existingFarm, error: farmLookupError } = await supabase
        .from('farms')
        .select('id')
        .eq('name', farmName)
        .eq('workspace', workspace)
        .maybeSingle()

      if (farmLookupError) {
        setMessage(`Error finding farm: ${farmLookupError.message}`)
        return
      }

      let farmId = existingFarm?.id

      // 2. Create the farm if it does not exist
      if (!farmId) {
        const { data: newFarm, error: farmInsertError } = await supabase
          .from('farms')
          .insert({
            name: farmName,
            workspace,
          })
          .select('id')
          .single()

        if (farmInsertError) {
          setMessage(`Error creating farm: ${farmInsertError.message}`)
          return
        }

        farmId = newFarm.id
      }

      // 3. Create the field
      const { error: fieldInsertError } = await supabase.from('fields').insert({
        farm_id: farmId,
        name: fieldName,
        crop,
        notes,
        acres: acres ? Number(acres) : null,
        boundary_geojson: null,
      })

      if (fieldInsertError) {
        setMessage(`Error saving field: ${fieldInsertError.message}`)
        return
      }

      setMessage('Farm and field saved successfully!')

      setFieldName('')
      setCrop('')
      setNotes('')
      setAcres('')
    } catch (e: any) {
      setMessage(`Unexpected error: ${e.message}`)
    }
  }

  return (
    <main style={{ padding: 40, maxWidth: 700 }}>
      <h1>Farm Tracker</h1>
      <p>Supabase connected successfully.</p>

      <div style={{ display: 'grid', gap: 12, marginTop: 24 }}>
        <label>
          Farm name
          <br />
          <input
            value={farmName}
            onChange={(e) => setFarmName(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          />
        </label>

        <label>
          Workspace
          <br />
          <select
            value={workspace}
            onChange={(e) => setWorkspace(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          >
            <option value="farmer">farmer</option>
            <option value="research">research</option>
          </select>
        </label>

        <label>
          Field name
          <br />
          <input
            value={fieldName}
            onChange={(e) => setFieldName(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          />
        </label>

        <label>
          Crop
          <br />
          <input
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          />
        </label>

        <label>
          Acres
          <br />
          <input
            value={acres}
            onChange={(e) => setAcres(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          />
        </label>

        <label>
          Notes
          <br />
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={{ width: '100%', padding: 8, minHeight: 100 }}
          />
        </label>

        <button
          onClick={handleSave}
          style={{ padding: 12, cursor: 'pointer' }}
        >
          Save field record
        </button>

        {message && <p>{message}</p>}
      </div>
    </main>
  )
}