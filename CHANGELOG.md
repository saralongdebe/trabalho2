# Changelog (resumo das alterações recentes)

Data: 2025-11-27

Alterações importantes feitas no projeto:

- Formatação de validade dos produtos: agora a data/hora de `validade` é formatada para `pt-BR` no fuso America/Sao_Paulo nas views (home, produtos, detalhe do produto e lista admin). Isso deixa a data mais legível para usuários do Brasil.

- Atualização de estoque ao finalizar compra: ao processar o checkout, o sistema valida se há estoque suficiente para cada item do carrinho. Quando o pedido é criado com sucesso, o `qtdproduto` é decrementado automaticamente pelo valor comprado.

- Validação de disponibilidade: se algum produto não tiver estoque suficiente, o checkout retorna erro amigável informando qual produto está em falta.

- Uploads / multer: correção para usar caminho absoluto (com base em __dirname) para `public/uploads` — garante consistência independente do cwd.

- Suporte Vercel: `index.js` foi atualizado para exportar um handler serverless (via `serverless-http`) e manter execução local via `node index.js` para desenvolvimento.

Como testar localmente (resumo):

1. Instale dependências e rode localmente:
   ```bash
   cd supermercado-dia-a-dia-completo
   npm install
   node index.js
   ```

2. Fluxo de teste rápido (via browser ou curl):
   - Acesse `/produtos` e adicione um item ao carrinho;
   - Acesse `/checkout`, preencha dados e finalize compra;
   - Verifique em `/admin/produto/lstproduto` que o estoque (`Estoque Disponivel`) foi reduzido corretamente.

Observações/Próximos passos recomendados:

- Em produção (Vercel) use um armazenamento externo (S3/Cloud Storage) para uploads — arquivos gravados em runtime no filesystem do Vercel não persistem.
- Adicionar integração com gateway de pagamento para confirmações reais e lidar com possíveis rollbacks se pagamento falhar após reservar/consumir estoque.
