# Jake Rivers - Country Rap Artist Website

A complete multi-page country rap artist website featuring an orange and brown color palette with authentic country styling.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Country Theme**: Custom orange/brown color palette with wood patterns and country fonts
- **Multi-Page Navigation**: Home, About, Music, Videos, Tour, Merch, Fan Blog, and Booking pages
- **Interactive Components**: Music player, fan messaging system, newsletter signup, booking form
- **Backend API**: Full Express.js backend with in-memory storage for all data
- **Modern Tech Stack**: React, TypeScript, Tailwind CSS, Express.js, Drizzle ORM

## Pages Included

1. **Home** - Hero section, latest news, newsletter signup
2. **About** - Artist biography, musical journey milestones
3. **Music** - Featured album, music player, discography
4. **Videos** - Featured video, music video gallery
5. **Tour** - Upcoming tour dates, ticket purchasing
6. **Merch** - Official merchandise store with products
7. **Fan Blog** - Interactive fan messaging system with likes
8. **Booking** - Professional booking request form

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development and building
- Tailwind CSS for styling
- shadcn/ui component library
- TanStack Query for data management
- Wouter for routing
- React Hook Form with Zod validation

### Backend
- Express.js with TypeScript
- In-memory storage (easily replaceable with database)
- RESTful API endpoints
- Zod schema validation
- CORS and request logging

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Development Mode**
   ```bash
   npm run dev
   ```
   This starts both the Express server and Vite development server.

3. **Production Build**
   ```bash
   npm run build
   ```

## Environment Variables

- `PORT` - Server port (defaults to 5000)
- `NODE_ENV` - Environment mode (development/production)

## API Endpoints

- `POST /api/newsletter` - Newsletter subscription
- `GET /api/newsletter` - Get all subscriptions
- `POST /api/fan-messages` - Create fan message
- `GET /api/fan-messages` - Get all fan messages
- `POST /api/fan-messages/:id/like` - Like a fan message
- `POST /api/booking` - Create booking request
- `GET /api/booking` - Get all booking requests

## Project Structure

```
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── lib/          # Utilities and configuration
│   │   └── hooks/        # Custom React hooks
├── server/               # Express backend
│   ├── routes.ts         # API route definitions
│   ├── storage.ts        # Data storage interface
│   └── index.ts          # Server entry point
├── shared/               # Shared types and schemas
└── components.json       # shadcn/ui configuration
```

## Customization

### Colors
The country theme colors are defined in `client/src/index.css`:
- `--country-orange`: Main orange color
- `--country-brown`: Main brown color
- `--country-cream`: Light background color

### Content
- Update artist information in page components
- Replace placeholder images with actual photos
- Modify tour dates, merchandise, and music content
- Customize the booking form fields as needed

## Database Integration

The current setup uses in-memory storage. To add a real database:

1. Configure your database connection in `drizzle.config.ts`
2. Run database migrations: `npm run db:push`
3. Update the storage implementation in `server/storage.ts`

## Deployment

The application is ready for deployment on platforms like:
- Replit (configured)
- Vercel
- Netlify
- Railway
- Digital Ocean

Make sure to set the `PORT` environment variable and configure your database if using persistent storage.

## Support

For questions or customization requests, please refer to the code comments and documentation within the source files.

---

Built with modern web technologies for optimal performance and user experience.