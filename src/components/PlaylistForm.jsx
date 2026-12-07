import { useState } from 'react'
import './PlaylistForm.css'

function validateField(field, value) {
  if (!value.trim()) {
    return field === 'name'
      ? 'El nombre de la playlist es obligatorio.'
      : 'La descripción es obligatoria.'
  }
  return ''
}

function PlaylistForm({ onCreate, onClose }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState({ name: '', description: '' })
  const [touched, setTouched] = useState({ name: false, description: false })

  const hasErrors = Boolean(errors.name || errors.description)

  const handleNameChange = (event) => {
    const nextValue = event.target.value
    setName(nextValue)
    if (touched.name || errors.name) {
      setErrors((prev) => ({
        ...prev,
        name: validateField('name', nextValue),
      }))
    }
  }

  const handleDescriptionChange = (event) => {
    const nextValue = event.target.value
    setDescription(nextValue)
    if (touched.description || errors.description) {
      setErrors((prev) => ({
        ...prev,
        description: validateField('description', nextValue),
      }))
    }
  }

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const value = field === 'name' ? name : description
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, value),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {
      name: validateField('name', name),
      description: validateField('description', description),
    }

    setTouched({ name: true, description: true })
    setErrors(nextErrors)

    if (nextErrors.name || nextErrors.description) {
      return
    }

    onCreate?.({
      name: name.trim(),
      description: description.trim(),
    })
  }

  return (
    <div
      className="playlist-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="playlist-form-title"
      onClick={onClose}
    >
      <div
        className="playlist-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="playlist-modal-header">
          <h2 id="playlist-form-title" className="playlist-modal-title">
            Crear playlist
          </h2>
          <button
            type="button"
            className="playlist-modal-close"
            onClick={onClose}
            aria-label="Cerrar formulario"
          >
            <span className="icon" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form className="playlist-form" onSubmit={handleSubmit} noValidate>
          <div className="playlist-field">
            <label htmlFor="playlist-name" className="playlist-label">
              Nombre
            </label>
            <input
              id="playlist-name"
              type="text"
              className={
                errors.name ? 'playlist-input has-error' : 'playlist-input'
              }
              placeholder="Ej. Tardes de Vinilo"
              value={name}
              onChange={handleNameChange}
              onBlur={() => handleBlur('name')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'playlist-name-error' : undefined}
            />
            {errors.name && (
              <p id="playlist-name-error" className="playlist-error" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="playlist-field">
            <label htmlFor="playlist-description" className="playlist-label">
              Descripción
            </label>
            <textarea
              id="playlist-description"
              rows={3}
              className={
                errors.description
                  ? 'playlist-input playlist-textarea has-error'
                  : 'playlist-input playlist-textarea'
              }
              placeholder="Describe el ambiente o estilo de esta playlist..."
              value={description}
              onChange={handleDescriptionChange}
              onBlur={() => handleBlur('description')}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? 'playlist-description-error' : undefined
              }
            />
            {errors.description && (
              <p
                id="playlist-description-error"
                className="playlist-error"
                role="alert"
              >
                {errors.description}
              </p>
            )}
          </div>

          <div className="playlist-form-actions">
            <button
              type="button"
              className="playlist-btn-cancel"
              onClick={onClose}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="playlist-btn-submit"
              disabled={hasErrors}
            >
              Guardar playlist
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PlaylistForm
