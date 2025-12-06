import React, { useCallback, useState, useRef } from 'react'
import axios from "axios";

function fakeUpload(file, onProgress){
  return new Promise((resolve, reject)=>{
    const total = file.size || 1000000
    let uploaded = 0
    const id = setInterval(()=>{
      uploaded += total * 0.1
      const pct = Math.min(100, Math.round((uploaded/total)*100))
      onProgress(pct)
      if(pct>=100){
        clearInterval(id)
        // simulate API response
        setTimeout(()=>resolve({ success: true, id: Date.now() }), 300)
      }
    }, 200)
  })
}



async function realUpload(file) {
  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await axios.post(
      "http://127.0.0.1:8000/uploadFile/",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 30000, // 30-second timeout
      }
    );

    return res.data; // success
  } catch (err) {
    // structured error handling
    if (err.response) {
      // backend returned non-2xx response
      throw {
        status: err.response.status,
        detail: err.response.data?.detail || "Upload failed",
      };
    } else if (err.request) {
      // no response from server
      throw { status: 0, detail: "No response from server" };
    } else {
      // axios internal / runtime failure
      throw { status: 0, detail: err.message };
    }
  }
}




export default function UploadBox({onUploaded}){
  const [dragOver, setDragOver] = useState(false)
  const [status, setStatus] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const fileInputRef = useRef(null)

  const uploadFile = useCallback(async ()=>{
    if(!selectedFile) return
    setStatus(null)
    setIsUploading(true)
    try{
      await realUpload(selectedFile)
      setStatus('success')
      onUploaded({ name: selectedFile.name, size: selectedFile.size, date: new Date().toLocaleString(), status: 'Uploaded' })
    }catch(e) {
      console.error("Upload error:", e);
      setStatus('failed');
      alert(e.detail || "Upload failed");
    }finally{
      setIsUploading(false)
      setSelectedFile(null)
      // Clear the file input
      if(fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }

  }, [selectedFile, onUploaded])

  const onDrop = (e)=>{
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files && e.dataTransfer.files[0]
    if(file) setSelectedFile(file)
  }

  const onFileChange = (e)=>{
    const file = e.target.files && e.target.files[0]
    if(file) setSelectedFile(file)
  }

  return (
    <div>
      <label className={`block border-2 border-dashed rounded p-6 text-center ${dragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-200 bg-white'}`} onDragOver={(e)=>{e.preventDefault(); setDragOver(true)}} onDragLeave={()=>setDragOver(false)} onDrop={onDrop}>
        <div className="mb-3">
          <strong>Drag & drop</strong> files here or
          <input type="file" onChange={onFileChange} className="hidden" />
        </div>
        <div className="text-sm text-gray-500">Supported: PDF, DOCX, TXT</div>
      </label>

      <div className="mt-4 flex gap-2 items-center">
        <input ref={fileInputRef} type="file" onChange={onFileChange} />
        <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={uploadFile} disabled={isUploading || !selectedFile}>
          {isUploading ? 'Uploading...' : 'Upload'}
        </button>
      </div>

      <div className="mt-4">
        {selectedFile && !isUploading && <div className="text-sm text-gray-600 mb-2">Selected: {selectedFile.name}</div>}
        {status==='success' && <div className="text-sm text-green-600 mt-2">Upload successful</div>}
        {status==='failed' && <div className="text-sm text-red-600 mt-2">Upload failed</div>}
      </div>
    </div>
  )
}
