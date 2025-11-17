import mongoose from 'mongoose';

// Usando variável de ambiente ou conexão local
const mongoDB = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/supermercado';
const db = mongoose.connection;

mongoose.connect(mongoDB, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB conectado!'))
  .catch(err => console.error('Erro de conexão:', err));

db.on('error', console.error.bind(console, 'Erro de conexão:'));
db.once('open', function() {
  console.log('Database pronta!');
});

export default mongoose;