import conexao from "../config/conexao.js";


const Produto = conexao.Schema({

    nome: {
        type: String,
        required: true,
    },
    descricao:{
        type: String,
        required: true,
    },
    categoria:{
        type: String,
        required: true,
    },
    codigobarra:{
        type: String,
        required: true,
    },
    imagem:{
        type: String,
        required: false,
    },
    validade:{
        type: Date,
        required: true,
    },

    qtdproduto:{
        type: Number,
        required: true,
    }, 
    preco: {
        type: Number,
        required: true,
    },

  

})

export default conexao.model("Produto", Produto);