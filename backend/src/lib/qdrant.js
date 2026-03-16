import { QdrantClient } from '@qdrant/js-client-rest'
import dotenv from 'dotenv'
dotenv.config()

// This is our connection to the Qdrant vector database
// Think of it like a mongoose connection but for vectors
const client = new QdrantClient({
  url: process.env.QDRANT_URL,
  apiKey: process.env.QDRANT_API_KEY,
})

// The name of our collection — like a table in SQL
// All of Echo's document chunks will live here
const COLLECTION_NAME = 'echo-documents'

// Vector size must match the embedding model output size
// gemini-embedding-001 osputs 3072 dimensions
const VECTOR_SIZE = 3072

export async function initCollection() {
  try {
    // Check if collection already exists
    const collections = await client.getCollections()
    const exists = collections.collections.some(
      (c) => c.name === COLLECTION_NAME
    )

    if (!exists) {
      // Create it if it doesn't exist
      await client.createCollection(COLLECTION_NAME, {
        vectors: {
          size: VECTOR_SIZE,
          distance: 'Cosine', // Cosine similarity — best for text
        },
      })
      console.log(`Collection "${COLLECTION_NAME}" created`)
    } else {
      console.log(`Collection "${COLLECTION_NAME}" already exists`)
    }
  } catch (error) {
    console.error('Failed to init Qdrant collection:', error)
    throw error
  }
}

export { client, COLLECTION_NAME }