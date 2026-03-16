import { Router } from 'express'
import { GoogleGenerativeAI } from '@google/generative-ai'

const router = Router()

router.post('/', async (req, res) => {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

  const { message } = req.body

  if (!message) {
    return res.status(400).json({ error: 'Message is required' })
  }

  try {
    const result = await model.generateContent(message)
    const response = await result.response
    const text = response.text()

    res.json({
      answer: text,
      sources: []
    })

  } catch (error) {
    console.error('Gemini API error:', error)
    res.status(500).json({ error: 'Something went wrong' })
  }
})

export default router