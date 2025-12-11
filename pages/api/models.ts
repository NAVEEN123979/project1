import { NextApiRequest, NextApiResponse } from 'next'

const models = [
  { id: 'gpt-3.5', name: 'GPT-3.5', description: 'Fast, cheaper' },
  { id: 'gpt-4', name: 'GPT-4', description: 'More capable' },
  { id: 'custom', name: 'Custom', description: 'User uploaded model' }
]

const templates = [
  { id: 'temp-1', name: 'Summarize', prompt: 'Summarize the following text:' },
  { id: 'temp-2', name: 'Rewrite', prompt: 'Rewrite the text to be more formal:' }
]

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({ models, templates })
}
