'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

interface EditableFieldProps {
  value: string | number | null
  onSave: (value: string | number | null) => Promise<void>
  type?: 'text' | 'number' | 'date'
  className?: string
}

export function EditableField({ value, onSave, type = 'text', className = '' }: EditableFieldProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [localValue, setLocalValue] = useState(String(value || ''))
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await onSave(type === 'number' ? (localValue ? parseFloat(localValue) : null) : localValue || null)
      setIsEditing(false)
    } catch (error) {
      console.error('Error saving:', error)
    } finally {
      setIsSaving(false)
    }
  }

  if (isEditing) {
    return (
      <div className="flex gap-2">
        <input
          type={type}
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          className={`px-2 py-1 border border-gray-300 rounded ${className}`}
          disabled={isSaving}
          autoFocus
        />
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-2 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600 disabled:bg-gray-400"
        >
          {isSaving ? '...' : 'OK'}
        </button>
        <button
          onClick={() => {
            setIsEditing(false)
            setLocalValue(String(value || ''))
          }}
          disabled={isSaving}
          className="px-2 py-1 bg-gray-300 text-gray-800 rounded text-sm hover:bg-gray-400 disabled:bg-gray-400"
        >
          ✕
        </button>
      </div>
    )
  }

  return (
    <div
      onClick={() => setIsEditing(true)}
      className={`cursor-pointer px-2 py-1 hover:bg-gray-100 rounded ${className}`}
    >
      {value || '—'}
    </div>
  )
}
