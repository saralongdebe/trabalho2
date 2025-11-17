



import Produto from '../models/Produto.js';
import Usuario from '../models/Usuario.js';
import upload from '../config/multer.js';
import fs from 'fs';
import path from 'path';
export async function home(req,res){
    res.render('admin/index')
}

// --- rotas do site público ---
export async function siteHome(req, res) {
    try {
        const produtos = await Produto.find({}).sort({ _id: -1 }).limit(12).catch(() => []);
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
        const produtos = await Produto.find(filtro).catch(() => []);
        res.render('site/produtos', { produtos, q });
    } catch (err) {
        console.error('Erro siteListProdutos', err);
        res.render('site/produtos', { produtos: [], q: '' });
    }
}

export async function siteProduto(req, res) {
    const id = req.params.id;
    try {
        const produto = await Produto.findById(id).catch(() => null);
        if (!produto) return res.redirect('/');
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
    const resultado2 = await Produto.find({}).catch(function(err){console.log(err)});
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
            const imgPath = path.join(process.cwd(), 'public', 'uploads', produto.imagem);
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




 