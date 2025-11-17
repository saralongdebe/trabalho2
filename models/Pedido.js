import mongoose from 'mongoose';

const pedidoSchema = new mongoose.Schema({
  numero: {
    type: String,
    unique: true,
    required: true
  },
  cliente: {
    nome: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    telefone: String,
    endereco: String,
    cidade: String,
    cep: String
  },
  itens: [
    {
      itemPedidoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ItemPedido'
      },
      produtoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Produto'
      },
      nomeProduto: String,
      preco: Number,
      quantidade: Number,
      subtotal: Number
    }
  ],
  subtotal: {
    type: Number,
    default: 0
  },
  frete: {
    type: Number,
    default: 0
  },
  desconto: {
    type: Number,
    default: 0
  },
  total: {
    type: Number,
    required: true
  },
  pagamento: {
    metodo: {
      type: String,
      enum: ['cartao', 'boleto', 'pix', 'dinheiro'],
      required: true
    },
    status: {
      type: String,
      enum: ['pendente', 'aprovado', 'recusado'],
      default: 'pendente'
    },
    dataAprovacao: Date,
    dataRecusa: Date,
    motivo: String
  },
  status: {
    type: String,
    enum: ['carrinho', 'pendente', 'confirmado', 'enviado', 'entregue', 'cancelado'],
    default: 'carrinho'
  },
  dataCriacao: {
    type: Date,
    default: Date.now
  },
  dataAtualizacao: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Pedido', pedidoSchema);
