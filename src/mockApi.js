// src/mockApi.js
// Updated mock data with image references
export const mockProducts = [
  {
    _id: '1',
    name: 'Premium Cotton Shirt',
    description: 'High-quality cotton shirt with premium finish and comfortable fit for everyday wear.',
    price: 49.99,
    originalPrice: 59.99,
    stock: 25,
    category: { _id: '1', name: 'Clothing' },
    imageUrl: '/images/cottonshirt.jpeg',
    rating: 4.5,
    reviewCount: 128,
    premium: true,
    views: 1250
  },
  {
    _id: '2',
    name: 'Wireless Headphone Pro',
    description: 'Noise-cancelling wireless headphones with premium sound quality and long battery life.',
    price: 199.99,
    stock: 15,
    category: { _id: '2', name: 'Electronics' },
    imageUrl: '/images/headphone.jpeg',
    rating: 4.8,
    reviewCount: 89,
    premium: true,
    views: 980
  },
  {
    _id: '3',
    name: 'React Deep Dive Book',
    description: 'Comprehensive guide to mastering React.js with advanced patterns and best practices.',
    price: 39.99,
    stock: 0,
    category: { _id: '3', name: 'Books' },
    imageUrl: '/images/reactdeepdive.jpeg',
    rating: 4.7,
    reviewCount: 45,
    premium: false,
    views: 750
  },
  {
    _id: '4',
    name: 'Wireless Ergonomic Mouse',
    description: 'Ergonomic wireless mouse designed for comfort during long working hours.',
    price: 79.99,
    originalPrice: 99.99,
    stock: 30,
    category: { _id: '2', name: 'Electronics' },
    imageUrl: '/images/wirelessmouse.jpeg',
    rating: 4.3,
    reviewCount: 67,
    premium: false,
    views: 620
  },
  {
    _id: '5',
    name: 'Markdown Guide eBook',
    description: 'Complete guide to Markdown syntax with practical examples and tips.',
    price: 19.99,
    stock: 100,
    category: { _id: '3', name: 'Books' },
    imageUrl: '/images/markdown.jpeg',
    rating: 4.2,
    reviewCount: 23,
    premium: false,
    views: 450
  },
  {
    _id: '6',
    name: 'Business Casual Shirt',
    description: 'Professional business casual shirt made from breathable fabric.',
    price: 59.99,
    stock: 18,
    category: { _id: '1', name: 'Clothing' },
    imageUrl: '/images/cottonshirt.jpeg',
    rating: 4.4,
    reviewCount: 56,
    premium: false,
    views: 380
  },
  {
    _id: '7',
    name: 'Gaming Headphone X',
    description: 'High-performance gaming headphones with surround sound and RGB lighting.',
    price: 149.99,
    stock: 12,
    category: { _id: '2', name: 'Electronics' },
    imageUrl: '/images/headphone.jpeg',
    rating: 4.6,
    reviewCount: 34,
    premium: true,
    views: 890
  },
  {
    _id: '8',
    name: 'JavaScript Mastery Book',
    description: 'Advanced JavaScript concepts and modern ES6+ features explained in depth.',
    price: 34.99,
    stock: 22,
    category: { _id: '3', name: 'Books' },
    imageUrl: '/images/reactdeepdive.jpeg',
    rating: 4.5,
    reviewCount: 78,
    premium: false,
    views: 520
  }
];

export const mockCategories = [
  { _id: '1', name: 'Clothing' },
  { _id: '2', name: 'Electronics' },
  { _id: '3', name: 'Books' }
];

export const mockAnalytics = {
  totalProducts: 8,
  inStock: 6,
  outOfStock: 2,
  totalViews: 5940,
  topViewed: [
    { name: 'Premium Cotton Shirt', views: 1250, category: 'Clothing' },
    { name: 'Wireless Headphone Pro', views: 980, category: 'Electronics' },
    { name: 'React Deep Dive Book', views: 750, category: 'Books' },
    { name: 'Gaming Headphone X', views: 890, category: 'Electronics' },
    { name: 'Wireless Ergonomic Mouse', views: 620, category: 'Electronics' }
  ]
};

// Mock API functions
export const getProducts = async (filters = {}) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  let filteredProducts = [...mockProducts];
  
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(searchLower) ||
      product.description.toLowerCase().includes(searchLower)
    );
  }
  
  if (filters.category) {
    filteredProducts = filteredProducts.filter(product =>
      product.category._id === filters.category
    );
  }
  
  if (filters.stock === 'in') {
    filteredProducts = filteredProducts.filter(product => product.stock > 0);
  } else if (filters.stock === 'out') {
    filteredProducts = filteredProducts.filter(product => product.stock === 0);
  }
  
  return filteredProducts;
};

export const getCategories = async () => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockCategories;
};

export const getProductAnalytics = async () => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return mockAnalytics;
};