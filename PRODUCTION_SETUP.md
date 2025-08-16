# Production Setup Guide

This guide will help you deploy the Run Tracker app to production with proper security and database management.

## 🚀 Production Architecture

### What We've Implemented

1. **NextAuth.js** - Secure session management
2. **Prisma ORM** - Database abstraction and migrations
3. **PostgreSQL** - Production-ready database
4. **Token Service** - Automatic token refresh
5. **Secure API Routes** - Session-based authentication

### Security Improvements

- ✅ Tokens stored securely in database (not URL parameters)
- ✅ Automatic token refresh before expiration
- ✅ Session-based authentication
- ✅ CSRF protection via NextAuth
- ✅ Secure cookie handling

## 📋 Prerequisites

1. **Database**: PostgreSQL (recommended: Supabase, Railway, or Neon)
2. **Hosting**: Vercel, Railway, or similar
3. **Environment Variables**: Properly configured secrets

## 🔧 Setup Steps

### 1. Database Setup

#### Option A: Supabase (Recommended)
```bash
# Create a new project at https://supabase.com
# Get your database URL from Settings > Database
```

#### Option B: Railway
```bash
# Create a new project at https://railway.app
# Add PostgreSQL service
# Get your database URL from the service
```

### 2. Environment Variables

Create `.env.local` for development and set these in your production environment:

```env
# Database
DATABASE_URL="postgresql://username:password@host:port/database"

# NextAuth
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-super-secret-key-here"

# Strava API
STRAVA_CLIENT_ID="your-strava-client-id"
STRAVA_CLIENT_SECRET="your-strava-client-secret"
```

### 3. Database Migration

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate deploy

# (Optional) Seed database
npx prisma db seed
```

### 4. Strava App Configuration

1. Go to [Strava API Settings](https://www.strava.com/settings/api)
2. Update your app settings:
   - **Authorization Callback Domain**: `your-domain.com`
   - **Application Website**: `https://your-domain.com`
   - **Application Description**: Your app description

### 5. Deployment

#### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

#### Railway
```bash
# Connect your GitHub repo
# Railway will auto-deploy on push
```

## 🔒 Security Checklist

- [ ] Environment variables set in production
- [ ] Database URL is secure and private
- [ ] NextAuth secret is strong and unique
- [ ] Strava callback domain matches production URL
- [ ] HTTPS enabled
- [ ] Database migrations run successfully

## 🧪 Testing Production

1. **Authentication Flow**:
   - Test sign in with Strava
   - Verify tokens are stored in database
   - Test automatic token refresh

2. **API Endpoints**:
   - Test `/api/activities` with valid session
   - Verify unauthorized access is blocked

3. **Database**:
   - Check that users and tokens are created
   - Verify token refresh updates database

## 📊 Monitoring

### Database Monitoring
```sql
-- Check active users
SELECT COUNT(*) FROM "User";

-- Check token status
SELECT
  u.name,
  st."expiresAt",
  st."updatedAt"
FROM "StravaToken" st
JOIN "User" u ON st."userId" = u.id;
```

### Application Monitoring
- Set up error tracking (Sentry, LogRocket)
- Monitor API response times
- Track authentication success/failure rates

## 🔄 Maintenance

### Regular Tasks
1. **Token Cleanup**: Remove expired tokens (automatic with Prisma)
2. **Database Backups**: Set up automated backups
3. **Security Updates**: Keep dependencies updated
4. **Monitoring**: Check logs for errors

### Token Refresh
The app automatically handles token refresh, but you can monitor it:
```sql
-- Check tokens expiring soon
SELECT
  u.name,
  st."expiresAt"
FROM "StravaToken" st
JOIN "User" u ON st."userId" = u.id
WHERE st."expiresAt" < NOW() + INTERVAL '1 hour';
```

## 🚨 Troubleshooting

### Common Issues

1. **"Invalid client_id" Error**
   - Check STRAVA_CLIENT_ID in environment
   - Verify Strava app callback domain

2. **Database Connection Issues**
   - Verify DATABASE_URL format
   - Check database permissions
   - Ensure migrations are run

3. **Token Refresh Failures**
   - Check STRAVA_CLIENT_SECRET
   - Verify user has valid refresh token
   - Check Strava API rate limits

### Debug Commands
```bash
# Check environment variables
curl https://your-domain.com/api/test-env

# Check database connection
npx prisma db pull

# View logs
vercel logs
```

## 📈 Scaling Considerations

1. **Database**: Consider connection pooling for high traffic
2. **Caching**: Add Redis for session caching
3. **CDN**: Use Vercel's edge network
4. **Rate Limiting**: Implement API rate limiting
5. **Monitoring**: Add performance monitoring

## 🔐 Advanced Security

### Additional Security Measures
1. **Rate Limiting**: Implement API rate limiting
2. **Input Validation**: Add request validation
3. **Audit Logging**: Log authentication events
4. **CORS**: Configure proper CORS settings
5. **Security Headers**: Add security headers

### Example Security Headers
```typescript
// next.config.ts
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};
```

## 📞 Support

For production issues:
1. Check application logs
2. Verify environment variables
3. Test database connectivity
4. Review Strava API documentation
5. Contact hosting provider support

---

**Remember**: Always test thoroughly in a staging environment before deploying to production!

