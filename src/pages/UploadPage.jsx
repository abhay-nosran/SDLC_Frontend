import React, { useState, useRef } from 'react'
import UploadBox from '../components/UploadBox'

function formatBytes(bytes){
  if(bytes===0) return '0 B'
  const k = 1024, sizes = ['B','KB','MB','GB'], i = Math.floor(Math.log(bytes)/Math.log(k))
  return parseFloat((bytes / Math.pow(k,i)).toFixed(2)) + ' ' + sizes[i]
}

export default function UploadPage(){
  const [files, setFiles] = useState([])
  const listRef = useRef(null)

  const handleUploaded = (fileMeta) => {
    setFiles(prev => [fileMeta, ...prev])
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Document Upload</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-4 bg-white rounded shadow">
          <UploadBox onUploaded={handleUploaded} />
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-medium mb-2">Uploaded Documents</h3>
          <div ref={listRef} className="space-y-2">
            {files.length===0 && <div className="text-sm text-gray-500">No uploads yet.</div>}
            {files.map((f, idx) => (
              <div key={idx} className="p-2 border rounded flex justify-between items-center">
                <div>
                  <div className="font-medium">{f.name}</div>
                  <div className="text-xs text-gray-500">{f.date} • {formatBytes(f.size)}</div>
                </div>
                <div className="text-sm text-green-600">{f.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
