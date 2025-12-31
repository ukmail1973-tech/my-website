import type { Express, RequestHandler } from "express";
import session from "express-session";
import connectPg from "connect-pg-simple";

export function getAdminSession() {
  const sessionTtl = 24 * 60 * 60 * 1000; // 24 hours
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: false,
    ttl: sessionTtl,
    tableName: "sessions",
  });
  return session({
    secret: process.env.SESSION_SECRET!,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    name: "admin_session",
    cookie: {
      httpOnly: true,
      secure: true,
      maxAge: sessionTtl,
      path: "/admin",
    },
  });
}

export function setupAdminAuth(app: Express): void {
  app.use(getAdminSession());
}

export const isAdminAuthenticated: RequestHandler = (req, res, next) => {
  if (req.session && (req.session as any).adminUsername) {
    return next();
  }
  res.status(401).json({ message: "Unauthorized" });
};

export function setAdminSession(req: any, username: string): void {
  req.session.adminUsername = username;
  req.session.loginTime = Date.now();
}

export function clearAdminSession(req: any): void {
  if (req.session) {
    (req.session as any).adminUsername = null;
    (req.session as any).loginTime = null;
  }
}

export function getAdminUsername(req: any): string | null {
  return (req.session as any)?.adminUsername || null;
}
