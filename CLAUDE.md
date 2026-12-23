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
