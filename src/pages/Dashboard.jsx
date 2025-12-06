import React from 'react'

export default function Dashboard(){
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Home</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-medium">Quick Actions</h3>
          <ul className="mt-2 text-sm text-gray-600">
            <li>- Upload documents to vector DB</li>
            <li>- Chat with uploaded docs</li>
          </ul>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-medium">Recent Uploads</h3>
          <div className="mt-3 text-sm text-gray-600">No uploads yet. Go to Document Upload.</div>
        </div>
      </div>
    </div>
  )
}
