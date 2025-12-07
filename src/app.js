const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Basic routes
app.get('/', (req, res) => {
  res.json({
    message: '🎉 3-Tier Azure Web Application',
    architecture: {
      tier1: 'Azure Application Gateway (Load Balancer)',
      tier2: 'Azure App Service (Web Application)',
      tier3: 'Azure SQL Database (Data Layer)'
    },
    deployment: {
      infrastructure: 'Terraform',
      cicd: 'GitHub Actions',
      cloud: 'Microsoft Azure'
    },
    status: 'Running successfully!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'production',
    version: '1.0.0'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    memory: process.memoryUsage(),
    version: process.version
  });
});

app.get('/info', (req, res) => {
  res.json({
    application: 'Azure 3-Tier Architecture Demo',
    description: 'Demonstrates a scalable 3-tier web application on Azure',
    tiers: {
      presentation: {
        component: 'Azure Application Gateway',
        purpose: 'Load balancing and SSL termination',
        features: ['Public IP', 'HTTP/HTTPS routing', 'Health probes']
      },
      application: {
        component: 'Azure App Service',
        purpose: 'Web application hosting',
        features: ['Auto-scaling', 'VNet integration', 'Managed runtime']
      },
      data: {
        component: 'Azure SQL Database',
        purpose: 'Data persistence and management',
        features: ['Managed service', 'Network isolation', 'Automatic backups']
      }
    },
    security: [
      'Network isolation with VNet',
      'Subnet segmentation',
      'SQL firewall rules',
      'Managed identities'
    ],
    deployment: {
      iac: 'Terraform',
      cicd: 'GitHub Actions',
      monitoring: 'Azure Monitor (ready)',
      backup: 'Automated SQL backups'
    }
  });
});

// Database connection endpoint (placeholder)
app.get('/db-status', (req, res) => {
  // In a real application, this would test the database connection
  // For demo purposes, we'll just show the connection string format
  const dbInfo = {
    status: 'Configuration ready',
    database: {
      server: process.env.DATABASE_URL ? 'Configured' : 'Not configured',
      connection: process.env.DATABASE_URL ? 'Environment variable set' : 'Environment variable missing'
    },
    note: 'Database connection would be established here in a production application'
  };

  res.json(dbInfo);
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    availableRoutes: ['/', '/health', '/info', '/db-status'],
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 3-Tier Azure Web App running on port ${port}`);
  console.log(`📊 Health check: http://localhost:${port}/health`);
  console.log(`ℹ️  Info endpoint: http://localhost:${port}/info`);
  console.log(`🗄️  DB status: http://localhost:${port}/db-status`);
});