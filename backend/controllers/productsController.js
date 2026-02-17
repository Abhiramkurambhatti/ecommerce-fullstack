const products = require('../models/products');

const getAllProducts = (req, res) => {
  const { category, limit } = req.query;
  let filteredProducts = products;

  if (category) {
    filteredProducts = products.filter(p => p.category === category);
  }

  if (limit) {
    filteredProducts = filteredProducts.slice(0, parseInt(limit));
  }

  res.json(filteredProducts);
};

const getProductById = (req, res) => {
  const { id } = req.params;
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.json(product);
};

const getFeaturedProducts = (req, res) => {
  const featured = products.filter(p => p.isSale || p.isNew).slice(0, 8);
  res.json(featured);
};

const getNewArrivals = (req, res) => {
  const newArrivals = products.filter(p => p.isNew).slice(0, 6);
  res.json(newArrivals);
};

module.exports = { getAllProducts, getProductById, getFeaturedProducts, getNewArrivals };