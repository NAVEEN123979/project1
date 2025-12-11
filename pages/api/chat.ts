import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { prompt, params } = req.body || {}
    const key = process.env.OPENAI_API_KEY
    if (key) {
      // If user provides OPENAI_API_KEY, they can implement forwarding here.
      // For safety this example returns a message instructing how to enable real API usage.
      return res.status(200).json({ text: `(OpenAI key detected) To enable real responses, implement server-side call to OpenAI using the key in .env.local.` })
    } else {
      // Mock response generation
      const text = `This is a mock streamed reply. You asked: ${prompt}`
      return res.status(200).json({ text })
    }
  } catch (err) {
    return res.status(500).json({ error: 'Server error' })
  }
}
