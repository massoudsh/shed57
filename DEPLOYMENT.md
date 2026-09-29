# Deployment Guide for Shed57 (Next.js)

This guide covers deploying the Shed57 weblog (`web/` — Next.js standalone) to production.

## Prerequisites

- Node.js 18.0.0 or higher
- A database (PostgreSQL recommended)
- A server you control (VPS, home server, Raspberry Pi, etc.) with SSH access

## Quick Start

### 1. Environment Setup

```bash
# Run the environment setup script
npm run setup:env

# Or manually create .env file with the following variables:
# DATABASE_URL="postgresql://username:password@localhost:5432/your_database"
# JWT_SECRET="your-secure-jwt-secret"
# SESSION_SECRET="your-secure-session-secret"
# ADMIN_EMAIL="admin@yourdomain.com"
# ADMIN_PASSWORD="your-secure-admin-password"
```

### 2. Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Push database schema
npm run db:push

# Seed the database with initial data
npm run db:seed
```

### 3. Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment Options

### Self-hosted (Node, Recommended)

The project builds a **Next.js standalone** server from `web/`.

1. **Build on the server**

   ```bash
   git pull
   npm ci
   cd web && npm ci && cd ..
   npm run build
   ```

2. **Configure environment variables**
   - Create/update `.env` on the server with production values (see Environment Variables below).

3. **Run the server**

   ```bash
   npm run start   # Next.js on PORT 3000 (default)
   ```

   Keep it alive with a process manager (`pm2 start npm --name shed57 -- run start`, or a `systemd` unit), and put it behind a reverse proxy (nginx/Caddy) for TLS.

4. **Deploy on push**
   - Set up a CI job (or a simple `git pull` webhook/cron on the server) to rebuild and restart the process manager after each push to `main`.

### ArvanCloud (recommended for Iran-friendly hosting)

Shed57 is **Next.js** (standalone Node). Prefer an Arvan **Cloud Server** running Node 22 + nginx/Caddy, not Object Storage alone.

1. Provision a Cloud Server; open ports 22/80/443; install Node **22**, nginx, and pm2 or systemd.
2. Clone the repo, copy `env.example` → `.env`, set at least `JWT_SECRET`, `SESSION_SECRET`, `SITE_URL`, and proxy to **`127.0.0.1:3000`**.
3. Build and run: `npm ci && cd web && npm ci && cd .. && npm run build && npm run start` (keep alive with pm2/systemd). Sample unit: `deploy/arvan/shed57.service`.
4. Point DNS A records at the server IP (Arvan CDN/DNS panel). Terminate HTTPS with Certbot on the VM and/or Arvan CDN certificates. Sample proxy: `deploy/arvan/nginx-shed57.conf`.
5. Optional Docker/PaaS path: build the root `Dockerfile` (`HOST=0.0.0.0`) and deploy to Arvan Cloud Container.
6. Postgres/`DATABASE_URL` (e.g. Supabase) is optional for public MDX content; required for `/admin`.

Full recipe and blockers: project store `docs/arvan-deploy.md`. SSH deploy workflow template (needs your secrets): `deploy/arvan/github-deploy-arvan.workflow.yml`.

### Netlify

1. **Connect your repository**
   - Go to [netlify.com](https://netlify.com)
   - Connect your GitHub repository
   - Use the following build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`

2. **Configure environment variables**
   - In Netlify dashboard, go to Site settings > Environment variables
   - Add all required environment variables

3. **Deploy**
   - Push to your main branch
   - Netlify will automatically build and deploy

### Railway

1. **Connect your repository**
   - Go to [railway.app](https://railway.app)
   - Create a new project from GitHub repository

2. **Add database**
   - Add PostgreSQL service
   - Copy the database URL to your environment variables

3. **Deploy**
   - Railway will automatically detect and deploy your Astro app

## Environment Variables

### Required Variables

```bash
# Database
DATABASE_URL="postgresql://username:password@host:port/database"

# Authentication
JWT_SECRET="your-secure-jwt-secret-key"
SESSION_SECRET="your-secure-session-secret-key"

# Admin
ADMIN_EMAIL="admin@yourdomain.com"
ADMIN_PASSWORD="your-secure-admin-password"
```

### Optional Variables

```bash
# Site Configuration
SITE_URL="https://yourdomain.com"
SITE_NAME="Your Site Name"
SITE_DESCRIPTION="Your site description"

# Email (for password reset, notifications)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
FROM_EMAIL="noreply@yourdomain.com"

# Security
CORS_ORIGIN="https://yourdomain.com"
RATE_LIMIT_WINDOW="900000"
RATE_LIMIT_MAX_REQUESTS="100"

# Analytics
GOOGLE_ANALYTICS_ID="GA_MEASUREMENT_ID"
GOOGLE_TAG_MANAGER_ID="GTM_ID"
```

## Database Management

### Production Database Setup

1. **Create a production database**
   - Use a managed PostgreSQL service (AWS RDS, Google Cloud SQL, Supabase, etc.)
   - Or use Railway Postgres, etc.

2. **Run migrations**

   ```bash
   # Generate Prisma client
   npm run db:generate

   # Push schema to production database
   DATABASE_URL="your-production-database-url" npm run db:push

   # Seed with initial data
   DATABASE_URL="your-production-database-url" npm run db:seed
   ```

### Database Maintenance

```bash
# View your database in Prisma Studio
npm run db:studio

# Create a new migration
npm run db:migrate

# Reset database (development only)
npx prisma migrate reset
```

## Security Checklist

- [ ] Use strong, unique secrets for JWT_SECRET and SESSION_SECRET
- [ ] Use HTTPS in production
- [ ] Set secure admin password
- [ ] Configure CORS_ORIGIN for your domain
- [ ] Enable rate limiting
- [ ] Keep dependencies updated
- [ ] Use environment variables for all sensitive data
- [ ] Never commit .env files to version control

## Performance Optimization

### Build Optimization

```bash
# Analyze bundle size
npm run build

# Check for unused dependencies
npm audit
```

### Runtime Optimization

- Enable image optimization in `astro.config.ts`
- Use CDN for static assets
- Configure caching headers
- Enable compression

## Monitoring and Analytics

### Error Monitoring

Consider integrating:

- Sentry for error tracking
- LogRocket for session replay
- Google Analytics for usage analytics

### Health Checks

Create a health check endpoint:

```typescript
// src/pages/api/health.ts
export async function GET() {
  return new Response(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  })
}
```

## Troubleshooting

### Common Issues

1. **Database connection errors**
   - Check DATABASE_URL format
   - Ensure database is accessible
   - Verify credentials

2. **Build failures**
   - Check Node.js version compatibility
   - Clear node_modules and reinstall
   - Check for TypeScript errors

3. **Authentication issues**
   - Verify JWT_SECRET is set
   - Check cookie settings
   - Ensure HTTPS in production

### Getting Help

- Check the [Astro documentation](https://docs.astro.build)
- Review [Prisma documentation](https://www.prisma.io/docs)
- Open an issue on the repository

## Maintenance

### Regular Tasks

- [ ] Update dependencies monthly
- [ ] Monitor database performance
- [ ] Review and rotate secrets quarterly
- [ ] Backup database regularly
- [ ] Monitor error logs

### Updates

```bash
# Update dependencies
npm update

# Update Astro
npm install astro@latest

# Update Prisma
npm install prisma@latest @prisma/client@latest
```

## Support

For additional support:

- GitHub Issues: [Create an issue](https://github.com/cworld1/astro-theme-pure/issues)
- Documentation: [Astro Theme Pure Docs](https://astro-pure.js.org/docs)
- Community: [Astro Discord](https://astro.build/chat)
