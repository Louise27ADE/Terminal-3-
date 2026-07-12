import { useRef, useState } from 'react'
import { api } from '../../api/client.js'

export default function ImageUpload({ value, onChange, label = 'Image' }) {
  const inputRef = useRef(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState(null)

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError(null)
    try {
      const { url } = await api.uploadImage(file)
      onChange(url)
    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div className="image-upload">
      <label className="field">
        <span>{label}</span>
        <div className="image-upload__row">
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="URL ou uploadez un fichier"
          />
          <button
            type="button"
            className="btn btn--ghost"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
          >
            {uploading ? 'Envoi…' : 'Uploader'}
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            hidden
            onChange={handleFile}
          />
        </div>
      </label>
      {error && <p className="admin-alert admin-alert--error">{error}</p>}
      {value && <img src={value} alt="" className="admin-preview-img" />}
    </div>
  )
}
