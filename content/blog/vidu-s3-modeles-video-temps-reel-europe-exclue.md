---
title: "Vidu S3 : la vidéo IA temps réel ouverte, sauf en Europe"
date: "2026-12-08"
time: "09:00"
category: "actualite"
excerpt: "Shengshu publie les poids de Vidu S3, avatars et retouche vidéo en temps réel. Mais sa licence exclut l'Union européenne. Ce que ça veut dire pour toi."
thumbnail: "/images/blog/vidu-s3-modeles-video-temps-reel-europe-exclue/hero.webp"
---

**Shengshu, l'entreprise chinoise derrière Vidu, a publié les poids de Vidu S3 sur Hugging Face : deux modèles vidéo qui tournent en temps réel, l'un pour les avatars, l'autre pour la retouche.** C'est rare pour des modèles de cette taille. Mais il y a un piège pour toi si tu travailles en France : la licence exclut l'Union européenne, le Royaume-Uni, les États-Unis et la Corée du Sud.

The Defiant a relevé ces limites le 7 décembre 2026. J'ai lu la licence moi-même sur Hugging Face le 8 décembre, parce que tout le monde ne dit pas la même chose.

Je m'appuie sur [la fiche officielle de Vidu S3 sur Hugging Face](https://huggingface.co/GensPI/Vidu-S3) et sur [le texte de sa licence](https://huggingface.co/GensPI/Vidu-S3/blob/main/LICENSE), lus le 8 décembre 2026, sur [l'article de The Defiant du 7 décembre](https://thedefiant.io/frontier/ai/vidu-releases-s3-video-models-with-limits-on-who-can-use-them) et sur [celui d'AI Weekly du 8 décembre](https://aiweekly.co/alerts/shengshu-opens-vidu-s3-family-of-real-time-1080p-video-models). Je n'ai pas fait tourner les modèles, et je ne peux pas le faire légalement depuis la France.

![Un petit studio à la maison la nuit : un PC ouvert avec deux grosses cartes graphiques éclairées, un écran qui montre un présentateur virtuel en train de parler, une webcam sur trépied et un anneau lumineux](/images/blog/vidu-s3-modeles-video-temps-reel-europe-exclue/hero.webp)

## Ce que Shengshu a publié

![Fiche Hugging Face de Vidu S3 : bannière Vidu S, liens vers le rapport technique, le code GitHub et les sites Avatar et Editing, puis la liste des fonctions clés, Avatar, Editing et 1080p en temps réel](/images/blog/vidu-s3-modeles-video-temps-reel-europe-exclue/hugging-face.webp)

*Source : Hugging Face, fiche GensPI/Vidu-S3, capturé le 8 décembre 2026.*

D'après la fiche officielle, Vidu S3 regroupe deux modèles :

- **Avatar** génère un personnage qui parle en continu, avec synchro labiale et mouvements du corps. On lui parle, on lui donne des indications, on ajoute des images de référence pendant la session.
- **Editing** transforme une vidéo ou le flux d'une caméra en direct : changer une tenue, un accessoire, un décor, à partir d'un texte ou d'images de référence, en suivant le mouvement d'origine.

Chaque modèle existe en version **Pro** et **Mini**. Les versions Pro sont des « mélanges d'experts » : 133 milliards de paramètres pour Avatar Pro, dont 24 milliards actifs à la fois, et 125 milliards pour Editing Pro, dont 16 milliards actifs. Les versions Mini font 19 et 12,8 milliards. Shengshu annonce une diffusion en **1080p en temps réel sur plusieurs cartes graphiques grand public**. Le rapport technique sur arXiv ne donne pas de nombre d'images par seconde, note AI Weekly.

## Ce que dit vraiment la licence

![Extrait de la licence Vidu S3 sur Hugging Face : la définition des territoires exclus, l'Union européenne, le Royaume-Uni, les États-Unis et la République de Corée, et du seuil de revenus annuels d'un million de dollars](/images/blog/vidu-s3-modeles-video-temps-reel-europe-exclue/licence.webp)

*Source : licence Vidu S3 sur Hugging Face, capturé le 8 décembre 2026.*

C'est là que ça se complique. La « Vidu S3 Community Model License Agreement », datée du 6 décembre 2026, définit des **territoires exclus** : l'Union européenne, le Royaume-Uni, les États-Unis et la République de Corée. Les droits d'usage, commerciaux ou non, ne valent que hors de ces territoires, sauf autorisation écrite de Shengshu.

Deux autres règles comptent :

- **Le plafond d'un million.** Au-delà d'un million de dollars de revenus annuels tirés de produits qui utilisent le modèle, il faut prévenir Shengshu et obtenir son accord avant de continuer.
- **La mention obligatoire.** Un produit commercial qui l'utilise doit afficher « Vidu S3 » dans son interface.

Attention aux résumés rapides. AI Weekly a écrit le 8 décembre que les poids sortaient sous licence CC BY 4.0, une licence très libre. Le texte publié sur Hugging Face dit autre chose. C'est lui qui fait foi.

![Schéma en trois cartes : ce qui est ouvert, les poids et le code d'Avatar et d'Editing en Pro et Mini ; ce qui est exclu, l'Union européenne, le Royaume-Uni, les États-Unis et la Corée sans autorisation écrite ; au-delà d'un million de dollars de revenus, l'accord de Shengshu est requis](/images/blog/vidu-s3-modeles-video-temps-reel-europe-exclue/schema.webp)

## Ce que ça change pour toi

Si tu fais des vidéos de formation avec un avatar, ou du direct avec un présentateur virtuel, Vidu S3 montre où va la technique : un personnage qui réagit pendant que tu lui parles, plus une vidéo calculée pendant des minutes. Pour l'instant, mon [guide pour créer un avatar parlant avec HeyGen](/blog/creer-avatar-parlant-videos-formation-heygen) reste la voie la plus simple et légale depuis la France.

Mon conseil, concrètement :

- **Ne télécharge pas les poids pour un projet client** depuis l'Europe. Même sur ta propre machine, la licence ne t'en donne pas le droit.
- **Lis toujours la licence, pas le titre.** « Poids ouverts » ne veut pas dire « libre partout ». C'est la même vérification que pour [les modèles d'image en poids ouverts comme FLUX.2](/blog/flux-2-open-weights-images-ia-local-2026).
- **Surveille l'offre en ligne.** La fiche renvoie aussi vers une API et des sites Avatar et Editing de Vidu. Leurs conditions sont à lire à part.

## Ce qu'on ne sait pas

- **Pourquoi l'Europe est exclue.** Shengshu ne l'explique pas dans les documents que j'ai lus.
- **Les performances réelles.** Ni le nombre d'images par seconde ni la carte graphique minimale ne sont donnés précisément.
- **Comment obtenir une autorisation écrite.** La licence la prévoit, sans dire à quelles conditions.

## FAQ

### Qu'est-ce que Vidu S3 ?

Deux modèles vidéo de Shengshu, Avatar et Editing, qui génèrent ou retouchent de la vidéo en 1080p en temps réel. Leurs poids sont sur Hugging Face.

### Peut-on l'utiliser en France ?

Non, pas selon la licence publiée : l'Union européenne fait partie des territoires exclus, sauf autorisation écrite de Shengshu.

### La licence est-elle CC BY 4.0 ?

Non. Certains médias l'ont écrit, mais la licence publiée sur Hugging Face est une licence propre à Shengshu, avec exclusions territoriales.

### Faut-il une carte graphique spéciale ?

Shengshu parle de plusieurs cartes graphiques grand public pour le temps réel en 1080p, sans préciser lesquelles.

### Que fait le modèle Avatar ?

Il génère un personnage qui parle et bouge en continu, avec synchro labiale, et qui réagit à ce que tu lui dis pendant la session.

### Et le modèle Editing ?

Il retouche une vidéo ou un flux de caméra en direct : tenue, accessoires, décor, à partir d'un texte ou d'images de référence.

## Sources

- Hugging Face, fiche « GensPI/Vidu-S3 », consultée le 8 décembre 2026.
- Shengshu, « Vidu S3 Community Model License Agreement », 6 décembre 2026, consultée le 8 décembre 2026.
- The Defiant, « Vidu Releases S3 Video Models With Limits on Who Can Use Them », 7 décembre 2026.
- AI Weekly, « Shengshu Opens Vidu S3 Family of Real-Time 1080p Video Models », 8 décembre 2026.
