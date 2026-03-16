import { useState } from 'react'
import { sendMessage } from './api/client'

function App() {
  const [message, setMessage] = useState('')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    if (!message.trim()) return
    setLoading(true)
    const data = await sendMessage(message)
    setResponse(data)
    setLoading(false)
  }

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Echo</h1>

      <div style={{ marginTop: '20px' }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask anything..."
          style={{ width: '100%', padding: '10px', fontSize: '16px' }}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          onClick={handleSend}
          disabled={loading}
          style={{ marginTop: '10px', padding: '10px 20px' }}
        >
          {loading ? 'Thinking...' : 'Send'}
        </button>
      </div>

      {response && (
        <div style={{ marginTop: '30px', padding: '20px', background: '#f5f5f5' }}>
          <strong>Answer:</strong>
          <p>{response.answer}</p>
          {response.sources.length > 0 && (
            <div>
              <strong>Sources:</strong>
              {response.sources.map((s, i) => (
                <p key={i}>{s}</p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default App