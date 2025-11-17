import mongoose from 'mongoose';

const itemPedidoSchema = new mongoose.Schema({
  pedidoId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pedido',
    required: true
  },
  produtoId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Produto',
    required: true
  },
  nomeProduto: String,
  preco: Number,
  quantidade: {
    type: Number,
    required: true,
    default: 1
  },
  subtotal: Number,
  criadoEm: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('ItemPedido', itemPedidoSchema);
