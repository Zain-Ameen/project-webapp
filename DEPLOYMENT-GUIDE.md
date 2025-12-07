# GitHub Actions Deployment Guide

This guide walks you through deploying the 3-tier Azure web application using GitHub Actions.

## 🚀 Quick Start

1. **Push to GitHub** - Create a new repository and push this code
2. **Configure Secrets** - Add Azure credentials as GitHub secrets
3. **Deploy** - Push to main branch or manually trigger workflow

## 📋 Prerequisites

### Azure Requirements
- Azure subscription with contributor access
- Service principal for GitHub Actions authentication

### GitHub Requirements
- GitHub repository (public or private)
- Repository secrets configuration access

## 🔑 Step 1: Create Azure Service Principal

### Option A: Using Azure Portal
1. Navigate to **Azure Active Directory** > **App registrations**
2. Click **New registration**
3. Name: "terraform-github-actions"
4. Click **Register**
5. Copy the **Application (client) ID** and **Directory (tenant) ID**
6. Go to **Certificates & secrets** > **New client secret**
7. Copy the secret value
8. Navigate to **Subscriptions** > Select your subscription
9. Go to **Access control (IAM)** > **Add role assignment**
10. Role: **Contributor**, Assign to your service principal

### Option B: Using Azure CLI (Recommended)
```bash
# Login to Azure
az login

# Get your subscription ID
az account show --query id -o tsv

# Create service principal with contributor role
az ad sp create-for-rbac --name "terraform-github-actions" \
  --role contributor \
  --scopes /subscriptions/{YOUR_SUBSCRIPTION_ID} \
  --sdk-auth

# Copy the output JSON - you'll need these values for GitHub secrets
```

The output will look like this:
```json
{
  "clientId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  "clientSecret": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "subscriptionId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  "tenantId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
}
```

## 🔐 Step 2: Configure GitHub Secrets

1. Go to your GitHub repository
2. Navigate to **Settings** > **Secrets and variables** > **Actions**
3. Click **New repository secret** and add each of the following:

| Secret Name | Value | Description |
|-------------|-------|-------------|
| `AZURE_CLIENT_ID` | clientId from JSON | Service Principal Application ID |
| `AZURE_CLIENT_SECRET` | clientSecret from JSON | Service Principal Password |
| `AZURE_SUBSCRIPTION_ID` | subscriptionId from JSON | Your Azure Subscription ID |
| `AZURE_TENANT_ID` | tenantId from JSON | Your Azure Tenant ID |
| `SQL_ADMIN_PASSWORD` | Your secure password | SQL Server admin password |

### SQL Password Requirements
The `SQL_ADMIN_PASSWORD` must meet Azure SQL requirements:
- At least 8 characters long
- Contains uppercase letters (A-Z)
- Contains lowercase letters (a-z)
- Contains numbers (0-9)
- Contains special characters (!@#$%^&*)

**Example**: `SecurePass123!@#`

## 📁 Step 3: Push Code to GitHub

```bash
# Add GitHub repository as remote origin
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Push to GitHub
git push -u origin main
```

## 🚀 Step 4: Deploy Infrastructure

### Automatic Deployment
Once you push to the `main` branch, GitHub Actions will automatically:
1. **Validate** Terraform configuration
2. **Plan** infrastructure changes
3. **Apply** changes to Azure (with approval if using environments)

### Manual Deployment
1. Go to **Actions** tab in your GitHub repository
2. Select **Deploy Azure Infrastructure** workflow
3. Click **Run workflow**
4. Choose action: `plan`, `apply`, or `destroy`
5. Click **Run workflow**

## 📊 Step 5: Monitor Deployment

### GitHub Actions
- Navigate to **Actions** tab
- Click on the running workflow
- Monitor logs for each step
- Check for any errors or warnings

### Azure Portal
- Go to [Azure Portal](https://portal.azure.com)
- Navigate to your resource group: `rg-webapp-3tier-demo`
- Verify all resources are created successfully

## 🔍 Step 6: Verify Deployment

After successful deployment, you should see:

### Resources Created
- ✅ Resource Group: `rg-webapp-3tier-demo`
- ✅ Virtual Network with 3 subnets
- ✅ Application Gateway with public IP
- ✅ App Service Plan and Web App
- ✅ SQL Server and Database

### Access Your Application
1. Get the Application Gateway public IP from GitHub Actions output
2. Access your application at: `http://[PUBLIC_IP]`
3. Or use the App Service URL: `https://webapp3tier-webapp.azurewebsites.net`

## 🔧 Customization

### Modify Infrastructure
1. Edit `main.tf` or `variables.tf`
2. Update `terraform.tfvars.example` if needed
3. Commit and push changes
4. GitHub Actions will plan and apply changes automatically

### Environment-specific Deployments
To deploy to different environments:
1. Create environment-specific `tfvars` files
2. Modify GitHub Actions workflow to use different variable files
3. Set up GitHub Environments for approval workflows

## 🎯 Workflow Triggers

### Infrastructure Workflow (`deploy-infrastructure.yml`)
**Triggers:**
- Push to `main` branch (auto-apply)
- Pull requests (plan only)
- Manual trigger with plan/apply/destroy options

**Actions:**
- **Validate**: Check Terraform syntax and formatting
- **Plan**: Show what changes will be made
- **Apply**: Deploy infrastructure to Azure
- **Destroy**: Remove all infrastructure (manual only)

### Application Workflow (`deploy-webapp.yml`)
**Triggers:**
- Push to `main` branch with app code changes
- Manual trigger

**Actions:**
- **Build**: Compile Node.js application
- **Deploy**: Push to Azure App Service
- **Health Check**: Verify application is running

## 🛠️ Troubleshooting

### Common Issues

#### Authentication Errors
```
Error: building account: could not acquire access token
```
**Solution**: Verify GitHub secrets are correctly configured

#### Resource Name Conflicts
```
Error: resource already exists
```
**Solution**: Change `prefix` variable or delete existing resources

#### Permission Errors
```
Error: insufficient privileges
```
**Solution**: Ensure service principal has Contributor role

#### SQL Password Policy
```
Error: password does not meet policy requirements
```
**Solution**: Use a complex password meeting Azure requirements

### Debug Steps
1. **Check GitHub Secrets**: Ensure all 5 secrets are configured
2. **Review Logs**: Check GitHub Actions logs for detailed errors
3. **Azure Portal**: Verify resources in Azure portal
4. **Service Principal**: Confirm SP has proper permissions

### Get Help
- **GitHub Actions Logs**: Full deployment logs
- **Azure Activity Log**: Azure resource creation logs
- **Terraform State**: Check `.terraform` directory for state issues

## 🔄 Cleanup

To remove all infrastructure:

### Option 1: GitHub Actions
1. Go to **Actions** > **Deploy Azure Infrastructure**
2. Click **Run workflow**
3. Select action: `destroy`
4. Confirm by running the workflow

### Option 2: Azure Portal
1. Navigate to resource group `rg-webapp-3tier-demo`
2. Click **Delete resource group**
3. Type the resource group name to confirm
4. Click **Delete**

## 📋 Checklist

Before deploying, ensure you have:

- [ ] Azure subscription with contributor access
- [ ] Service principal created and configured
- [ ] GitHub repository created
- [ ] All 5 GitHub secrets configured correctly
- [ ] Code pushed to `main` branch
- [ ] SQL password meets complexity requirements

## 🎉 Success!

Once deployed successfully, you'll have:
- A production-ready 3-tier web application
- Automated CI/CD pipeline
- Secure network architecture
- Scalable Azure infrastructure
- Comprehensive monitoring and logging

Your application will be accessible via Application Gateway, providing load balancing and high availability for your web application running on Azure App Service with a secure SQL Database backend.