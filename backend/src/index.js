import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import chatRouter from './routes/chat.js'
import ingestRouter from './routes/ingest.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

// Routes
app.use('/api/chat', chatRouter)
app.use('/api/ingest', ingestRouter)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Echo backend is running' })
})

app.listen(PORT, () => {
  console.log(`Echo backend running on http://localhost:${PORT}`)
})