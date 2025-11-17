import mongoose from 'mongoose';

const pedidoSchema = new mongoose.Schema({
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
      produtoId: mongoose.Schema.Types.ObjectId,
      nomeProduto: String,
      preco: Number,
      quantidade: Number,
      subtotal: Number
    }
  ],
  total: {
    type: Number,
    required: true
  },
  pagamento: {
    metodo: {
      type: String,
      enum: ['cartao', 'boleto', 'pix'],
      required: true
    },
    status: {
      type: String,
      enum: ['pendente', 'aprovado', 'recusado'],
      default: 'pendente'
    }
  },
  status: {
    type: String,
    enum: ['pendente', 'confirmado', 'enviado', 'entregue', 'cancelado'],
    default: 'pendente'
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
