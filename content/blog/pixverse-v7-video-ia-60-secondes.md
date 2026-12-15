---
title: "PixVerse V7 : 60 secondes de vidéo IA d'un seul tenant"
date: "2026-12-15"
time: "09:00"
category: "actualite"
excerpt: "PixVerse lance V7 : jusqu'à 60 s de vidéo continue avec son, 40 plans, repères à 0,1 s. Ce que ça change pour un film IA, et ce qu'il faut encore vérifier."
thumbnail: "/images/blog/pixverse-v7-video-ia-60-secondes/hero.webp"
---

**PixVerse a lancé V7 le 15 décembre 2026, depuis Singapour. La promesse qui m'intéresse : jusqu'à 60 secondes de vidéo continue avec le son, en une seule génération, avec jusqu'à 40 plans dedans. Et des repères de temps au dixième de seconde dans le prompt. Pour celles et ceux qui montent des films IA plan par plan, c'est une autre façon de travailler qui se dessine.**

Le modèle arrive aussi avec un classement : premier en text-to-video et premier ex aequo en image-to-video sur Artificial Analysis au 15 décembre, selon PixVerse. Je n'ai pas pu vérifier ce classement moi-même (la page d'Artificial Analysis bloquait mon navigateur ce matin), et je n'ai pas encore testé V7. Tout ce qui suit vient de l'annonce officielle et de la page du modèle sur pixverse.ai.

![Un monteur vidéo à son bureau la nuit, casque sur les oreilles, devant un grand écran qui affiche une longue séquence et une timeline chargée](/images/blog/pixverse-v7-video-ia-60-secondes/hero.webp)

## Ce que PixVerse annonce

![Annonce officielle de PixVerse du 15 décembre 2026 : « PixVerse Unveils V7: Frontier AI Video Model With Greater Speed, Precision, and Lower Cost »](/images/blog/pixverse-v7-video-ia-60-secondes/annonce.webp)
*Source : pixverse.ai, communiqué du 15 décembre 2026 (aussi diffusé par Business Wire), capturé le 15 décembre 2026.*

Les points clés, tels que PixVerse les présente :

- **60 secondes continues avec son natif**, en mode bêta. Une génération peut contenir jusqu'à **40 plans**, en sortie directe jusqu'en **2K**. Personnages, décors, lumière et logique de caméra sont censés tenir sur toute la durée.
- **Des repères temporels à 0,1 seconde.** On écrit dans le prompt quelque chose comme `[0.5s]`, et on place coupes, actions, dialogues, musique et effets sur une seule timeline.
- **Jusqu'à 50 images, 5 vidéos et 5 sons en référence** dans un même brief, chacun guidant une partie du résultat. On peut garder ce qui marche dans une vidéo et ne changer qu'un élément.
- **Plus rapide et moins cher.** Environ un cinquième du temps de calcul de « la plupart des modèles phares » en conditions de test internes, et environ 75 % moins cher que « certains modèles phares comparables ». En 480p, une vidéo de 15 secondes sort en 70 secondes environ, une de 30 secondes en 100 secondes.
- **Des textes de packaging lisibles** et une sortie « propre », sans sous-titres, musique ni voix off, pour la pub et l'e-commerce.

Côté technique, tout passe par un seul modèle, OmniCore, au lieu d'enchaîner plusieurs modèles spécialisés. La personne qui a cofondé PixVerse et le dirige résume l'idée dans le communiqué : « Real creative efficiency doesn't come from trying again and again until something works. »

## La page du modèle est plus prudente

![Page PixVerse V7 sur pixverse.ai : « 60-Second AI Video, Precise Timing, and Native Audio », avec un extrait vidéo « Back in Command »](/images/blog/pixverse-v7-video-ia-60-secondes/v7-60-secondes.webp)
*Source : pixverse.ai, page PixVerse V7, capturée le 15 décembre 2026.*

Sur la page du modèle, PixVerse écrit noir sur blanc que les 60 secondes sont « In Preview », que « la génération longue est encore en cours de réglage », et qu'il faut « confirmer les limites finales avant de promettre un livrable ». C'est honnête, et c'est la phrase à retenir si tu travailles pour un client.

![Schéma : PixVerse V7 en chiffres. Durée : 60 s d'un seul tenant, 40 plans, 2K. Contrôle : repères à 0,1 s, 50 images, 5 vidéos et 5 audios. Coût et vitesse : -75 %, cinq fois plus rapide selon PixVerse](/images/blog/pixverse-v7-video-ia-60-secondes/schema.webp)

## Ce que ça change pour toi

Jusqu'ici, un film IA se fabrique plan par plan : tu génères des clips de 5 à 15 secondes, tu les montes, et tu passes ton temps à réparer [les raccords qui ne collent pas](/blog/film-ia-erreurs-raccord-incoherences-visuelles-eviter). Une séquence de 60 secondes avec 40 plans dedans, si elle tient vraiment, déplace le travail : moins de montage, plus d'écriture en amont.

Et c'est là que les repères à 0,1 s comptent. Un prompt horodaté, c'est presque un découpage technique. Si tu as déjà travaillé [ton plan-séquence comme un brief de réalisateur](/blog/google-veo-3-brief-realisateur-plan-sequence), tu as la bonne méthode : qui fait quoi, à quelle seconde, avec quel cadrage.

> 💡 **L'avis de Frank :** une minute d'un seul tenant, c'est séduisant, mais une mauvaise minute te coûte plus cher qu'un mauvais plan de 5 secondes. Avant de lancer V7 sur 60 secondes, écris ta séquence seconde par seconde, teste-la en 15 secondes en 480p, et seulement ensuite pousse la durée. Transparence de mon côté : je développe ScreenWeaver, un outil de préproduction (scénario, storyboard) pour les films faits avec l'IA. Tu as le droit de le savoir.

PixVerse n'en est pas à son coup d'essai : on avait parlé de [son tour de Série C qui a porté le total levé à 439 millions de dollars en juillet](/blog/pixverse-439-millions-levee-fonds-video-ia-juillet-2026). V7 est la première sortie majeure depuis.

## Ce qu'on ne sait pas

- **Le prix exact.** PixVerse parle de 75 % de moins que « certains modèles phares comparables », sans dire lesquels ni donner de tarif en crédits pour V7 dans l'annonce.
- **La tenue réelle sur 60 secondes.** C'est une bêta, et la page du modèle le dit elle-même. Il faudra des tests indépendants sur la cohérence des personnages et des visages sur une minute.
- **Les comparaisons de vitesse.** Elles viennent de tests internes, sans le nom des modèles comparés.
- **Le classement Artificial Analysis dans la durée.** Il est donné « au 15 décembre » et ces classements bougent vite.

## FAQ

### Qu'est-ce que PixVerse V7 ?

Le nouveau modèle vidéo de PixVerse, lancé le 15 décembre 2026. Il génère jusqu'à 60 secondes de vidéo continue avec son (en bêta), jusqu'à 40 plans par génération et une sortie jusqu'en 2K.

### Combien de temps dure une vidéo PixVerse V7 ?

Jusqu'à 60 secondes en une génération, en mode bêta. PixVerse précise que la génération longue est encore en réglage.

### Comment fonctionnent les repères de temps ?

On place des marqueurs comme [0.5s] dans le prompt pour caler coupes, actions, dialogues, musique et effets au dixième de seconde.

### Combien de références peut-on donner ?

Jusqu'à 50 images, 5 clips vidéo et 5 clips audio dans un même brief, selon PixVerse.

### PixVerse V7 est-il vraiment moins cher ?

PixVerse annonce environ 75 % de moins que certains modèles phares comparables, sans les nommer. Compare sur ton propre projet avant de conclure.

### Faut-il passer à V7 pour un film IA ?

Teste-le sur une séquence courte d'abord. Les 60 secondes sont en bêta, donc ne les promets pas à un client sans les avoir vérifiées.

## Sources

- PixVerse, « PixVerse Unveils V7: Frontier AI Video Model With Greater Speed, Precision, and Lower Cost », [pixverse.ai/en/blog/pixverse-unveils-v7](https://pixverse.ai/en/blog/pixverse-unveils-v7), 15 décembre 2026, lu le 15 décembre 2026.
- Business Wire via Yahoo Finance, même communiqué, [finance.yahoo.com](https://finance.yahoo.com/technology/ai/articles/pixverse-unveils-v7-frontier-ai-033100967.html), 14 décembre 2026 (heure de la côte Pacifique), lu le 15 décembre 2026.
- PixVerse, page du modèle [PixVerse V7](https://pixverse.ai/en/model/pixverse-v7), lue le 15 décembre 2026.
