import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'

const app = new Hono<{ Bindings: CloudflareBindings }>()

app.use(logger())
app.use('/api/*', cors())

app.get('/', (c) => c.json({ name: 'memocart-server', status: 'ok' }))

app.get('/health', (c) => c.text('ok'))

app.notFound((c) => c.json({ error: 'Not Found' }, 404))

app.onError((err, c) => {
  console.error(err)
  return c.json({ error: 'Internal Server Error' }, 500)
})

export default app
