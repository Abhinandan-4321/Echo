import { Router } from 'express'

const router = Router()

router.post('/', async (req, res) => {
  // Stub — real ingestion logic coming Day 3
  res.json({
    message: 'Ingest endpoint ready — logic coming soon.',
    chunks: 0
  })
})

export default router