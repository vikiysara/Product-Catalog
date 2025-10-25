// src/components/AnalyticsCard.jsx
import { Card, CardContent, Typography, Box, Chip } from "@mui/material";
import { TrendingUp, TrendingDown } from "@mui/icons-material";

export function AnalyticsCard({ title, value, description, icon, gradient, trend }) {
  return (
    <Card 
      sx={{ 
        height: '100%',
        borderRadius: 4,
        background: gradient,
        color: 'white',
        transition: 'all 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }
      }}
    >
      {/* Background Pattern */}
      <Box sx={{
        position: 'absolute',
        top: -20,
        right: -20,
        width: 120,
        height: 120,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.1)',
        zIndex: 1
      }} />
      
      <CardContent sx={{ p: 3, position: 'relative', zIndex: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ 
              fontSize: 14, 
              opacity: 0.9, 
              fontWeight: 500,
              mb: 1 
            }}>
              {title}
            </Typography>
            <Typography variant="h3" component="div" sx={{ 
              fontWeight: 'bold', 
              my: 1,
              background: 'linear-gradient(45deg, #ffffff, #f0f0f0)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent'
            }}>
              {value}
            </Typography>
            
            {trend && (
              <Chip
                icon={trend.positive ? <TrendingUp /> : <TrendingDown />}
                label={`${trend.positive ? '+' : ''}${trend.value}%`}
                size="small"
                sx={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  fontWeight: 600,
                  backdropFilter: 'blur(10px)'
                }}
              />
            )}
          </Box>
          
          {icon && (
            <Box sx={{ 
              ml: 2,
              p: 1.5,
              borderRadius: 3,
              background: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {icon}
            </Box>
          )}
        </Box>
        
        {description && (
          <Typography sx={{ 
            mt: 1, 
            opacity: 0.8, 
            fontSize: '0.875rem',
            fontWeight: 500
          }}>
            {description}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}