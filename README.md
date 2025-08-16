# Run Tracker - Strava Training Data Visualizer

A production-ready Next.js application that securely connects to the Strava API to visualize your training data and track your running progress.

## ✨ Features

- 🔐 **Secure OAuth 2.0** authentication with NextAuth.js
- 🗄️ **Database Storage** - Tokens stored securely in PostgreSQL
- 🔄 **Automatic Token Refresh** - Never lose access to your data
- 📊 **Training Dashboard** with key statistics
- 🏃 **Activity List** with detailed information
- 📱 **Responsive Design** for mobile and desktop
- ⚡ **Real-time Data** from your Strava account
- 🛡️ **Production Ready** - Secure session management

## 🏗️ Architecture

- **Next.js 15** - React framework with App Router
- **NextAuth.js** - Secure authentication and session management
- **Prisma ORM** - Type-safe database operations
- **PostgreSQL** - Production-ready database
- **TypeScript** - Type safety throughout
- **Tailwind CSS** - Modern styling

## 🚀 Quick Start

### Prerequisites

1. **Node.js 18+** installed
2. **PostgreSQL database** (local or cloud)
3. **Strava API application** created

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd run-tracker
npm install
```

### 2. Database Setup

#### Option A: Local PostgreSQL
```bash
# Install PostgreSQL locally
# Create a database named 'run-tracker'
```

#### Option B: Cloud Database (Recommended)
- **Supabase**: [supabase.com](https://supabase.com) (Free tier available)
- **Railway**: [railway.app](https://railway.app) (Free tier available)
- **Neon**: [neon.tech](https://neon.tech) (Free tier available)

### 3. Environment Variables

Create `.env.local` with your configuration:

```env
# Database
DATABASE_URL="postgresql://username:password@host:port/database"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-here"

# Strava API
STRAVA_CLIENT_ID="your-strava-client-id"
STRAVA_CLIENT_SECRET="your-strava-client-secret"
```

### 4. Strava API Setup

1. Go to [Strava API Settings](https://www.strava.com/settings/api)
2. Create a new application
3. Set **Authorization Callback Domain** to `localhost` for development
4. Copy your **Client ID** and **Client Secret**

### 5. Database Migration

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# (Optional) View your database
npx prisma studio
```

### 6. Start Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and connect with Strava!

## 🔒 Security Features

### What Makes This Production-Ready

- **Secure Token Storage**: Tokens stored in database, not URL parameters
- **Automatic Refresh**: Tokens refreshed before expiration
- **Session Management**: Secure sessions with NextAuth.js
- **CSRF Protection**: Built-in protection against CSRF attacks
- **Type Safety**: Full TypeScript coverage
- **Database Migrations**: Safe schema changes

### Token Management

The app automatically:
- Stores tokens securely in PostgreSQL
- Refreshes tokens 5 minutes before expiration
- Handles authentication errors gracefully
- Maintains user sessions across browser restarts

## 📁 Project Structure

```
run-tracker/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts      # NextAuth configuration
│   │   └── activities/
│   │       └── route.ts          # Secure activities API
│   ├── page.tsx                  # Main application
│   └── layout.tsx                # App layout with SessionProvider
├── components/
│   ├── Dashboard.tsx             # Training dashboard
│   └── ActivityList.tsx          # Activity list component
├── lib/
│   ├── prisma.ts                 # Database client
│   ├── strava.ts                 # Strava API utilities
│   └── token-service.ts          # Secure token management
├── prisma/
│   └── schema.prisma             # Database schema
└── types/
    └── next-auth.d.ts            # TypeScript declarations
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect Repository**:
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Set Environment Variables** in Vercel dashboard:
   - `DATABASE_URL`
   - `NEXTAUTH_URL`
   - `NEXTAUTH_SECRET`
   - `STRAVA_CLIENT_ID`
   - `STRAVA_CLIENT_SECRET`

3. **Update Strava App**:
   - Set callback domain to your Vercel domain
   - Update application website

4. **Deploy**:
   ```bash
   vercel --prod
   ```

### Railway

1. Connect your GitHub repository
2. Add PostgreSQL service
3. Set environment variables
4. Deploy automatically on push

## 📊 Database Schema

The app uses these main tables:

- **User**: NextAuth user accounts
- **Account**: OAuth provider accounts
- **Session**: User sessions
- **StravaToken**: Secure token storage

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Database Commands

```bash
npx prisma studio    # Open database GUI
npx prisma generate  # Generate Prisma client
npx prisma migrate dev # Run migrations
npx prisma db push   # Push schema changes
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] Strava authentication flow
- [ ] Token refresh functionality
- [ ] Activity data display
- [ ] Session persistence
- [ ] Error handling
- [ ] Mobile responsiveness

## 📈 Monitoring

### Database Queries

```sql
-- Check active users
SELECT COUNT(*) FROM "User";

-- Check token status
SELECT
  u.name,
  st."expiresAt"
FROM "StravaToken" st
JOIN "User" u ON st."userId" = u.id;
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

- **Strava API**: [Strava API Documentation](https://developers.strava.com/docs/)
- **NextAuth.js**: [NextAuth Documentation](https://next-auth.js.org/)
- **Prisma**: [Prisma Documentation](https://www.prisma.io/docs/)
- **Issues**: Open an issue in this repository

## 🔄 Production Setup

For detailed production deployment instructions, see [PRODUCTION_SETUP.md](./PRODUCTION_SETUP.md).

---

**Happy Running! 🏃‍♂️**
