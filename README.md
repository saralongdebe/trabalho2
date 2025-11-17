# Supermercado Dia a Dia

Sistema completo de gerenciamento de supermercado com painel administrativo e site público.

## Funcionalidades

✅ **Painel Administrativo**
- Gerenciamento de usuários (CRUD)
- Gerenciamento de produtos (CRUD)
- Upload de imagens de produtos
- Busca e filtros

✅ **Site Público**
- Listagem de produtos
- Busca de produtos
- Visualização de detalhes do produto
- Integração com banco de dados em tempo real

## Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MongoDB** - Banco de dados
- **EJS** - Template engine
- **Multer** - Upload de arquivos
- **Mongoose** - ODM para MongoDB

## Instalação

1. Clone o repositório
```bash
git clone <seu-repositorio>
cd supermercado-dia-a-dia-completo
```

2. Instale as dependências
```bash
npm install
```

3. Crie um arquivo `.env` baseado no `.env.example`
```bash
cp .env.example .env
```

4. Configure a variável `MONGODB_URI` no `.env`

## Execução Local

```bash
npm start
```

O servidor rodará em `http://localhost:3001`

## Variáveis de Ambiente

```
MONGODB_URI=mongodb://127.0.0.1:27017/supermercado
NODE_ENV=development
PORT=3001
```

Para usar MongoDB Atlas (nuvem):
```
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/supermercado
```

## Rotas Públicas (Site)

- `GET /` - Home com 12 últimos produtos
- `GET /produtos` - Lista todos os produtos (com busca)
- `GET /produtos/:id` - Detalhes de um produto

## Rotas Administrativas

- `GET /admin` - Dashboard admin
- `GET /admin/usuario/addusuario` - Adicionar usuário
- `POST /admin/usuario/addusuario` - Salvar novo usuário
- `GET /admin/usuario/lstusuario` - Listar usuários
- `GET /admin/usuario/edtusuario/:id` - Editar usuário
- `POST /admin/usuario/edtusuario/:id` - Salvar edição do usuário
- `GET /admin/usuario/delusuario/:id` - Deletar usuário

- `GET /admin/produto/addproduto` - Adicionar produto
- `POST /admin/produto/addproduto` - Salvar novo produto (com upload)
- `GET /admin/produto/lstproduto` - Listar produtos
- `GET /admin/produto/edtproduto/:id` - Editar produto
- `POST /admin/produto/edtproduto/:id` - Salvar edição do produto (com upload)
- `GET /admin/produto/delproduto/:id` - Deletar produto

## Deploy na Vercel

### Pré-requisitos
- Conta no [GitHub](https://github.com)
- Conta no [Vercel](https://vercel.com)
- Banco de dados MongoDB (MongoDB Atlas recomendado)

### Passo 1: Subir para GitHub

```bash
git init
git add .
git commit -m "Primeira versão do Supermercado"
git branch -M main
git remote add origin https://github.com/seu-usuario/seu-repositorio.git
git push -u origin main
```

### Passo 2: Configurar MongoDB Atlas

1. Acesse [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crie uma conta e um cluster gratuito
3. Crie um usuário e pegue a URL de conexão
4. URL será algo como: `mongodb+srv://usuario:senha@cluster.mongodb.net/supermercado`

### Passo 3: Deploy na Vercel

1. Acesse [Vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Selecione seu repositório GitHub
4. Configure as variáveis de ambiente:
   - `MONGODB_URI` = sua URL do MongoDB Atlas
   - `NODE_ENV` = production
5. Clique em "Deploy"

Pronto! Seu site estará disponível em uma URL como `seu-projeto.vercel.app`

## Estrutura do Projeto

```
supermercado-dia-a-dia-completo/
├── index.js                 # Arquivo principal
├── package.json             # Dependências
├── .env                     # Variáveis de ambiente (não fazer commit)
├── .env.example             # Modelo de variáveis de ambiente
├── vercel.json              # Configuração do deploy
├── config/
│   ├── conexao.js          # Conexão com MongoDB
│   └── multer.js           # Configuração de upload
├── controllers/
│   └── controller.js       # Controllers de rotas
├── models/
│   ├── Produto.js          # Modelo de Produto
│   └── Usuario.js          # Modelo de Usuário
├── routes/
│   └── route.js            # Definição de rotas
├── views/
│   ├── admin/              # Templates do painel admin
│   └── site/               # Templates do site público
└── public/
    ├── css/                # Arquivos CSS
    └── uploads/            # Pasta para upload de imagens
```

## Troubleshooting

### Erro de conexão MongoDB
- Verifique se o MongoDB está rodando (`mongod`)
- Verifique a URL no `.env`
- Certifique-se de que o firewall permite conexão

### Imagens não aparecem no site
- Verifique se a pasta `public/uploads/` existe
- Certifique-se de que as permissões estão corretas
- Em produção (Vercel), use um serviço de armazenamento externo (AWS S3, Cloudinary, etc.)

### Erro "ENOENT: no such file or directory"
- Certifique-se de instalar as dependências: `npm install`
- Verifique os caminhos dos arquivos

## Melhorias Futuras

- [ ] Integração com serviço de armazenamento em nuvem (AWS S3, Cloudinary)
- [ ] Sistema de autenticação com JWT
- [ ] Carrinho de compras
- [ ] Área de cliente com histórico de pedidos
- [ ] Sistema de pagamento
- [ ] Notificações por email
- [ ] Dashboard com gráficos de vendas

## Licença

ISC

## Autor

Seu Nome

---

**Status**: ✅ Funcionando | 🚀 Pronto para Produção
