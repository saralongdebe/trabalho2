import mongoose from 'mongoose';
import Pedido from './models/Pedido.js';

async function run(){
  await mongoose.connect('mongodb://127.0.0.1:27017/supermercado');
  const p = await Pedido.findById('692855cbc66f2e667f737fe4');
  console.log(JSON.stringify(p, null, 2));
  await mongoose.disconnect();
}
run().catch(e=>{console.error(e); process.exit(1)});
