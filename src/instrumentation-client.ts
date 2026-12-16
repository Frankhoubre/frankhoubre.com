import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://88604944f05e67099c7cd9e24e93eb50@o4511874293694464.ingest.de.sentry.io/4512612412555344",
  // Seulement en production : le quota gratuit est partagé entre tous les sites.
  enabled: process.env.NODE_ENV === "production",
  // 10 % des navigations tracées.
  tracesSampleRate: 0.1,
  // Vie privée (RGPD) : ni IP ni identité des visiteurs, ni cookies, ni corps
  // de requêtes (formulaires, e-mails).
  dataCollection: { userInfo: false, cookies: false, httpBodies: [] },
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
