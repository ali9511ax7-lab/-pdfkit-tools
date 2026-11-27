import { useState } from 'react'
import { PDFDocument } from 'pdf-lib'
import { FilePlus, Download, Trash2 } from 'lucide-react'

export default function MergePDF() {
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  function addFiles(event) {
    const selected = Array.from(event.target.files || [])
      .filter(file => file.type === 'application/pdf')

    setFiles(previous => [...previous, ...selected])
    setMessage('')
    event.target.value = ''
  }

  function removeFile(index) {
    setFiles(previous => previous.filter((_, i) => i !== index))
  }

  async function mergeFiles() {
    if (files.length < 2) {
      setMessage('Please select at least two PDF files.')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const mergedPdf = await PDFDocument.create()

      for (const file of files) {
        const bytes = await file.arrayBuffer()
        const pdf = await PDFDocument.load(bytes)
        const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices())

        pages.forEach(page => mergedPdf.addPage(page))
      }

      const result = await mergedPdf.save()
      const blob = new Blob([result], { type: 'application/pdf' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')

      link.href = url
      link.download = 'merged.pdf'
      link.click()

      URL.revokeObjectURL(url)
      setMessage('Your PDF files have been merged successfully!')
    } catch (error) {
      setMessage('Could not merge these files. Please check your PDFs.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{ maxWidth: 700, margin: '60px auto', padding: 20 }}>
      <h1>Merge PDF Files</h1>
      <p style={{ color: '#777', margin: '15px 0 25px' }}>
        Combine multiple PDF files into one document.
      </p>

      <label style={{
        display: 'block',
        padding: 35,
        border: '2px dashed #aaa',
        borderRadius: 15,
        textAlign: 'center',
        cursor: 'pointer'
      }}>
        <FilePlus size={35} />
        <p style={{ marginTop: 12 }}>Choose PDF files</p>
        <input
          type="file"
          accept="application/pdf"
          multiple
          onChange={addFiles}
          style={{ marginTop: 15 }}
        />
      </label>

      {files.map((file, index) => (
        <div key={`${file.name}-${index}`} style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: 12,
          borderBottom: '1px solid #eee'
        }}>
          <span>{index + 1}. {file.name}</span>
          <button onClick={() => removeFile(index)}>
            <Trash2 size={18} />
          </button>
        </div>
      ))}

      <button
        onClick={mergeFiles}
        disabled={loading || files.length < 2}
        style={{
          marginTop: 25,
          padding: 15,
          width: '100%',
          background: '#6554e8',
          color: 'white',
          border: 0,
          borderRadius: 10,
          cursor: 'pointer'
        }}
      >
        {loading ? 'Merging...' : 'Merge PDF'}
        {!loading && <Download size={17} style={{ marginLeft: 8 }} />}
      </button>

      {message && <p style={{ marginTop: 20 }}>{message}</p>}
    </main>
  )
}
