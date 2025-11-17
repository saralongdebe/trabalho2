
import express from 'express';
const router = express.Router();
import upload from '../config/multer.js';
import {
    home,
    //gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg
    abreedtusuario,
    edtusuario,
    deletausuario,
    listarusuario,
    filtrarusuario,
    abreaddusuario,
    addusuario,
    //gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg
    abreaddproduto,
    addproduto,
    abreedtproduto,
    edtproduto,
    listarproduto,
    filtrarproduto,
    deletaproduto,

    // rotas do site público
    siteHome,
    siteListProdutos,
    siteProduto,

    // rotas do carrinho
    adicionarAoCarrinho,
    verCarrinho,
    removerDoCarrinho,
    limparCarrinho,
    abrirCheckout,
    processarCheckout,
    confirmacaoCompra

} from '../controllers/controller.js'
// rotas públicas do site
router.get('/', siteHome)
router.get('/produtos', siteListProdutos)
router.get('/produtos/:id', siteProduto)

// rota do admin (painel)
router.get('/admin', home)
//time
//create do modelo time (create)
router.get('/admin/usuario/addusuario', abreaddusuario)
router.post('/admin/usuario/addusuario', addusuario)
//rotas do modelo time (read)
router.get('/admin/usuario/lstusuario', listarusuario)
router.post('/admin/usuario/lstusuario', filtrarusuario)
//rota do modelo time (delete)
router.get('/admin/usuario/delusuario/:id', deletausuario)
//rota do modelo time (editar)
router.get('/admin/usuario/edtusuario/:id', abreedtusuario)
router.post('/admin/usuario/edtusuario/:id', edtusuario)
//gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg


router.get('/admin/produto/addproduto', abreaddproduto)
router.post('/admin/produto/addproduto', upload.single('imagem'), addproduto)

router.get('/admin/produto/edtproduto/:id', abreedtproduto)
router.post('/admin/produto/edtproduto/:id', upload.single('imagem'), edtproduto)

router.get('/admin/produto/lstproduto', listarproduto)
router.post('/admin/produto/lstproduto', filtrarproduto)

router.get('/admin/produto/delproduto/:id', deletaproduto)

// rotas do carrinho
router.post('/carrinho/adicionar/:id', adicionarAoCarrinho)
router.get('/carrinho', verCarrinho)
router.post('/carrinho/remover/:id', removerDoCarrinho)
router.post('/carrinho/limpar', limparCarrinho)
router.get('/checkout', abrirCheckout)
router.post('/checkout', processarCheckout)
router.get('/confirmacao/:id', confirmacaoCompra)

export default router