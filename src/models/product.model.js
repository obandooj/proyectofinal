import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

export default mongoose.model('Product', productSchema);
