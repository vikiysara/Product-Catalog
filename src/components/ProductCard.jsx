// src/components/ProductCard.jsx
import { 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  Box, 
  Chip,
  IconButton,
  Rating,
  alpha
} from "@mui/material";
import { Favorite, Share, ShoppingCart } from "@mui/icons-material";
import { useState } from "react";

// Image mapping function
const getProductImage = (productName) => {
  const imageMap = {
    'cotton shirt': '/images/cottonshirt.jpeg',
    'headphone': '/images/headphone.jpeg',
    'markdown': '/images/markdown.jpeg',
    'react deep dive': '/images/reactdeepdive.jpeg',
    'wireless mouse': '/images/wirelessmouse.jpeg',
    'default': '/images/whitebg.jpg'
  };

  // Find the best matching image based on product name
  const lowerName = productName.toLowerCase();
  for (const [key, image] of Object.entries(imageMap)) {
    if (lowerName.includes(key)) {
      return image;
    }
  }
  
  return imageMap.default;
};

export function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const isOutOfStock = product.stock === 0;

  const productImage = imageError ? '/images/whitebg.jpg' : getProductImage(product.name);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <Card 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        height: '100%',
        borderRadius: 3,
        overflow: 'hidden',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isHovered ? 'translateY(-4px)' : 'none',
        boxShadow: isHovered ? '0 8px 25px rgba(0,0,0,0.1)' : '0 2px 12px rgba(0,0,0,0.06)',
        border: '1px solid',
        borderColor: alpha('#667eea', 0.08),
        background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
        position: 'relative',
        maxWidth: '100%'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Premium Badge */}
      {product.premium && (
        <Box sx={{
          position: 'absolute',
          top: 8,
          left: 8,
          zIndex: 2
        }}>
          <Chip 
            label="Premium" 
            color="secondary" 
            size="small"
            sx={{
              background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '0.7rem',
              height: 24
            }}
          />
        </Box>
      )}
      
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          height="140"
          image={productImage}
          alt={product.name}
          onError={handleImageError}
          sx={{ 
            objectFit: 'cover',
            transition: 'transform 0.3s ease',
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
            backgroundColor: '#f8f9fa',
            width: '100%'
          }}
        />
        
        {/* Overlay Actions */}
        <Box sx={{ 
          position: 'absolute', 
          top: 8, 
          right: 8,
          display: 'flex',
          flexDirection: 'column',
          gap: 0.5,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.2s ease'
        }}>
          <IconButton 
            size="small" 
            sx={{ 
              backgroundColor: 'white',
              boxShadow: 1,
              width: 28,
              height: 28,
              '&:hover': { 
                backgroundColor: 'grey.50',
                transform: 'scale(1.1)'
              }
            }}
          >
            <Favorite fontSize="small" />
          </IconButton>
          <IconButton 
            size="small" 
            sx={{ 
              backgroundColor: 'white',
              boxShadow: 1,
              width: 28,
              height: 28,
              '&:hover': { 
                backgroundColor: 'grey.50',
                transform: 'scale(1.1)'
              }
            }}
          >
            <Share fontSize="small" />
          </IconButton>
        </Box>
        
        {/* Stock Overlay */}
        {isOutOfStock && (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.4) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white'
            }}
          >
            <Chip 
              label="Out of Stock" 
              color="error" 
              sx={{ 
                fontWeight: 'bold', 
                fontSize: '0.8rem',
                background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
                height: 28
              }}
            />
          </Box>
        )}
      </Box>
      
      <CardContent sx={{ 
        flexGrow: 1, 
        p: 2, 
        display: 'flex', 
        flexDirection: 'column',
        '&:last-child': { pb: 2 }
      }}>
        <Typography gutterBottom variant="subtitle1" component="h3" sx={{ 
          fontWeight: 600,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          mb: 1,
          fontSize: '0.95rem',
          lineHeight: 1.3,
          minHeight: '2.6rem'
        }}>
          {product.name}
        </Typography>
        
        <Typography 
          variant="body2" 
          color="text.secondary" 
          sx={{ 
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            mb: 1.5,
            lineHeight: 1.4,
            fontSize: '0.8rem',
            minHeight: '2.8rem'
          }}
        >
          {product.description}
        </Typography>

        {/* Rating */}
        {product.rating && (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
            <Rating value={product.rating} size="small" readOnly precision={0.1} sx={{ fontSize: '1rem' }} />
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1, fontWeight: 500, fontSize: '0.75rem' }}>
              {product.rating} ({product.reviewCount || 0})
            </Typography>
          </Box>
        )}

        {/* Category */}
        <Typography variant="body2" color="primary" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.75rem' }}>
          {product.category?.name || 'General'}
        </Typography>

        {/* Price & Actions */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          mt: 'auto',
          pt: 1.5
        }}>
          <Box>
            <Typography 
              variant="h6" 
              component="p" 
              sx={{ 
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                fontSize: '1.1rem'
              }}
            >
              ${product.price.toFixed(2)}
            </Typography>
            {product.originalPrice && (
              <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through', fontSize: '0.75rem' }}>
                ${product.originalPrice.toFixed(2)}
              </Typography>
            )}
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {!isOutOfStock && (
              <Chip 
                label={`${product.stock}`} 
                color="success" 
                variant="outlined"
                size="small"
                sx={{ 
                  fontWeight: 600, 
                  fontSize: '0.7rem',
                  height: 24
                }}
              />
            )}
            <IconButton 
              color="primary" 
              disabled={isOutOfStock}
              size="small"
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                boxShadow: 1,
                transition: 'all 0.2s ease',
                width: 32,
                height: 32,
                '&:hover': {
                  transform: 'scale(1.1)',
                  boxShadow: 2,
                  background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)'
                },
                '&.Mui-disabled': {
                  background: 'grey.300',
                  transform: 'none'
                }
              }}
            >
              <ShoppingCart sx={{ fontSize: '1rem' }} />
            </IconButton>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}