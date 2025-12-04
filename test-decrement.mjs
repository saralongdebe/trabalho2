import mongoose from 'mongoose';
import Produto from './models/Produto.js';

async function run(){
  await mongoose.connect('mongodb://127.0.0.1:27017/supermercado');
  const before = await Produto.findById('6928300886053e88d0e844a2');
  console.log('before', before.qtdproduto);
  const updated = await Produto.findByIdAndUpdate('6928300886053e88d0e844a2', {$inc:{qtdproduto:-2}}, {new:true});
  console.log('after', updated.qtdproduto);
  await mongoose.disconnect();
}

run().catch(e=>{console.error(e); process.exit(1)});
