import { useState, useEffect } from 'react'

export default function ServerStatus() {
  const [serverStatus, setServerStatus] = useState('checking')
  const [serverUrl, setServerUrl] = useState('')

  useEffect(() => {
    checkServerStatus()
  }, [])

  const checkServerStatus = async () => {
    const serverUrls = [
      'http://localhost:3001/user',
      'http://localhost:3001/user', 
      'http://localhost:3001/user'
    ]

    for (const url of serverUrls) {
      try {
        const response = await fetch(url)
        if (response.ok) {
          setServerStatus('connected')
          setServerUrl(url)
          return
        }
      } catch (err) {
        continue
      }
    }
    
    setServerStatus('disconnected')
  }

  if (serverStatus === 'checking') {
    return (
      <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800 text-sm">🔍 Checking server connection...</p>
      </div>
    )
  }

  if (serverStatus === 'connected') {
    return (
      <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-green-800 text-sm">✅ Server connected: {serverUrl}</p>
      </div>
    )
  }

  return (
    <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
      <div className="text-orange-800 text-sm">
        <p className="font-medium">⚠️ Server not detected - Using fallback mode</p>
        <p className="mt-1">To connect to your server, run:</p>
        <code className="block mt-1 p-1 bg-orange-100 rounded text-xs">
          json-server --watch db.json --port 3001
        </code>
      </div>
    </div>
  )
}