# Constitutional Video Analysis System

An AI-powered web application for analyzing video content to detect violations of the U.S. Constitution, ethical breaches, and procedural misconduct.

## Features

- **Video Upload & Analysis**: Upload videos for automated constitutional violation detection
- **Rule Engine**: Detects violations tied to specific amendments (4th, 5th, 6th, 14th)
- **Visual Detection**: AI models for identifying weapons, restraints, and procedural misconduct
- **Dashboard**: Real-time violation timeline and statistics
- **Annotation UI**: Manual review and scene labeling
- **Subscription Tiers**: Free trial (1 video), Professional ($50/50 videos), Enterprise ($200/500 videos)
- **PayPal Integration**: Secure payment processing

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: React, Tailwind CSS, Recharts
- **Database**: PostgreSQL with Sequelize ORM
- **Deployment**: Render.com
- **Authentication**: JWT

## Local Development

### Prerequisites

- Node.js 18+
- PostgreSQL 15+
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd constitutional-analysis-deploy
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd client && npm install && cd ..
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and other settings
   ```

4. **Start development servers**
   ```bash
   # Terminal 1: Backend
   npm run dev

   # Terminal 2: Frontend
   cd client && npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Deployment to Render

### Steps

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Render**
   - Visit [render.com](https://render.com)
   - Click "New +" and select "Web Service"
   - Connect your GitHub repository
   - Select the branch (main)
   - Render will auto-detect the Node.js environment

3. **Configure Environment**
   - Set `NODE_ENV` to `production`
   - Add `JWT_SECRET` (Render can auto-generate)
   - Database URL will be auto-configured if using Render PostgreSQL

4. **Deploy**
   - Click "Create Web Service"
   - Render will build and deploy automatically
   - Your app will be available at `https://<your-app-name>.onrender.com`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Videos
- `GET /api/videos` - Get user's videos
- `POST /api/videos/upload` - Upload and analyze video
- `GET /api/videos/:id` - Get video details

### Violations
- `GET /api/violations/video/:videoId` - Get violations for a video
- `PATCH /api/violations/:id` - Update violation review status
- `GET /api/violations/stats/summary` - Get violation statistics

### Payments
- `GET /api/payments/tiers` - Get pricing tiers
- `POST /api/payments/create-order` - Create PayPal order
- `POST /api/payments/capture-order` - Capture PayPal payment
- `GET /api/payments/history` - Get payment history

### Admin
- `GET /api/admin/stats` - Get system statistics
- `GET /api/admin/users` - Get all users
- `GET /api/admin/violations` - Get all violations

## Constitutional Amendments Covered

- **4th Amendment**: Unreasonable Search and Seizure
- **5th Amendment**: Self-Incrimination and Due Process
- **6th Amendment**: Right to Counsel
- **14th Amendment**: Equal Protection and Due Process

## Pricing Tiers

| Tier | Price | Videos/Month | Features |
|------|-------|--------------|----------|
| Free | $0 | 1 | Trial video upload |
| Professional | $50 | 50 | Priority support, detailed analytics |
| Enterprise | $200 | 500 | Unlimited analysis, priority support |

## Future Enhancements

- Real-time video streaming analysis
- Advanced ML model integration (YOLOv8, CLIP, MoViNet)
- Multi-jurisdiction legal corpus
- Advanced annotation tools
- Audit trail and compliance reporting
- API for third-party integrations

## Support

For issues or questions, please contact support@constitutionalanalysis.com

## License

Proprietary - All rights reserved
