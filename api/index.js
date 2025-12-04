import { createServer } from 'http';
import serverless from 'serverless-http'
import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import session from 'express-session'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const app = express()

// Carrega variáveis de ambiente
dotenv.config()

// 🔗 Conexão com MongoDB (conexão local fallback)
const mongoUrl = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/supermercado'
mongoose.connect(mongoUrl)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Erro MongoDB:', err))

// Middleware para entender body do formulário
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.set('view engine', 'ejs')

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Servir arquivos estáticos e views (paths explícitos)
app.use(express.static(join(__dirname, '../public')))
app.set('views', join(__dirname, '../views'))

import routes from '../routes/route.js'

// Configuração da sessão (use SESSION_SECRET em produção)
app.use(session({
  secret: process.env.SESSION_SECRET || 'troque_estachave',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}))

// Disponibiliza usuário atual nas views (se for usado em controllers)
app.use((req, res, next) => {
  res.locals.currentUser = req.session?.userNome || null
  next()
})

// Rotas principais
app.use(routes)

// Fornecer compatibilidade com Vercel (serverless) e também suportar execução local
const PORT = process.env.PORT || 3001

// Em ambiente Vercel a função serverless será usada. Quando rodamos localmente com `node index.js`
// iniciamos o HTTP server para desenvolvimento local.
if (!process.env.VERCEL && process.env.NODE_ENV !== 'production') {
  const server = createServer(app)
  server.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`))
}

// Exporta handler compatível com serverless (Vercel/@vercel/node)
export const handler = serverless(app)
export default handler