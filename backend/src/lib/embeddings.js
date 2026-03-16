import { GoogleGenerativeAI } from '@google/generative-ai'
import dotenv from 'dotenv'
dotenv.config()

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

// text-embedding-004 is Gemini's free embedding model
// It converts text into 768 numbers that capture meaning
const embeddingModel = genAI.getGenerativeModel({
  model: 'gemini-embedding-001'
})

export async function embedText(text) {
  const result = await embeddingModel.embedContent(text)
  return result.embedding.values // returns array of 768 numbers
}

export async function embedBatch(texts) {
  // Embed multiple texts at once
  const embeddings = await Promise.all(
    texts.map(text => embedText(text))
  )
  return embeddings
}