// src/components/AdminDashboard.jsx
import { useState, useEffect } from "react";
import { getProductAnalytics } from "../mockApi";
import { AnalyticsCard } from "./AnalyticsCard";
import { 
  Grid, 
  Typography, 
  CircularProgress, 
  Box, 
  Paper, 
  List, 
  CardContent,
  ListItem, 
  ListItemText, 
  Divider,
  Alert,
  alpha
} from "@mui/material";
import { Analytics, Inventory, Warning, TrendingUp } from "@mui/icons-material";

export function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProductAnalytics()
      .then((data) => {
        setAnalytics(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load analytics data");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '60vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: 4,
        mx: 2
      }}>
        <Box sx={{ textAlign: 'center', color: 'white' }}>
          <CircularProgress size={60} thickness={4} sx={{ color: 'white', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 500 }}>
            Loading Dashboard Data...
          </Typography>
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ 
        mt: 2, 
        borderRadius: 3,
        background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
        color: 'white',
        '& .MuiAlert-icon': { color: 'white' }
      }}>
        {error}
      </Alert>
    );
  }

  if (!analytics) {
    return (
      <Alert severity="warning" sx={{ mt: 2, borderRadius: 3 }}>
        No analytics data available.
      </Alert>
    );
  }

  return (
    <Box sx={{ py: 3 }}>
      {/* Header Section */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: 4,
        p: 4,
        mb: 4,
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <Box sx={{ position: 'relative', zIndex: 2 }}>
          <Typography variant="h3" component="h1" sx={{ 
            fontWeight: 700,
            mb: 1
          }}>
            Analytics Dashboard
          </Typography>
          <Typography variant="h6" sx={{ 
            opacity: 0.9,
            fontWeight: 400
          }}>
            Real-time insights and performance metrics
          </Typography>
        </Box>
        <Analytics sx={{ 
          position: 'absolute', 
          right: 40, 
          top: '50%', 
          transform: 'translateY(-50%)',
          fontSize: 120,
          opacity: 0.1,
          zIndex: 1
        }} />
      </Box>
      
      {/* Analytics Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <AnalyticsCard 
            title="Total Products" 
            value={analytics.totalProducts}
            icon={<Inventory />}
            gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            trend={{ value: 12, positive: true }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <AnalyticsCard 
            title="In Stock" 
            value={analytics.inStock}
            icon={<TrendingUp />}
            gradient="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
            trend={{ value: 8, positive: true }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <AnalyticsCard 
            title="Out of Stock" 
            value={analytics.outOfStock}
            icon={<Warning />}
            gradient="linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)"
            trend={{ value: 3, positive: false }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <AnalyticsCard 
            title="Total Views" 
            value={analytics.totalViews || "12.5K"}
            icon={<Analytics />}
            gradient="linear-gradient(135deg, #42e695 0%, #3bb2b8 100%)"
            trend={{ value: 15, positive: true }}
          />
        </Grid>
      </Grid>

      {/* Charts & Lists Section */}
      <Grid container spacing={3}>
        {/* Top Products */}
        <Grid item xs={12} md={8}>
          <Paper 
            elevation={0}
            sx={{ 
              borderRadius: 4,
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
              border: '1px solid',
              borderColor: alpha('#667eea', 0.1),
              overflow: 'hidden',
              height: '100%'
            }}
          >
            <Box sx={{ 
              p: 3, 
              background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
              color: 'white'
            }}>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                Top Performing Products
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                Most viewed products this month
              </Typography>
            </Box>
            <List disablePadding>
              {analytics.topViewed.map((product, index) => (
                <Box key={product.name}>
                  <ListItem sx={{ 
                    py: 2.5,
                    px: 3,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: alpha('#667eea', 0.04),
                      transform: 'translateX(8px)'
                    }
                  }}>
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      width: '100%',
                      justifyContent: 'space-between' 
                    }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                        <Box sx={{
                          width: 36,
                          height: 36,
                          borderRadius: 2,
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 'bold',
                          fontSize: '0.875rem',
                          mr: 3
                        }}>
                          {index + 1}
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                            {product.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {product.category || 'General'}
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ 
                        textAlign: 'right',
                        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                        color: 'white',
                        px: 2.5,
                        py: 1,
                        borderRadius: 3,
                        minWidth: 100
                      }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
                          {product.views}
                        </Typography>
                        <Typography variant="caption" sx={{ opacity: 0.9, fontWeight: 500 }}>
                          views
                        </Typography>
                      </Box>
                    </Box>
                  </ListItem>
                  {index < analytics.topViewed.length - 1 && (
                    <Divider sx={{ mx: 3, opacity: 0.3 }} />
                  )}
                </Box>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Quick Stats */}
        <Grid item xs={12} md={4}>
          <Paper 
            elevation={0}
            sx={{ 
              borderRadius: 4,
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
              border: '1px solid',
              borderColor: alpha('#667eea', 0.1),
              p: 3,
              height: '100%'
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Performance Metrics
            </Typography>
            
            <Box sx={{ space: 2 }}>
              {[
                { label: 'Conversion Rate', value: '4.2%', change: '+0.8%' },
                { label: 'Avg. Order Value', value: '$124.50', change: '+$12.30' },
                { label: 'Customer Satisfaction', value: '96%', change: '+2%' },
                { label: 'Return Rate', value: '2.1%', change: '-0.4%' }
              ].map((metric, index) => (
                <Box key={metric.label} sx={{ mb: 2.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      {metric.label}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        fontWeight: 600,
                        color: metric.change.startsWith('+') ? 'success.main' : 
                               metric.change.startsWith('-') ? 'error.main' : 'text.primary'
                      }}
                    >
                      {metric.change}
                    </Typography>
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {metric.value}
                  </Typography>
                  {index < 3 && <Divider sx={{ mt: 2, opacity: 0.3 }} />}
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}