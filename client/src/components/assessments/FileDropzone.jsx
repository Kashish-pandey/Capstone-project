import { useRef, useState } from 'react'
import { formatBytes, validateQuizFile } from '../../utils/fileValidation'
import Button from '../common/Button'

export default function FileDropzone({ file, onFile, error }) {
  const inputRef = useRef(null)
  const [drag, setDrag] = useState(false)

  function applyFile(next) {
    const result = validateQuizFile(next)
    onFile(result.ok ? next : next, result)
  }

  return (
    <div>
      <div
        onDragOver={(event) => {
          event.preventDefault()
          setDrag(true)
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDrag(false)
          const next = event.dataTransfer.files?.[0]
          if (next) applyFile(next)
        }}
        className={`rounded-md border border-dashed px-4 py-8 text-center ${drag ? 'border-brand bg-brand/5' : 'border-line bg-white'}`}
      >
        <p className="font-medium text-ink">Drop a learning material here</p>
        <p className="mt-1 text-sm text-muted">PDF, DOCX, PPTX, or TXT · max 20 MB. The server validates every upload.</p>
        <Button className="mt-4" variant="secondary" onClick={() => inputRef.current?.click()}>
          Browse files
        </Button>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept=".pdf,.docx,.pptx,.txt,application/pdf,text/plain"
          onChange={(event) => {
            const next = event.target.files?.[0]
            if (next) applyFile(next)
          }}
        />
      </div>
      {file ? (
        <div className="mt-3 flex items-center justify-between rounded-md border border-line bg-white px-3 py-2 text-sm">
          <div>
            <p className="font-medium">{file.name}</p>
            <p className="text-xs text-muted">{formatBytes(file.size)}</p>
          </div>
          <Button variant="ghost" onClick={() => onFile(null, { ok: true })}>
            Remove
          </Button>
        </div>
      ) : null}
      {error ? <p className="mt-2 text-sm text-danger">{error}</p> : null}
    </div>
  )
}
