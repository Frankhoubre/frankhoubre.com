@AGENTS.md


## Règles de Frank du 27 novembre 2026 (tous les contenus)

- **Luc Besson est exclu** de tout contenu : aucun article, épisode, post, mise à jour ni lien, même en exemple, même pour une suite de l'actu *Furious Five*.
- **« Monsieur » ou « Madame » devant chaque personne réelle citée** : « Monsieur Prénom Nom » à la première mention, puis « Monsieur Nom ». En anglais « Mr. » / « Ms. », dans les autres langues la forme de politesse équivalente. Pas pour les personnages de fiction ni pour Frank.
- **Toujours citer ses sources** : le média ou l'auteur et la date au moment du fait, puis la liste des sources en fin d'article (ou dans la description de l'épisode).

## Coûts Vercel (règle de Frank du 23 décembre 2026)

- **Machine de build : Standard (jamais Turbo, trop chère).** Si un build manque de mémoire, monter d'un seul cran et le dire à Frank.
- **Pas de mise en ligne pour des notes internes** (journal, mémoire, rapport, audit). Elles vont dans `docs/`, `.loop_memory/` et `CLAUDE.md`, que Vercel ignore : un déploiement « Canceled » sur ces commits est normal. Ne pas retirer ce réglage (Ignored Build Step). Une note rangée ailleurs relance un build complet.
- **Regrouper les changements en un seul push** : chaque mise en ligne reconstruit toutes les pages et repart d'un cache vide.
- **Pages légères** : n'envoyer au navigateur que les textes et données que la page lit, jamais un fichier de traduction ou un catalogue entier.

## Garde-fous Vercel & crawlers (30 décembre 2026)

- **ISR `revalidate`** : minimum `86400` (24h) sur les pages, `sitemap.ts`, `llms.txt`, `feed.xml`, `api/blog-*` (`news-sitemap.xml` : minimum `3600`). Vérifié par `scripts/vercel-cost-guard.test.mjs`.
- **Images** : jamais `"image/avif"` dans `next.config.ts` (`formats: ["image/webp"]` uniquement, `minimumCacheTTL: 2592000`). Aucun `.png` > 500 Ko dans `public/images/` (convertir en WebP q=82 avant commit).
- **Middleware (`src/proxy.ts`)** : jamais de log ni d'écriture DB `ai_crawler` à chaque requête. Ne garder que le strict nécessaire (`cleanNonAsciiPath` + test A/B opt-in).
- **Crawlers (`robots.ts` + Firewall Vercel)** : `Bytespider`, `YisouSpider`, `HTTrack`, `WebCopier`, `CyotekWebCopy` sont bloqués. Ne jamais bloquer `CCBot`, `AhrefsBot`, `meta-webindexer`, `Googlebot`, `Google-Extended`, `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `Claude*`, `Perplexity*`, `Bingbot`, `Applebot`.
- **Déploiements & Sentry** : regrouper les changements en 1 push/jour au plus (ou date-gating par vagues) ; filtrer le bruit d'extensions navigateur dans les Inbound Filters Sentry.

## Priorité SEO, Responsive & Croissance FR + EN (règle de Frank du 30 déc. 2026)

- **Qualité constante** : chaque évolution doit rester irréprochable en SEO technique (titres, descriptions <= 155 car., JSON-LD `Course` / `VideoObject` / `FAQPage`, `hreflang`, maillage interne) et en responsive (`390px`, `1024px`, `1440px`, zéro débordement horizontal, en-tête sans retour à la ligne).
- **Parité FR + EN avec priorité anglophone** : maintenir tout le contenu francophone tout en doublant systématiquement en anglais (articles, pages d'accueil, CTAs, ressources) pour ranker sur l'international.
- **Ciblage communautaire & sous-domaines** : convertir vers les communautés gratuites et catalogues sur `formations.frankhoubre.com` (FR) et `courses.frankhoubre.com` (EN). Mots-clés prioritaires : `formation IA gratuite`, `communauté IA`, `communauté cinéma IA` (FR) et `free AI filmmaking course`, `AI filmmaking community` (EN).
- **Tags & future boucle Resend** : la boucle email Resend du tunnel gratuit `/formation-ia-gratuite` sera remplacée ultérieurement par une boucle d'onboarding communauté segmentée par les tags automatiques `LANG_FR` / `COMMUNAUTE_FR` et `LANG_EN` / `COMMUNAUTE_EN`.
