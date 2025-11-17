import express from 'express'
import dotenv from 'dotenv'
import session from 'express-session'
const app = express();

// Carrega variáveis de ambiente
dotenv.config()

// Configurar session
app.use(session({
  secret: 'seu_secret_key_aqui',
  resave: false,
  saveUninitialized: true,
  cookie: { 
    secure: false, // true em HTTPS
    maxAge: 24 * 60 * 60 * 1000 // 24 horas
  }
}))

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.set('view engine', 'ejs')

import{fileURLToPath} from 'url'
import{dirname} from 'path'

const __filename=fileURLToPath(import.meta.url)
const __dirname= dirname(__filename)
app.use(express.static(__dirname + '/public'))
// Define explicit path para as views para evitar problemas quando o processo é iniciado de outro cwd
app.set('views', __dirname + '/views')

import routes from "./routes/route.js"

import './config/conexao.js'

app.use(routes)

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));