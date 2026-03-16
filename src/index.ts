import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { streamText } from 'hono/streaming'

const app = new Hono()

app.use('*', cors()) // allow CORS for testing

app.get('/', (c) => {
  return c.text('Ratex is running! Visit https://github.com/ravvdevv/ratext')
})

// Define POST endpoint
app.post('/text', async (c) => {
  try {
    const { prompt, system, stream } = await c.req.json()
    if (!prompt) return c.json({ error: 'Missing prompt' }, 400)

    // Construct the Pollinations.ai URL with prompt and optional parameters
    const url = new URL(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`)
    if (system) {
      url.searchParams.set('system', system)
    }
    if (stream) {
      url.searchParams.set('stream', 'true')
    }

    const response = await fetch(url.toString())

    if (!response.ok) {
      return c.json({ error: 'Failed to fetch from Pollinations', status: response.status }, 500)
    }

    if (stream) {
      return streamText(c, async (stream) => {
        const reader = response.body?.getReader()
        if (!reader) {
          await stream.write('Error: Response body is null')
          return
        }

        const decoder = new TextDecoder()
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          await stream.write(decoder.decode(value, { stream: true }))
        }
      })
    }

    const result = await response.text()
    return c.json({ prompt, system, result })
  } catch (err: any) {
    return c.json({ error: err.message }, 500)
  }
})

export default app