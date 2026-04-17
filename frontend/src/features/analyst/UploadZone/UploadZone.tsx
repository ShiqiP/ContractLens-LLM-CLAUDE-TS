import { useUploadZone } from './useUploadZone'

interface UploadZoneProps {
  fileInputRef: React.RefObject<HTMLInputElement>
  onFileSelect: (file: File) => void
}

export default function UploadZone({ fileInputRef, onFileSelect }: UploadZoneProps) {
  const { isDragging, handleDrop, handleDragOver, handleDragLeave, handleInputChange } =
    useUploadZone(fileInputRef, onFileSelect)

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => fileInputRef.current?.click()}
      className="h-full flex flex-col items-center justify-center rounded-xl cursor-pointer transition-all"
      style={{
        minHeight: 320,
        border: `2px dashed ${isDragging ? '#702ae1' : 'rgba(171,173,174,0.5)'}`,
        background: isDragging ? 'rgba(112,42,225,0.04)' : '#fff',
        boxShadow: isDragging ? '0 0 0 3px rgba(112,42,225,0.12)' : 'none',
      }}
    >
      <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleInputChange} />
      <div className="w-14 h-14 rounded-2xl bg-surface-low flex items-center justify-center mb-4">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="#595c5d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <p className="font-manrope font-semibold text-base text-on-surface mb-1">Upload your contract</p>
      <p className="font-inter text-sm text-on-surface-variant mb-1">Drop a PDF or DOCX file here</p>
      <p className="font-plus-jakarta text-xs text-on-surface-variant">Up to 50MB · PDF, DOCX, scanned images</p>
    </div>
  )
}
