import express from 'express'
import dotenv from 'dotenv'
const app = express();

// Carrega variáveis de ambiente
dotenv.config()

app.use(express.urlencoded({extended:true}))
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