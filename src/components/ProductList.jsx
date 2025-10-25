// src/components/ProductList.jsx
import { useState, useEffect } from "react";
import { getProducts, getCategories } from "../mockApi";
import { ProductCard } from "./ProductCard";
import {
  Grid,
  CircularProgress,
  Box,
  Typography,
  Paper,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Chip,
  Pagination
} from "@mui/material";
import { Search, FilterList } from "@mui/icons-material";

export function ProductList() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    stock: "",
  });
  const [page, setPage] = useState(1);
  const productsPerPage = 12; // Increased since cards are smaller

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [prods, cats] = await Promise.all([
          getProducts(filters),
          getCategories(),
        ]);
        setProducts(prods);
        setCategories(cats);
      } catch (error) {
        console.error("Failed to load data:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "",
      stock: "",
    });
  };

  const activeFiltersCount = Object.values(filters).filter(value => value !== "").length;

  // Pagination
  const paginatedProducts = products.slice(
    (page - 1) * productsPerPage,
    page * productsPerPage
  );

  return (
    <Box sx={{ py: 2 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ 
        fontWeight: 700,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
        mb: 1
      }}>
        Discover Our Products
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4, fontWeight: 500 }}>
        Explore our curated collection of premium products
      </Typography>
      
      {/* Enhanced Filter Bar */}
      <Paper 
        elevation={0}
        sx={{ 
          p: 3, 
          mb: 4, 
          borderRadius: 3,
          background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
          border: '1px solid',
          borderColor: 'rgba(102, 126, 234, 0.1)'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <FilterList sx={{ mr: 1, color: 'primary.main' }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Filters
          </Typography>
          {activeFiltersCount > 0 && (
            <Chip 
              label={`${activeFiltersCount} active`} 
              color="primary" 
              size="small" 
              sx={{ ml: 2, fontWeight: 600 }}
            />
          )}
        </Box>
        
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Search products..."
              variant="outlined"
              name="search"
              value={filters.search}
              onChange={handleFilterChange}
              InputProps={{
                startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2
                }
              }}
              size="small"
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel id="category-filter-label">Category</InputLabel>
              <Select
                labelId="category-filter-label"
                label="Category"
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value="">All Categories</MenuItem>
                {categories.map((cat) => (
                  <MenuItem key={cat._id} value={cat._id}>{cat.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel id="stock-filter-label">Stock Status</InputLabel>
              <Select
                labelId="stock-filter-label"
                label="Stock Status"
                name="stock"
                value={filters.stock}
                onChange={handleFilterChange}
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value="">All Stock</MenuItem>
                <MenuItem value="in">In Stock</MenuItem>
                <MenuItem value="out">Out of Stock</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={1}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Chip 
                label="Clear" 
                variant="outlined" 
                onClick={clearFilters}
                clickable
                sx={{ fontWeight: 600 }}
                size="small"
              />
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Results Summary */}
      {!loading && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontWeight: 500 }}>
          Showing {paginatedProducts.length} of {products.length} products
          {filters.search && ` for "${filters.search}"`}
        </Typography>
      )}

      {/* Product Grid */}
      {loading ? (
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '300px',
          background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
          borderRadius: 3
        }}>
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress size={40} thickness={4} />
            <Typography variant="body1" sx={{ mt: 2, color: 'text.secondary', fontWeight: 500 }}>
              Loading Products...
            </Typography>
          </Box>
        </Box>
      ) : (
        <>
          <Grid container spacing={2}>
            {paginatedProducts.length > 0 ? (
              paginatedProducts.map((product) => (
                <Grid item key={product._id} xs={6} sm={4} md={3} lg={2.4}>
                  <ProductCard product={product} />
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Paper sx={{ 
                  p: 6, 
                  textAlign: 'center', 
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)'
                }}>
                  <Typography variant="h6" color="text.secondary" gutterBottom sx={{ fontWeight: 600 }}>
                    No products found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                    Try adjusting your filters or search terms
                  </Typography>
                </Paper>
              </Grid>
            )}
          </Grid>

          {/* Pagination */}
          {products.length > productsPerPage && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={Math.ceil(products.length / productsPerPage)}
                page={page}
                onChange={(event, value) => setPage(value)}
                color="primary"
                size="medium"
                sx={{
                  '& .MuiPaginationItem-root': {
                    borderRadius: 1.5,
                    fontWeight: 600,
                    fontSize: '0.875rem'
                  }
                }}
              />
            </Box>
          )}
        </>
      )}
    </Box>
  );
}