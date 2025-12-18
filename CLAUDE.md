# Teleia House - Project Guidelines

## Project Overview

**Teleia House** is a real estate platform similar to Zillow and Airbnb where users can publish properties for sale or rental. The platform enables property owners to list their homes with images, descriptions, and pricing, while buyers/renters can browse, search, and contact owners.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 (App Router) |
| **UI** | React 19, TailwindCSS 4 |
| **Language** | TypeScript 5 |
| **Database** | MongoDB (database: `houses`) |
| **Authentication** | Firebase Auth |
| **Image Storage** | Cloudflare R2 |
| **Error Monitoring** | Sentry |
| **CDN** | Planned (not yet implemented) |

---

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/             # Auth routes (login, register, forgot-password)
│   ├── (main)/             # Main app routes (protected)
│   │   ├── dashboard/      # User dashboard
│   │   ├── properties/     # Property listings
│   │   └── profile/        # User profile
│   ├── api/                # API routes
│   │   ├── auth/           # Auth-related endpoints
│   │   ├── properties/     # Property CRUD endpoints
│   │   ├── images/         # Image upload/delete endpoints
│   │   └── users/          # User management endpoints
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   └── globals.css         # Global styles
├── components/             # Reusable UI components
│   ├── ui/                 # Base UI components (buttons, inputs, cards)
│   ├── forms/              # Form components
│   ├── layout/             # Layout components (header, footer, sidebar)
│   └── properties/         # Property-specific components
├── lib/                    # Utility libraries
│   ├── mongodb.ts          # MongoDB connection
│   ├── firebase.ts         # Firebase client config
│   ├── firebase-admin.ts   # Firebase Admin SDK
│   ├── r2.ts               # Cloudflare R2 client
│   ├── sentry.ts           # Sentry configuration
│   └── utils.ts            # Helper functions
├── models/                 # MongoDB/Mongoose models
│   ├── User.ts
│   ├── Property.ts
│   └── Image.ts
├── hooks/                  # Custom React hooks
│   ├── useAuth.ts          # Authentication hook
│   ├── useProperties.ts    # Properties data hook
│   └── useUpload.ts        # Image upload hook
├── context/                # React Context providers
│   └── AuthContext.tsx     # Authentication context
├── types/                  # TypeScript type definitions
│   ├── property.ts
│   ├── user.ts
│   └── api.ts
└── middleware.ts           # Next.js middleware (auth protection)
```

---

## Environment Variables

Create a `.env.local` file with the following variables:

```bash
# MongoDB
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/houses?retryWrites=true&w=majority

# Firebase Client (public)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Firebase Admin (server-side only)
FIREBASE_ADMIN_PROJECT_ID=
FIREBASE_ADMIN_CLIENT_EMAIL=
FIREBASE_ADMIN_PRIVATE_KEY=

# Cloudflare R2
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
R2_PUBLIC_URL=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Database Schema (MongoDB)

### Users Collection
```typescript
interface User {
  _id: ObjectId;
  firebaseUid: string;          // Firebase Auth UID
  email: string;
  displayName: string;
  photoURL?: string;
  phone?: string;
  role: 'user' | 'agent' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}
```

### Properties Collection (Buy)
```typescript
interface Property {
  _id: ObjectId;
  ownerId: ObjectId;            // Reference to Users
  title: string;
  description: string;
  type: 'sale' | 'rent';
  propertyType: 'house' | 'apartment' | 'condo' | 'townhouse' | 'land' | 'commercial';
  status: 'active' | 'pending' | 'sold' | 'rented' | 'inactive';
  price: number;
  currency: string;             // USD, EUR, etc.
  rentPeriod?: 'day' | 'week' | 'month' | 'year';  // For rentals
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    area: number;               // Square feet/meters
    areaUnit: 'sqft' | 'sqm';
    yearBuilt?: number;
    parking?: number;
    furnished?: boolean;
    amenities: string[];        // Pool, gym, garden, etc.
  };
  images: {
    key: string;                // R2 object key
    url: string;                // Public URL
    isPrimary: boolean;
    order: number;
  }[];
  views: number;
  favorites: ObjectId[];        // User IDs who favorited
  createdAt: Date;
  updatedAt: Date;
}
```

### Properties Collection (Rent)
```typescript
interface Property {
  _id: ObjectId;
  ownerId: ObjectId;            // Reference to Users
  title: string;
  description: string;
  type: 'sale' | 'rent';
  propertyType: 'house' | 'apartment' | 'condo' | 'townhouse' | 'land' | 'commercial';
  status: 'active' | 'pending' | 'sold' | 'rented' | 'inactive';
  price: number;
  currency: string;             // USD, EUR, etc.
  rentPeriod?: 'day' | 'week' | 'month' | 'year';  // For rentals
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    area: number;               // Square feet/meters
    areaUnit: 'sqft' | 'sqm';
    yearBuilt?: number;
    parking?: number;
    furnished?: boolean;
    amenities: string[];        // Pool, gym, garden, etc.
  };
  images: {
    key: string;                // R2 object key
    url: string;                // Public URL
    isPrimary: boolean;
    order: number;
  }[];
  views: number;
  favorites: ObjectId[];        // User IDs who favorited
  createdAt: Date;
  updatedAt: Date;
}
```

### Images Collection (metadata)
```typescript
interface Image {
  _id: ObjectId;
  propertyId: ObjectId;
  uploaderId: ObjectId;
  key: string;                  // R2 object key
  url: string;                  // Public URL
  filename: string;
  mimeType: string;
  size: number;                 // Bytes
  width?: number;
  height?: number;
  createdAt: Date;
}
```

---

## Integration Patterns

### MongoDB Connection (`lib/mongodb.ts`)
```typescript
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function connectToDatabase() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
```

### Firebase Auth Client (`lib/firebase.ts`)
```typescript
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
```

### Firebase Admin (`lib/firebase-admin.ts`)
```typescript
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    }),
  });
}

export const adminAuth = getAuth();
```

### Cloudflare R2 Client (`lib/r2.ts`)
```typescript
import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';

export const r2Client = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

export async function uploadToR2(key: string, body: Buffer, contentType: string) {
  await r2Client.send(new PutObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME,
    Key: key,
    Body: body,
    ContentType: contentType,
  }));
  return `${process.env.R2_PUBLIC_URL}/${key}`;
}

export async function deleteFromR2(key: string) {
  await r2Client.send(new DeleteObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME,
    Key: key,
  }));
}
```

### Sentry Setup
```typescript
// sentry.client.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});

// sentry.server.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

---

## API Route Patterns

### Authentication Middleware
```typescript
// Verify Firebase token in API routes
import { adminAuth } from '@/lib/firebase-admin';
import { NextRequest, NextResponse } from 'next/server';

export async function verifyAuth(request: NextRequest) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return { error: 'Unauthorized', status: 401 };
  }

  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    return { user: decodedToken };
  } catch {
    return { error: 'Invalid token', status: 401 };
  }
}
```

### Example API Route (`app/api/properties/route.ts`)
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Property from '@/models/Property';
import { verifyAuth } from '@/lib/auth';

export async function GET(request: NextRequest) {
  await connectToDatabase();
  
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const city = searchParams.get('city');
  
  const query: any = { status: 'active' };
  if (type) query.type = type;
  if (city) query['address.city'] = city;
  
  const properties = await Property.find(query)
    .populate('ownerId', 'displayName email')
    .sort({ createdAt: -1 })
    .limit(20);
    
  return NextResponse.json(properties);
}

export async function POST(request: NextRequest) {
  const authResult = await verifyAuth(request);
  if (authResult.error) {
    return NextResponse.json({ error: authResult.error }, { status: authResult.status });
  }

  await connectToDatabase();
  const body = await request.json();
  
  const property = await Property.create({
    ...body,
    ownerId: authResult.user.uid,
  });
  
  return NextResponse.json(property, { status: 201 });
}
```

---

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

---

## Required Dependencies

```bash
# Core
npm install mongoose firebase firebase-admin

# Cloudflare R2 (S3-compatible)
npm install @aws-sdk/client-s3

# Sentry
npm install @sentry/nextjs

# UI (recommended)
npm install lucide-react clsx tailwind-merge

# Forms & Validation (recommended)
npm install react-hook-form zod @hookform/resolvers
```

---

## Security Guidelines

1. **Never expose Firebase Admin credentials** to the client
2. **Always validate Firebase tokens** on API routes that modify data
3. **Sanitize user inputs** before database operations
4. **Use environment variables** for all secrets
5. **Implement rate limiting** on API routes
6. **Validate file types and sizes** before R2 uploads
7. **Use HTTPS** in production

---

## Code Style

- Use **TypeScript strict mode**
- Follow **ESLint** rules configured in the project
- Use **async/await** over Promises
- Prefer **Server Components** where possible
- Use **'use client'** directive only when necessary
- Keep components **small and focused**
- Use **meaningful variable and function names**

---

## Future Enhancements (Planned)

- [ ] Real-time messaging between users
- [ ] Advanced search with filters
- [ ] Map integration (Mapbox)
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Analytics dashboard
