# 🚀 GUIA COMPLETO: GITHUB + VERCEL

## PARTE 1: SUBIR PARA GITHUB

### Passo 1: Criar repositório no GitHub

1. Acesse **https://github.com/new**
2. Preencha:
   - **Repository name**: `supermercado-dia-a-dia` (ou outro nome)
   - **Description**: Sistema de gerenciamento de supermercado
   - **Public** (recomendado para Vercel)
   - Não inicializar com README (já temos um)
3. Clique em **Create repository**

### Passo 2: Conectar seu repositório local com o GitHub

Após criar o repositório, você receberá instruções. Execute:

```bash
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/supermercado-dia-a-dia.git
git push -u origin main
```

Substitua:
- `SEU_USUARIO` pelo seu usuário do GitHub
- `supermercado-dia-a-dia` pelo nome do seu repositório

**Resultado esperado**:
```
Enumerating objects: 28, done.
Counting objects: 100% (28/28), done.
...
To https://github.com/SEU_USUARIO/supermercado-dia-a-dia.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

✅ Seu código está no GitHub!

---

## PARTE 2: CONFIGURAR MONGODB ATLAS (Banco em Nuvem)

### Passo 1: Criar conta no MongoDB Atlas

1. Acesse **https://www.mongodb.com/cloud/atlas**
2. Clique em **Sign Up** e crie sua conta gratuita
3. Após confirmar email, faça login

### Passo 2: Criar um Cluster Grátis

1. Clique em **Create a Project**
2. Nome: `supermercado`
3. Clique em **Create Project**
4. Clique em **Build a Database**
5. Escolha o plano **FREE** (M0)
6. Escolha a região mais próxima (ex: São Paulo)
7. Clique em **Create**
8. Aguarde criação (leva alguns minutos)

### Passo 3: Criar Usuário de Banco de Dados

1. Na esquerda, clique em **Database Access**
2. Clique em **Add New Database User**
3. Preencha:
   - **Username**: `admin` (ou outro nome)
   - **Password**: Crie uma senha forte
   - **Database User Privileges**: `Built-in Role: Atlas admin`
4. Clique em **Add User**

### Passo 4: Permitir Conexão

1. Na esquerda, clique em **Network Access**
2. Clique em **Add IP Address**
3. Selecione **Allow access from anywhere** (para Vercel funcionar)
4. Clique em **Confirm**

### Passo 5: Pegar a String de Conexão

1. Clique em **Databases**
2. Clique no botão **Connect** do seu cluster
3. Escolha **Drivers**
4. Copia a string de conexão (começará com `mongodb+srv://`)
5. Substitua `<username>` e `<password>` pelos dados que criou
6. Guarde esta URL! 🔐

Exemplo final:
```
mongodb+srv://admin:sua_senha_aqui@cluster.mongodb.net/supermercado?retryWrites=true&w=majority
```

---

## PARTE 3: DEPLOY NA VERCEL

### Passo 1: Conectar Vercel com GitHub

1. Acesse **https://vercel.com**
2. Clique em **Sign Up** (ou Sign In se tiver conta)
3. Escolha **Continue with GitHub**
4. Autorize Vercel a acessar seu GitHub
5. Selecione os repositórios (ou autorize todos)

### Passo 2: Importar Projeto

1. Clique em **New Project**
2. Procure por `supermercado-dia-a-dia`
3. Clique em **Import**

### Passo 3: Configurar Variáveis de Ambiente

1. Você verá a opção **Environment Variables**
2. Adicione:
   
   **Variable Name**: `MONGODB_URI`
   **Value**: (Cole a string do MongoDB que copiou)
   
   Exemplo:
   ```
   mongodb+srv://admin:sua_senha_aqui@cluster.mongodb.net/supermercado?retryWrites=true&w=majority
   ```

3. Adicione outra:
   
   **Variable Name**: `NODE_ENV`
   **Value**: `production`

4. Clique em **Add**

### Passo 4: Deploy

1. Clique em **Deploy**
2. Aguarde o build (leva 1-2 minutos)
3. Quando terminar, você verá: ✅ **Congratulations!**

### 🎉 Seu site está online!

A URL será algo como:
```
https://supermercado-dia-a-dia.vercel.app
```

---

## TESTANDO O SITE

### Funcionalidades para testar:

✅ **Site Público** (`/`)
- Abra `https://seu-projeto.vercel.app/`
- Veja os produtos listados
- Clique em um produto para ver detalhes
- Use a busca em `/produtos`

✅ **Painel Admin** (`/admin`)
- Abra `https://seu-projeto.vercel.app/admin`
- Gerencie usuários
- Gerencie produtos
- Teste upload de imagens

### Possíveis Problemas e Soluções:

| Problema | Solução |
|----------|---------|
| **Imagens não aparecem** | Adicione storage em nuvem (Cloudinary, AWS S3) |
| **Erro 504** | Verificar logs: Dashboard > Project > Deployments |
| **Banco não conecta** | Verificar MONGODB_URI nas variáveis de ambiente |
| **Página em branco** | Verificar console no navegador (F12) |

---

## PRÓXIMAS MELHORIAS

Para produção, considere:

1. **Armazenamento de imagens na nuvem** (Cloudinary é grátis)
2. **Autenticação com JWT**
3. **Validação de dados com Joi**
4. **Senhas criptografadas com bcrypt**
5. **CORS configurado**

---

## 📞 TROUBLESHOOTING

### "Cannot find module 'dotenv'"
```bash
npm install
```

### "ECONNREFUSED" ao conectar no banco
- Verificar se MONGODB_URI está correto
- Verificar se IP está permitido no MongoDB Atlas

### Deploy falha com erro 502
```bash
npm run build
npm start
```

### Quer fazer alterações?

1. Altere o código localmente
2. `git add .`
3. `git commit -m "Minha alteração"`
4. `git push`
5. Vercel faz redeploy automaticamente! 🚀

---

**Status**: ✅ Projeto Pronto! 🎉

Se tiver dúvidas, consulte:
- [Documentação Express.js](https://expressjs.com)
- [Documentação MongoDB](https://docs.mongodb.com)
- [Documentação Vercel](https://vercel.com/docs)
- [Documentação Mongoose](https://mongoosejs.com)
