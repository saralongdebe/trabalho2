



import Produto from '../models/Produto.js';
import Usuario from '../models/Usuario.js';
import Pedido from '../models/Pedido.js';
import upload from '../config/multer.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
export async function home(req,res){
    res.render('admin/index')
}


export async function siteHome(req, res) {
    try {
        let produtos = await Produto.find({}).sort({ _id: -1 }).limit(12).catch(() => []);
        // Formata validade para horário local (pt-BR). Usa timezone de São Paulo.
        produtos = produtos.map(p => {
            const obj = p.toObject();
            obj.validadeFormatted = obj.validade ? new Date(obj.validade).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : null;
            return obj;
        });
        res.render('site/home', { produtos });
    } catch (err) {
        console.error('Erro siteHome', err);
        res.render('site/home', { produtos: [] });
    }
}

export async function siteListProdutos(req, res) {
    try {
        const q = req.query.q || '';
        const filtro = q ? { nome: new RegExp(q, 'i') } : {};
        let produtos = await Produto.find(filtro).catch(() => []);
        produtos = produtos.map(p => {
            const obj = p.toObject();
            obj.validadeFormatted = obj.validade ? new Date(obj.validade).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : null;
            return obj;
        });
        res.render('site/produtos', { produtos, q });
    } catch (err) {
        console.error('Erro siteListProdutos', err);
        res.render('site/produtos', { produtos: [], q: '' });
    }
}

export async function siteProduto(req, res) {
    const id = req.params.id;
    try {
        const produtoDoc = await Produto.findById(id).catch(() => null);
        const produto = produtoDoc ? produtoDoc.toObject() : null;
        if (!produto) return res.redirect('/');
        produto.validadeFormatted = produto.validade ? new Date(produto.validade).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : null;
        res.render('site/produto', { produto });
    } catch (err) {
        console.error('Erro siteProduto', err);
        res.redirect('/');
    }
}
export async function abreaddusuario(req, res) {
    res.render('admin/usuario/addusuario')
}
export async function addusuario(req, res) {
    await Usuario.create({
        nome: req.body.nome,
        email: req.body.email,
        senha: req.body.senha,})
        

    res.redirect('/admin/usuario/addusuario')
    
}
export async function filtrarusuario(req, res) {
    res.render('admin/usuario/lstusuario');
}

export async function listarusuario(req, res) {
    const resultado = await Usuario.find({}).catch(function(err){console.log(err)});
    res.render('admin/usuario/lstusuario',{Usuarios: resultado});
}


export async function abreedtusuario(req, res){
    const id = req.params.id;
    try {
        const usuario = await Usuario.findById(id).catch(err => null);
        if (!usuario) return res.redirect('/admin/usuario/lstusuario');
        res.render('admin/usuario/edtusuario', { usuario });
    } catch (err) {
        console.error(err);
        res.redirect('/admin/usuario/lstusuario');
    }
}
export async function edtusuario(req, res){
    const id = req.params.id;
    try {
        const update = {
            nome: req.body.nome,
            email: req.body.email,
        };
        // atualiza a senha somente se foi enviada
        if (req.body.senha && req.body.senha.trim() !== '') update.senha = req.body.senha;

        await Usuario.findByIdAndUpdate(id, update);
        res.redirect('/admin/usuario/lstusuario');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/usuario/lstusuario');
    }

}

//gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg




export async function abreaddproduto(req, res){
   
    res.render('admin/produto/addproduto')
}
export async function addproduto(req, res){
    try {
        await Produto.create({
            nome: req.body.nome,
            descricao: req.body.descricao,
            categoria: req.body.categoria,
            codigobarra: req.body.codigobarra,
            validade: req.body.validade,
            qtdproduto: req.body.qtdproduto,
            preco: req.body.preco,
            imagem: req.file ? req.file.filename : null,
        })
        res.redirect('/admin/produto/addproduto')
    } catch (err) {
        console.error('Erro ao adicionar produto:', err);
        res.redirect('/admin/produto/addproduto')
    }
}

export async function abreedtproduto(req, res){
   const id = req.params.id;
   try {
       const produto = await Produto.findById(id).catch(err => null);
       if (!produto) return res.redirect('/admin/produto/lstproduto');
       res.render('admin/produto/edtproduto', { produto });
   } catch (err) {
       console.error(err);
       res.redirect('/admin/produto/lstproduto');
   }
}
export async function edtproduto(req, res){
    const id = req.params.id;
    try {
        const update = {
            nome: req.body.nome,
            descricao: req.body.descricao,
            categoria: req.body.categoria,
            codigobarra: req.body.codigobarra,
            validade: req.body.validade,
            qtdproduto: req.body.qtdproduto,
            preco: req.body.preco,
        };
        if (req.file) update.imagem = req.file.filename;

        await Produto.findByIdAndUpdate(id, update);
        res.redirect('/admin/produto/lstproduto');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/produto/lstproduto');
    }
}

export async function listarproduto(req, res) {
    let resultado2 = await Produto.find({}).catch(function(err){console.log(err); return []});
    resultado2 = resultado2.map(p => {
        const obj = p.toObject();
        obj.validadeFormatted = obj.validade ? new Date(obj.validade).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : null;
        return obj;
    });
    res.render('admin/produto/lstproduto',{Produto: resultado2});
}


   


export async function filtrarproduto(req, res){
    res.redirect('/admin/produto/lstproduto')
}

export async function deletaproduto(req, res) {
    const id = req.params.id;
    console.log('Solicitação de delete produto, id =', id);
    try {
        const produto = await Produto.findById(id).catch(() => null);
        if (!produto) return res.redirect('/admin/produto/lstproduto');
        // remove imagem do disco se existir
        if (produto.imagem) {
            // Resolve caminho absoluto da imagem com base neste arquivo (controllers)
            const __filename = fileURLToPath(import.meta.url);
            const __dirname = dirname(__filename);
            // controllers está em /controllers, então sobir 1 nível para raiz do projeto
            const imgPath = path.join(__dirname, '..', 'public', 'uploads', produto.imagem);
            fs.unlink(imgPath, (err) => {
                if (err) console.warn('Erro ao excluir imagem:', err.message);
            });
        }
        await Produto.findByIdAndDelete(id);
        console.log('Produto removido do banco, id =', id);
        res.redirect('/admin/produto/lstproduto');
    } catch (err) {
        console.error('Erro ao excluir produto id=', id, err);
        res.redirect('/admin/produto/lstproduto');
    }
 }
 
export async function deletausuario(req, res) {
    const id = req.params.id;
    console.log('Solicitação de delete usuario, id =', id);
    try {
        await Usuario.findByIdAndDelete(id);
        console.log('Usuario removido do banco, id =', id);
        res.redirect('/admin/usuario/lstusuario');
    } catch (err) {
        console.error('Erro ao excluir usuario id=', id, err);
        res.redirect('/admin/usuario/lstusuario');
    }
}

// ═══════════════════════════════════════════════════════════════
// FUNÇÕES DO CARRINHO DE COMPRAS
// ═══════════════════════════════════════════════════════════════

export async function adicionarAoCarrinho(req, res) {
    try {
        const { id } = req.params;
        const { quantidade } = req.body;
        const qtd = parseInt(quantidade) || 1;

        if (qtd < 1) return res.status(400).json({ erro: 'Quantidade inválida' });

        // Inicializar carrinho na sessão se não existir
        if (!req.session.carrinho) {
            req.session.carrinho = [];
        }

        // Buscar produto no banco
        const produto = await Produto.findById(id);
        if (!produto) {
            return res.status(404).json({ erro: 'Produto não encontrado' });
        }

        // Verificar se produto já está no carrinho
        const itemExistente = req.session.carrinho.find(item => item.produtoId === id);

        if (itemExistente) {
            // Se existe, aumentar quantidade
            itemExistente.quantidade += qtd;
            itemExistente.subtotal = itemExistente.quantidade * itemExistente.preco;
        } else {
            // Se não existe, adicionar novo item
            req.session.carrinho.push({
                produtoId: id,
                nomeProduto: produto.nome,
                preco: produto.preco,
                imagem: produto.imagem,
                quantidade: qtd,
                subtotal: qtd * produto.preco
            });
        }

        res.json({ 
            sucesso: true, 
            mensagem: 'Produto adicionado ao carrinho',
            totalItens: req.session.carrinho.length 
        });
    } catch (err) {
        console.error('Erro ao adicionar ao carrinho:', err);
        res.status(500).json({ erro: 'Erro ao adicionar ao carrinho' });
    }
}

export async function verCarrinho(req, res) {
    try {
        const carrinho = req.session.carrinho || [];
        
        // Calcular total
        const total = carrinho.reduce((sum, item) => sum + item.subtotal, 0);
        
        res.render('site/carrinho', { 
            carrinho, 
            total,
            totalItens: carrinho.length 
        });
    } catch (err) {
        console.error('Erro ao ver carrinho:', err);
        res.redirect('/');
    }
}

export async function removerDoCarrinho(req, res) {
    try {
        const { id } = req.params;
        
        if (!req.session.carrinho) {
            return res.status(400).json({ erro: 'Carrinho vazio' });
        }

        // Remover item do carrinho
        req.session.carrinho = req.session.carrinho.filter(item => item.produtoId !== id);

        res.json({ 
            sucesso: true, 
            mensagem: 'Produto removido do carrinho',
            totalItens: req.session.carrinho.length 
        });
    } catch (err) {
        console.error('Erro ao remover do carrinho:', err);
        res.status(500).json({ erro: 'Erro ao remover do carrinho' });
    }
}

export async function limparCarrinho(req, res) {
    try {
        req.session.carrinho = [];
        res.json({ sucesso: true, mensagem: 'Carrinho limpo' });
    } catch (err) {
        console.error('Erro ao limpar carrinho:', err);
        res.status(500).json({ erro: 'Erro ao limpar carrinho' });
    }
}

export async function abrirCheckout(req, res) {
    try {
        const carrinho = req.session.carrinho || [];
        
        if (carrinho.length === 0) {
            return res.redirect('/carrinho');
        }

        const total = carrinho.reduce((sum, item) => sum + item.subtotal, 0);
        
        res.render('site/checkout', { 
            carrinho, 
            total,
            totalItens: carrinho.length 
        });
    } catch (err) {
        console.error('Erro ao abrir checkout:', err);
        res.redirect('/carrinho');
    }
}

export async function processarCheckout(req, res) {
    try {
        const carrinho = req.session.carrinho || [];
        
        if (carrinho.length === 0) {
            return res.status(400).json({ erro: 'Carrinho vazio' });
        }

        const { nome, email, telefone, endereco, cidade, cep, metodo } = req.body;

        // Validação
        if (!nome || !email || !endereco || !metodo) {
            return res.status(400).json({ erro: 'Preencha todos os campos obrigatórios' });
        }

        // Calcular total (garante que sejam números)
        const total = carrinho.reduce((sum, item) => sum + Number(item.subtotal || 0), 0);

        // Gera número único do pedido (ex: PED-<timestamp>-<rand>)
        const numero = `PED-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`;

        // Verifica disponibilidade de estoque para cada item (antes de criar pedido)
        for (const item of carrinho) {
            const produtoDB = await Produto.findById(item.produtoId).catch(() => null);
            if (!produtoDB) {
                return res.status(400).json({ erro: `Produto não encontrado: ${item.nomeProduto || item.produtoId}` });
            }
            if (produtoDB.qtdproduto < (item.quantidade || 0)) {
                return res.status(400).json({ erro: `Estoque insuficiente para ${produtoDB.nome}. Disponível: ${produtoDB.qtdproduto}, solicitado: ${item.quantidade}` });
            }
        }

        // Criar pedido com campos exigidos pelo schema
        const pedido = await Pedido.create({
            numero,
            cliente: {
                nome,
                email,
                telefone,
                endereco,
                cidade,
                cep
            },
            itens: carrinho,
            subtotal: total,
            frete: 0,
            desconto: 0,
            total: total,
            pagamento: {
                metodo,
                status: 'pendente'
            },
            status: 'pendente'
        });

        // Simular aprovação de pagamento (em produção, usar Stripe/PayPal)
        if (metodo === 'pix' || metodo === 'boleto') {
            pedido.pagamento.status = 'pendente';
        } else if (metodo === 'cartao') {
            // Simular aprovação automática para teste
            pedido.pagamento.status = 'aprovado';
            pedido.status = 'confirmado';
        }


        await pedido.save();

        // Ao confirmar o pedido, reduz o estoque dos produtos
        for (const item of carrinho) {
            try {
                const updatedProd = await Produto.findByIdAndUpdate(
                    item.produtoId,
                    { $inc: { qtdproduto: -(Number(item.quantidade) || 0) } },
                    { new: true }
                );
                console.log('Estoque atualizado para', item.nomeProduto, item.produtoId, '->', updatedProd ? updatedProd.qtdproduto : 'NULO');
            } catch (err) {
                console.warn('Falha ao atualizar estoque para', item.produtoId, err.message);
            }
        }

        // Limpar carrinho
        req.session.carrinho = [];

        res.json({ 
            sucesso: true, 
            mensagem: 'Pedido criado com sucesso',
            pedidoId: pedido._id
        });
    } catch (err) {
        console.error('Erro ao processar checkout:', err);
        res.status(500).json({ erro: 'Erro ao processar pedido' });
    }
}

export async function confirmacaoCompra(req, res) {
    try {
        const { id } = req.params;
        
        // Buscar pedido no banco
        const pedido = await Pedido.findById(id);
        
        if (!pedido) {
            return res.redirect('/');
        }

        res.render('site/confirmacao', { pedido });
    } catch (err) {
        console.error('Erro ao buscar confirmação:', err);
        res.redirect('/');
    }
}




 