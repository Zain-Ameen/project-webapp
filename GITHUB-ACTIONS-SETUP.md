# GitHub Actions Setup - Quick Reference

## 🎯 One-Page Setup Guide

### 1. Create Azure Service Principal (2 minutes)
```bash
az login
az ad sp create-for-rbac --name "terraform-github-actions" \
  --role contributor \
  --scopes /subscriptions/$(az account show --query id -o tsv) \
  --sdk-auth
```
**💾 Save the JSON output - you'll need it for GitHub secrets!**

### 2. Configure GitHub Secrets (3 minutes)
Go to: **Your Repo → Settings → Secrets and variables → Actions**

Add these 5 secrets:

| Secret Name | Value Source |
|-------------|--------------|
| `AZURE_CLIENT_ID` | `clientId` from JSON |
| `AZURE_CLIENT_SECRET` | `clientSecret` from JSON |
| `AZURE_SUBSCRIPTION_ID` | `subscriptionId` from JSON |
| `AZURE_TENANT_ID` | `tenantId` from JSON |
| `SQL_ADMIN_PASSWORD` | `SecurePass123!@#` |

### 3. Push & Deploy (1 minute)
```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

**🎉 That's it! GitHub Actions will automatically deploy your infrastructure.**

---

## 🔍 Verify Deployment

### Check GitHub Actions
- Go to **Actions** tab → **Deploy Azure Infrastructure**
- Monitor the workflow progress
- Look for green checkmarks ✅

### Check Azure Portal
- Navigate to resource group: `rg-webapp-3tier-demo`
- Verify these resources exist:
  - Virtual Network
  - Application Gateway
  - App Service
  - SQL Database

### Access Your App
- Check GitHub Actions output for public IP
- Visit: `http://[PUBLIC_IP]` or `https://webapp3tier-webapp.azurewebsites.net`

---

## 🚨 If Something Goes Wrong

### Common Quick Fixes
1. **Authentication Error** → Double-check all 5 GitHub secrets
2. **Resource Exists** → Change `prefix` in `terraform.tfvars.example`
3. **Permission Error** → Ensure service principal has Contributor role

### Emergency Cleanup
```bash
# Delete everything from Azure Portal:
Resource Groups → rg-webapp-3tier-demo → Delete
```

---

## 🎯 What Gets Deployed

```
Internet → Application Gateway → App Service → SQL Database
    ↓              ↓              ↓           ↓
Public IP      Load Balancer    Web App    Database
(Tier 1)        (Frontend)     (Backend)   (Data)
```

**Total Resources:** ~11 Azure resources
**Estimated Cost:** ~$50-100/month (with B1 App Service + S0 SQL)
**Deployment Time:** ~15-20 minutes

---

## 📞 Need Help?

1. **Check the full [DEPLOYMENT-GUIDE.md](./DEPLOYMENT-GUIDE.md)** for detailed troubleshooting
2. **Review GitHub Actions logs** for specific error messages
3. **Check Azure Activity Log** in the portal for resource creation issues

**🚀 Ready to deploy? Just push to main and watch the magic happen!**