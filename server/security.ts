// Security configuration and utilities
export const SECURITY_CONFIG = {
  // Content Security Policy directives
  CSP_DIRECTIVES: {
    defaultSrc: ["'self'"],
    styleSrc: [
      "'self'",
      "'unsafe-inline'",
      "https://fonts.googleapis.com",
      "https://cdn.jsdelivr.net"
    ],
    fontSrc: [
      "'self'",
      "https://fonts.gstatic.com",
      "https://cdn.jsdelivr.net"
    ],
    imgSrc: [
      "'self'",
      "data:",
      "https:",
      "blob:"
    ],
    scriptSrc: [
      "'self'",
      "'unsafe-inline'",
      "'unsafe-eval'", // Required for Vite in development
      "https://js.stripe.com"
    ],
    frameSrc: [
      "https://js.stripe.com",
      "https://hooks.stripe.com"
    ],
    connectSrc: [
      "'self'",
      "https://api.stripe.com",
      "wss://localhost:*", // For Vite HMR in development
      "ws://localhost:*"   // For Vite HMR in development
    ]
  },

  // Rate limiting configuration
  RATE_LIMITS: {
    general: {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100 // requests per window
    },
    booking: {
      windowMs: 60 * 60 * 1000, // 1 hour
      max: 5 // booking requests per hour
    }
  },

  // Input validation limits
  INPUT_LIMITS: {
    maxStringLength: 1000,
    maxEmailLength: 254,
    maxAttendees: 1000000
  },

  // Security headers
  SECURITY_HEADERS: {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
  }
};

// Input sanitization utility
export function sanitizeInput(input: string | null | undefined, maxLength = SECURITY_CONFIG.INPUT_LIMITS.maxStringLength): string {
  if (!input) return '';
  return input
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocols
    .replace(/data:/gi, '') // Remove data: protocols
    .trim()
    .substring(0, maxLength);
}

// Email validation utility
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= SECURITY_CONFIG.INPUT_LIMITS.maxEmailLength;
}

// Phone number sanitization
export function sanitizePhone(phone: string | null | undefined): string {
  if (!phone) return '';
  return phone.replace(/[^\d\s\-\+\(\)\.]/g, '').trim().substring(0, 20);
}

// HTTPS enforcement middleware
export function enforceHTTPS(req: any, res: any, next: any) {
  if (req.header('x-forwarded-proto') !== 'https' && 
      process.env.NODE_ENV === 'production' &&
      !req.path.startsWith('/health')) {
    return res.redirect(301, `https://${req.header('host')}${req.url}`);
  }
  next();
}

// Additional security headers middleware
export function setSecurityHeaders(req: any, res: any, next: any) {
  Object.entries(SECURITY_CONFIG.SECURITY_HEADERS).forEach(([header, value]) => {
    res.setHeader(header, value);
  });
  next();
}