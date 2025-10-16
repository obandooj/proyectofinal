import Product from '../models/product.model.js';

export const getUserProducts = async (req, res) => {
  const products = await Product.find({ client: req.user._id });
  res.json(products);
};

export const getAllProducts = async (req, res) => {
  const products = await Product.find().populate('client', 'name email');
  res.json(products);
};
