import dotenv from 'dotenv'
dotenv.config()

import { initCollection, client, COLLECTION_NAME } from './lib/qdrant.js'
import { embedText } from './lib/embeddings.js'

async function test() {
  console.log('1. Connecting to Qdrant...')
  await initCollection()

  console.log('2. Embedding a test sentence...')
  const vector = await embedText('I believe consistency beats motivation')
  console.log(`   Got ${vector.length} numbers back`) // should be 768

  console.log('3. Storing it in Qdrant...')
  await client.upsert(COLLECTION_NAME, {
    points: [
      {
        id: 1,
        vector: vector,
        payload: {
          text: 'I believe consistency beats motivation',
          source: 'test-note.md',
          chunk: 1
        }
      }
    ]
  })
  console.log('   Stored successfully')

  console.log('4. Searching for it...')
  const queryVector = await embedText('what do I think about habits?')
  const results = await client.search(COLLECTION_NAME, {
    vector: queryVector,
    limit: 1
  })
  console.log('   Found:', results[0].payload.text)
  console.log('   Score:', results[0].score)

  console.log('\n✓ Qdrant is working correctly')
}

test().catch(console.error)