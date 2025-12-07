# 3-Tier Azure Web Application with Terraform

This project deploys a secure, scalable 3-tier web application architecture on Azure using Terraform and GitHub Actions.

## Architecture Overview

The infrastructure consists of three main tiers:

1. **Presentation Tier**: Azure Application Gateway (Load Balancer)
2. **Application Tier**: Azure App Service (Web Application)
3. **Data Tier**: Azure SQL Database

## Architecture Diagram

View the complete architecture in the Canvas tab: `azure-3tier-architecture.json`

## Components

### Network Infrastructure
- **Virtual Network**: Isolated network environment (10.0.0.0/16)
- **Subnets**: Separate subnets for each tier
  - Application Gateway subnet (10.0.1.0/24)
  - App Service subnet (10.0.2.0/24)
  - Database subnet (10.0.3.0/24)

### Compute & Application
- **Application Gateway**: Load balancer with public IP for internet access
- **App Service Plan**: Hosting environment for the web application
- **App Service**: Linux-based web app with Node.js runtime

### Data Layer
- **SQL Server**: Managed database server
- **SQL Database**: Application database with network integration

## Prerequisites

Before deploying this infrastructure, ensure you have:

1. **Azure Subscription** with appropriate permissions
2. **Service Principal** for GitHub Actions authentication
3. **GitHub Repository** with secrets configured
4. **Terraform** >= 1.0 installed (for local development)

## Required GitHub Secrets

Configure the following secrets in your GitHub repository:

| Secret Name | Description |
|-------------|-------------|
| `AZURE_CLIENT_ID` | Service Principal Application ID |
| `AZURE_CLIENT_SECRET` | Service Principal Password |
| `AZURE_SUBSCRIPTION_ID` | Azure Subscription ID |
| `AZURE_TENANT_ID` | Azure Tenant ID |
| `SQL_ADMIN_PASSWORD` | SQL Server administrator password |

### Creating a Service Principal

```bash
# Login to Azure
az login

# Create service principal
az ad sp create-for-rbac --name "terraform-github-actions" \
  --role contributor \
  --scopes /subscriptions/{subscription-id} \
  --sdk-auth
```

## Deployment

### Automatic Deployment (Recommended)

The infrastructure automatically deploys via GitHub Actions when:

- Changes are pushed to the `main` branch
- Pull requests are created (plan only)
- Manual workflow dispatch is triggered

### Manual Deployment

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd <repo-name>
   ```

2. **Configure variables**:
   ```bash
   cp terraform.tfvars.example terraform.tfvars
   # Edit terraform.tfvars with your values
   ```

3. **Initialize and apply**:
   ```bash
   terraform init
   terraform plan
   terraform apply
   ```

## Configuration

### Variables

Key configuration options in `variables.tf`:

- `prefix`: Resource naming prefix (default: "webapp3tier")
- `location`: Azure region (default: "East US")
- `app_service_sku`: App Service plan size (default: "B1")
- `sql_database_sku`: Database performance tier (default: "S0")

### Customization

To customize the deployment:

1. **Modify variables** in `terraform.tfvars`
2. **Update resource configurations** in `main.tf`
3. **Adjust networking** by changing CIDR blocks
4. **Scale resources** by modifying SKUs

## Security Features

- **Network Isolation**: Resources deployed in dedicated subnets
- **VNet Integration**: App Service integrated with virtual network
- **SQL Security**: Database accessible only from app subnet
- **Managed Identity**: App Service uses managed identity for authentication
- **HTTPS**: Application Gateway configured for secure communication

## Monitoring & Management

After deployment, you can monitor your application through:

- **Azure Portal**: Resource health and metrics
- **Application Insights**: Application performance monitoring
- **Azure Monitor**: Infrastructure monitoring and alerting

## Cost Optimization

The default configuration uses cost-optimized SKUs suitable for development:

- **App Service Plan**: B1 (Basic)
- **SQL Database**: S0 (Standard)
- **Application Gateway**: Standard_v2 (minimal capacity)

For production, consider:
- Upgrading to Premium App Service plans
- Using higher SQL Database tiers
- Implementing auto-scaling
- Adding Application Insights

## Cleanup

To remove all resources:

```bash
terraform destroy
```

Or use the GitHub Actions workflow with the "destroy" action.

## Troubleshooting

### Common Issues

1. **Authentication Errors**: Verify GitHub secrets are correctly configured
2. **Resource Name Conflicts**: Ensure resource names are unique across Azure
3. **Permission Issues**: Confirm service principal has contributor access
4. **Deployment Failures**: Check Terraform state and Azure portal for details

### Logs

- **GitHub Actions**: View workflow logs in the Actions tab
- **Azure**: Check Activity Log in the Azure portal
- **Application**: Monitor App Service logs for runtime issues

## Contributing

1. Create a feature branch
2. Make changes and test locally
3. Submit a pull request
4. Review the Terraform plan in the PR
5. Merge to trigger deployment

## License

This project is licensed under the MIT License - see the LICENSE file for details.