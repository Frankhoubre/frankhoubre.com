import * as Sentry from "@sentry/nextjs";
import { isLocalRequest } from "@/lib/sentry-noise";

Sentry.init({
  dsn: "https://88604944f05e67099c7cd9e24e93eb50@o4511874293694464.ingest.de.sentry.io/4512612412555344",
  enabled: process.env.NODE_ENV === "production",
  tracesSampleRate: 0.1,
  // Vie privée (RGPD) : ni IP ni identité des visiteurs, ni cookies, ni corps
  // de requêtes (formulaires, e-mails).
  dataCollection: { userInfo: false, cookies: false, httpBodies: [] },
  // Un `next start` local (localhost) n'est pas la production (FRANKHOUBRE-6),
  // voir src/lib/sentry-noise.ts.
  beforeSend: (event) => (isLocalRequest(event) ? null : event),
});
