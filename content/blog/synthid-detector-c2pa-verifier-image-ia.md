---
title: "SynthID Detector lit maintenant les crédits C2PA"
date: "2026-12-13"
time: "09:00"
category: "actualite"
excerpt: "Le détecteur IA de Google lit désormais les crédits C2PA en plus du filigrane SynthID, pour images, vidéo et audio. Ce qu'il voit et ce qu'il rate."
thumbnail: "/images/blog/synthid-detector-c2pa-verifier-image-ia/hero.webp"
---

**Google a mis à jour le 10 décembre 2026 son outil SynthID Detector : en plus de son propre filigrane invisible, il lit maintenant les crédits C2PA des images, des vidéos et des fichiers audio que tu lui envoies.** Concrètement, un seul outil te dit à la fois si un fichier porte la marque d'une IA partenaire de Google et ce que son historique de fabrication raconte : quel logiciel, quelles retouches.

Pour ceux qui font des images et des films avec l'IA, c'est un pas de plus vers un monde où tout fichier circule avec son « carnet de bord ». Et ça pose une question simple : est-ce que tes images à toi en ont un ?

Je m'appuie sur [l'annonce de Google du 10 décembre 2026](https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/) et sur [l'article de The Verge du 11 décembre](https://www.theverge.com/ai-artificial-intelligence/1055315/google-synthid-c2pa-ai-images-video) qui détaille la mise à jour, lus le 13 décembre.

![Un photographe examine à la loupe un tirage dans un bureau sombre, devant un écran qui affiche des icônes de cadenas et de vérification](/images/blog/synthid-detector-c2pa-verifier-image-ia/hero.webp)

## Ce que Google a annoncé

![Annonce de Google du 10 décembre 2026, « New updates to SynthID Detector » : l'outil vérifie les crédits C2PA en plus des filigranes SynthID de Google et de ses partenaires, OpenAI, NVIDIA, Kakao, Apple et HeyGen](/images/blog/synthid-detector-c2pa-verifier-image-ia/google.webp)

*Source : blog.google, 10 décembre 2026, capturé le 13 décembre 2026.*

L'annonce tient en trois points :

- **SynthID Detector lit le C2PA.** L'outil vérifie les crédits C2PA (Content Credentials) des images, vidéos et fichiers audio envoyés, en plus des filigranes SynthID.
- **Un partenaire de plus.** Le filigrane SynthID était déjà utilisé par Google et par OpenAI, NVIDIA, Kakao et Apple. HeyGen, la plateforme de vidéos et d'avatars IA, rejoint la liste.
- **Une API pour les entreprises.** Google Cloud rend disponible pour tous son API Verify AI pour les images. Selon The Verge, elle analyse les pixels à la recherche de traces de génération et vérifie les métadonnées C2PA, y compris « les signatures numériques, l'entité qui a signé, le nom du modèle et l'historique des retouches ».

## SynthID et C2PA, deux choses différentes

![Article de The Verge : « Google's SynthID Detector is checking for C2PA metadata now », l'outil peut afficher des informations comme les applications utilisées et l'historique des modifications](/images/blog/synthid-detector-c2pa-verifier-image-ia/verge.webp)

*Source : The Verge, 11 décembre 2026, capturé le 13 décembre 2026.*

On confond souvent les deux, alors je pose les choses :

- **SynthID** est un filigrane invisible, glissé dans les pixels ou dans le son au moment de la création. Il ne se voit pas à l'œil. Mais comme le rappelle The Verge, il n'est utilisé que par quelques entreprises.
- **Le C2PA** est un standard de métadonnées : un historique écrit dans le fichier, qui peut dire qui l'a produit, avec quels outils, à partir de quelles images, et quelles retouches ont été faites. Il est bien plus répandu : Photoshop le prend en charge, tout comme des appareils photo de Canon, Nikon et Sony.

Réunir les deux dans un seul outil, c'est logique. L'un repère la génération, l'autre raconte la fabrication.

![Schéma en trois cartes : le filigrane SynthID, invisible, posé par Google et ses partenaires ; les crédits C2PA, l'historique écrit dans le fichier ; et la limite, l'outil ne prouve pas qu'une image est vraie](/images/blog/synthid-detector-c2pa-verifier-image-ia/schema.webp)

## Ce qu'il ne fait pas

Ne prends pas cet outil pour un détecteur de vérité. Il trouve ce qui a été marqué : un filigrane SynthID ou des crédits C2PA. Une image faite avec un modèle qui ne marque rien, ou dont les métadonnées ont sauté (une capture d'écran, une réexportation, certains réseaux sociaux), ne lui dira rien. L'absence de signal ne prouve pas qu'une image est authentique.

C'est d'ailleurs le débat que j'avais raconté avec [le directeur technique d'Adobe, qui veut étiqueter l'original plutôt que l'IA](/blog/c2pa-etiqueter-originalite-pas-ia-adobe). Et l'histoire du [New York Times qui a demandé à ses photographes d'éviter Photoshop 2027](/blog/new-york-times-photoshop-2027-ia-photographes) montre l'autre risque : une photo réelle, retouchée avec un outil IA, peut se retrouver marquée comme « IA » aux yeux du public.

## Ce que ça change pour toi

> 💡 **L'avis de Frank :** si tu fais des films ou des pubs avec l'IA, pars du principe que tes fichiers seront vérifiés un jour, par un client, une plateforme ou un diffuseur. Le plus simple, c'est d'être transparent dès le départ. Transparence de mon côté : je développe ScreenWeaver, un outil de préproduction (scénario, storyboard) pour les films faits avec l'IA. Tu as le droit de le savoir.

Trois réflexes à prendre dès maintenant :

1. **Garde tes fichiers sources.** Les exports originaux, avec leurs métadonnées, valent preuve de ta méthode. Une capture d'écran de ton rendu ne prouve rien.
2. **Dis comment c'est fait.** Si une plateforme ou un client te demande « c'est de l'IA ? », une réponse claire vaut mieux qu'un détecteur qui la donnera à ta place.
3. **Teste tes propres rendus.** Passe une de tes images dans SynthID Detector pour voir ce qu'il en dit. Tu sauras ce que ton public verra.

Et si tu t'intéresses à l'encadrement des contenus générés, j'ai écrit sur [la loi DEFIANCE et les deepfakes](/blog/loi-defiance-deepfakes-sexuels-createurs).

## Ce qu'on ne sait pas

- **L'accès.** L'annonce ne dit pas qui peut utiliser SynthID Detector sans restriction, ni dans quels pays.
- **Les limites de taille.** Rien n'est précisé sur la durée des vidéos ou la taille des fichiers acceptés.
- **Le prix de l'API Verify AI.** Google la dit disponible pour tous pour les images, sans tarif dans l'annonce que j'ai lue.
- **La fiabilité.** Aucun taux de détection ni de faux positifs n'est publié.

## FAQ

### Qu'est-ce que SynthID Detector ?

Un outil de Google qui vérifie si une image, une vidéo ou un fichier audio porte le filigrane invisible SynthID et, depuis le 10 décembre 2026, ses crédits C2PA.

### Quelle différence entre SynthID et C2PA ?

SynthID est un filigrane invisible glissé dans le contenu à sa création. Le C2PA est un standard de métadonnées qui décrit l'historique du fichier : auteur, outils, retouches.

### Quelles entreprises utilisent SynthID ?

Google et ses partenaires OpenAI, NVIDIA, Kakao et Apple, rejoints par HeyGen avec cette mise à jour.

### SynthID Detector peut-il prouver qu'une image est réelle ?

Non. Il trouve les marques et les métadonnées présentes. Sans filigrane ni crédits C2PA, il ne peut rien conclure.

### Une capture d'écran efface-t-elle les crédits C2PA ?

Elle peut les faire disparaître, car une capture crée un nouveau fichier sans l'historique de l'original. C'est pour ça qu'il faut garder ses fichiers sources.

### Qu'est-ce que Verify AI ?

Une API de Google Cloud, disponible pour tous pour les images depuis le 10 décembre 2026, qui combine l'analyse des pixels et la vérification des métadonnées C2PA.

## Sources

- Google, « New updates to SynthID Detector », blog.google, 10 décembre 2026.
- The Verge, « Google's SynthID Detector is checking for C2PA metadata now », 11 décembre 2026.
