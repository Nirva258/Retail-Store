# Deployment Guide

This guide will help you deploy the Retail Clothing Store Platform to production.

## 🚀 Deployment Overview

- **Frontend**: Deploy to Vercel (recommended) or Netlify
- **Backend**: Deploy to Render (recommended) or Railway
- **Database**: Use PostgreSQL (Render, Railway, or Supabase)

## 📋 Prerequisites

1. GitHub repository with your code
2. Vercel account (for frontend)
3. Render account (for backend)
4. PostgreSQL database (Render, Railway, or Supabase)

## 🎯 Step-by-Step Deployment

### 1. Backend Deployment (Render)

1. **Create a new Web Service on Render**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository

2. **Configure the service**
   - **Name**: `retail-store-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run db:generate`
   - **Start Command**: `npm start`
   - **Root Directory**: `retail-store-backend`

3. **Set Environment Variables**
   ```
   DATABASE_URL=postgresql://username:password@host:port/database
   JWT_SECRET=your-super-secret-jwt-key-here
   NODE_ENV=production
   PORT=10000
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Note the service URL (e.g., `https://retail-store-backend.onrender.com`)

### 2. Database Setup

1. **Create PostgreSQL Database on Render**
   - Go to "New +" → "PostgreSQL"
   - Choose a name and region
   - Create the database
   - Copy the connection string

2. **Run Database Migrations**
   ```bash
   # In your local backend directory
   DATABASE_URL="your-render-database-url" npm run db:push
   DATABASE_URL="your-render-database-url" npm run seed
   ```

### 3. Frontend Deployment (Vercel)

1. **Create a new project on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure the project**
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

3. **Set Environment Variables**
   ```
   VITE_API_URL=https://retail-store-backend.onrender.com
   VITE_NODE_ENV=production
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Note the deployment URL (e.g., `https://retail-store.vercel.app`)

### 4. Update Backend CORS Settings

Update your backend CORS configuration to allow your frontend domain:

```javascript
// In retail-store-backend/src/server.js
app.use(cors({
  origin: [
    'https://your-frontend-domain.vercel.app',
    'http://localhost:5173' // Keep for local development
  ],
  credentials: true
}));
```

## 🔧 Environment Variables Reference

### Backend Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@host:port/db` |
| `JWT_SECRET` | Secret key for JWT tokens | `your-super-secret-key` |
| `NODE_ENV` | Environment mode | `production` |
| `PORT` | Server port | `10000` |

### Frontend Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `https://your-backend.onrender.com` |
| `VITE_NODE_ENV` | Environment mode | `production` |

## 🗄 Database Setup

### Option 1: Render PostgreSQL (Recommended)

1. Create a PostgreSQL database on Render
2. Use the provided connection string
3. Run migrations and seed data

### Option 2: Supabase

1. Create a new project on [supabase.com](https://supabase.com)
2. Get the connection string from Settings → Database
3. Update your backend environment variables

### Option 3: Railway

1. Create a new PostgreSQL service on [railway.app](https://railway.app)
2. Get the connection string from the service dashboard
3. Update your backend environment variables

## 🔄 Continuous Deployment

### Automatic Deployments

Both Vercel and Render support automatic deployments:

- **Vercel**: Deploys on every push to main branch
- **Render**: Deploys on every push to main branch

### Manual Deployments

You can also trigger manual deployments:

- **Vercel**: Go to project dashboard → Deployments → Redeploy
- **Render**: Go to service dashboard → Manual Deploy

## 🧪 Testing Production Deployment

### 1. Test Backend API

```bash
# Test health endpoint
curl https://your-backend.onrender.com/api/health

# Test products endpoint
curl https://your-backend.onrender.com/api/products
```

### 2. Test Frontend

1. Visit your frontend URL
2. Test user registration and login
3. Test product browsing and cart functionality
4. Test checkout process

### 3. Test Database

1. Check if sample data was seeded
2. Test user registration (creates new user in database)
3. Test product creation (admin functionality)

## 🚨 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure frontend URL is added to backend CORS origins
   - Check that credentials are enabled

2. **Database Connection Issues**
   - Verify DATABASE_URL is correct
   - Check if database is accessible from Render

3. **Build Failures**
   - Check build logs in deployment dashboard
   - Ensure all dependencies are in package.json
   - Verify environment variables are set

4. **Environment Variables**
   - Double-check all required variables are set
   - Ensure no typos in variable names
   - Verify values are correct

### Debugging Steps

1. **Check Deployment Logs**
   - Vercel: Project → Functions → View Function Logs
   - Render: Service → Logs

2. **Test API Endpoints**
   - Use Postman or curl to test backend endpoints
   - Check if database queries are working

3. **Check Network Tab**
   - Open browser dev tools
   - Check for failed API requests
   - Verify CORS headers

## 📊 Monitoring and Analytics

### Vercel Analytics
- Enable Vercel Analytics in project settings
- Monitor page views and performance

### Render Monitoring
- Use Render's built-in monitoring
- Set up alerts for service downtime

### Database Monitoring
- Monitor database performance
- Set up alerts for connection issues

## 🔒 Security Considerations

### Production Security

1. **Environment Variables**
   - Never commit .env files
   - Use strong, unique secrets
   - Rotate secrets regularly

2. **Database Security**
   - Use strong database passwords
   - Enable SSL connections
   - Regular backups

3. **API Security**
   - Rate limiting is enabled
   - CORS is properly configured
   - Input validation is in place

## 📈 Performance Optimization

### Frontend Optimization
- Images are optimized
- Code splitting is implemented
- Caching headers are set

### Backend Optimization
- Database queries are optimized
- Rate limiting prevents abuse
- Error handling is comprehensive

## 🎉 Success!

Once deployed, your retail clothing store platform will be live and accessible to users worldwide!

### Next Steps
1. Test all functionality thoroughly
2. Set up monitoring and alerts
3. Configure custom domain (optional)
4. Set up SSL certificates (automatic with Vercel/Render)
5. Monitor performance and user feedback

## 📞 Support

If you encounter issues during deployment:

1. Check the troubleshooting section above
2. Review deployment logs
3. Test each component individually
4. Contact support if needed

Remember to keep your deployment URLs and credentials secure!
