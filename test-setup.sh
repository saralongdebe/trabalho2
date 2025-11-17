#!/bin/bash

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}=====================================${NC}"
echo -e "${YELLOW}🧪 TESTE DE VERIFICAÇÃO DO PROJETO${NC}"
echo -e "${YELLOW}=====================================${NC}\n"

# 1. Verificar Node.js
echo -e "${YELLOW}✓ Verificando Node.js...${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}  ✓ Node.js ${NODE_VERSION} encontrado${NC}"
else
    echo -e "${RED}  ✗ Node.js não encontrado. Instale em: https://nodejs.org${NC}"
    exit 1
fi

# 2. Verificar npm
echo -e "${YELLOW}✓ Verificando npm...${NC}"
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo -e "${GREEN}  ✓ npm ${NPM_VERSION} encontrado${NC}"
else
    echo -e "${RED}  ✗ npm não encontrado${NC}"
    exit 1
fi

# 3. Verificar dependências
echo -e "${YELLOW}✓ Verificando dependências...${NC}"
if [ -d "node_modules" ]; then
    echo -e "${GREEN}  ✓ Dependências instaladas${NC}"
else
    echo -e "${YELLOW}  ! Instalando dependências...${NC}"
    npm install
fi

# 4. Verificar estrutura de pastas
echo -e "${YELLOW}✓ Verificando estrutura de pastas...${NC}"
FOLDERS=("config" "controllers" "models" "routes" "views" "public")
for folder in "${FOLDERS[@]}"; do
    if [ -d "$folder" ]; then
        echo -e "${GREEN}  ✓ $folder/ existe${NC}"
    else
        echo -e "${RED}  ✗ $folder/ não encontrado${NC}"
    fi
done

# 5. Verificar arquivos principais
echo -e "${YELLOW}✓ Verificando arquivos principais...${NC}"
FILES=("index.js" "package.json" ".env" ".env.example" "vercel.json" "README.md")
for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}  ✓ $file existe${NC}"
    else
        echo -e "${RED}  ✗ $file não encontrado${NC}"
    fi
done

# 6. Verificar MongoDB
echo -e "${YELLOW}✓ Verificando conexão com MongoDB...${NC}"
if command -v mongod &> /dev/null; then
    echo -e "${GREEN}  ✓ MongoDB encontrado${NC}"
else
    echo -e "${YELLOW}  ! MongoDB não está instalado (OK para Vercel)${NC}"
fi

# 7. Verificar Git
echo -e "${YELLOW}✓ Verificando Git...${NC}"
if command -v git &> /dev/null; then
    GIT_STATUS=$(cd . && git status 2>&1)
    if [[ $GIT_STATUS == *"On branch"* ]]; then
        echo -e "${GREEN}  ✓ Repositório Git inicializado${NC}"
    else
        echo -e "${YELLOW}  ! Git não foi inicializado ainda${NC}"
    fi
else
    echo -e "${RED}  ✗ Git não encontrado${NC}"
fi

# 8. Verificar variáveis de ambiente
echo -e "${YELLOW}✓ Verificando arquivo .env...${NC}"
if grep -q "MONGODB_URI" .env; then
    MONGO_URI=$(grep "MONGODB_URI" .env | cut -d'=' -f2)
    echo -e "${GREEN}  ✓ MONGODB_URI configurado${NC}"
else
    echo -e "${RED}  ✗ MONGODB_URI não encontrado no .env${NC}"
fi

# 9. Resumo
echo -e "\n${YELLOW}=====================================${NC}"
echo -e "${GREEN}✅ VERIFICAÇÕES CONCLUÍDAS!${NC}"
echo -e "${YELLOW}=====================================${NC}\n"

echo -e "${GREEN}Próximos passos:${NC}"
echo -e "  1. Inicie o MongoDB: ${YELLOW}mongod${NC}"
echo -e "  2. Rode o servidor: ${YELLOW}npm start${NC}"
echo -e "  3. Acesse: ${YELLOW}http://localhost:3001${NC}"
echo -e "  4. Painel admin: ${YELLOW}http://localhost:3001/admin${NC}"
echo ""
echo -e "${YELLOW}Para fazer deploy:${NC}"
echo -e "  1. Leia: ${YELLOW}cat DEPLOYMENT.md${NC}"
echo -e "  2. Siga os passos do guia"
echo ""
