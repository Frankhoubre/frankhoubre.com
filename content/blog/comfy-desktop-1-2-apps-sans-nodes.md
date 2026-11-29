---
title: "Comfy Desktop 1.2 : ComfyUI sans nodes, avec six apps"
date: "2026-11-29"
time: "10:00"
category: "actualite"
excerpt: "Comfy Desktop 1.2 ajoute six apps qui donnent un résultat sans ouvrir de graphe, et installe ComfyUI en un clic. Ce que ça change si les nodes te font peur."
thumbnail: "/images/blog/comfy-desktop-1-2-apps-sans-nodes/hero.webp"
---

**ComfyUI** a toujours eu la même réputation : très puissant, mais intimidant. Avec la version **1.2 de Comfy Desktop**, sortie le 23 novembre, l'équipe de Comfy ajoute des **apps qui ne demandent pas d'ouvrir un seul node** : tu déposes une image, tu cliques sur Run, tu récupères le résultat.

Pour ceux qui ont abandonné ComfyUI devant un écran rempli de câbles, c'est peut-être le bon moment pour y revenir.

Ce qui suit vient de [l'article officiel du blog de Comfy](https://blog.comfy.org/p/comfy-desktop-becomes-your-front) publié le 23 novembre 2026, et de [la page de téléchargement de Comfy Desktop](https://www.comfy.org/download). Je les ai lus le 29 novembre. Je n'ai pas encore installé la 1.2 : je te raconte ce qui est annoncé, pas un test.

![Un bureau en bois le soir : un ordinateur portable affiche une interface sombre avec quelques grandes tuiles d'applications, à côté d'un boîtier de carte graphique externe, d'un câble enroulé, d'un carnet et d'une tasse sous une lampe](/images/blog/comfy-desktop-1-2-apps-sans-nodes/hero.webp)

## Ce que Comfy a annoncé

![Article du blog de Comfy du 23 novembre 2026 : Comfy Desktop devient la porte d'entrée de tout ComfyUI ; avec la version 1.2, il adopte un nouveau look sombre et passe de lanceur à plateforme ; capture de la barre latérale avec Home, Apps, Assets et les installations Comfy Cloud et ComfyUI](/images/blog/comfy-desktop-1-2-apps-sans-nodes/comfy-blog.webp)

*Source : blog officiel de Comfy, capturé le 29 novembre 2026.*

Comfy Desktop était jusqu'ici surtout un **installateur** : la façon la plus simple de faire tourner ComfyUI sur ta machine. La 1.2 en fait une **plateforme**, avec un nouveau look sombre, une page pour chacune de tes installations, et surtout un onglet **Apps**.

Chaque app fait une seule chose, avec une interface simple. Le moteur et le graphe restent les mêmes dessous : ComfyUI fait le travail, tu ne le vois juste plus.

![Extrait du blog de Comfy : six apps sont disponibles aujourd'hui, Remove Background pour détourer, SDR to HDR pour passer une image en haute dynamique, Product Ads pour transformer une photo produit en visuel publicitaire, Extend the Picture pour agrandir le cadre, Character Swap et Product Swap pour remplacer un personnage ou un produit dans une scène](/images/blog/comfy-desktop-1-2-apps-sans-nodes/apps.webp)

*Source : blog officiel de Comfy, capturé le 29 novembre 2026.*

## Les six apps, et ce qu'elles coûtent

- **Remove Background** : détourer une image proprement.
- **SDR to HDR** : passer une image standard en haute dynamique.
- **Product Ads** : transformer une photo produit en visuel publicitaire.
- **Extend the Picture** : prolonger l'image au-delà de son cadre.
- **Character Swap** et **Product Swap** : remplacer un personnage ou un produit dans une scène.

Les apps tournent **sur ta carte graphique ou sur Comfy Cloud**. Selon Comfy, celles qui reposent sur des **modèles ouverts sont gratuites en local**, et celles qui utilisent des modèles partenaires consomment des crédits. Pour l'instant, ce sont des apps faites par l'équipe de Comfy. La possibilité de publier les tiennes est annoncée, sans date.

![Schéma en trois cartes : les apps, six outils sans graphe ; où ça tourne, sur ta carte gratuitement avec les modèles ouverts ou dans le cloud avec des crédits pour les modèles partenaires ; l'installation, en un clic, avec des dossiers de modèles partagés et une sauvegarde avant chaque mise à jour](/images/blog/comfy-desktop-1-2-apps-sans-nodes/schema.webp)

## L'installation devient enfin simple

C'est l'autre moitié de l'annonce, et pour moi la plus utile. Comfy Desktop installe ComfyUI **en un clic**, sans terminal ni environnement Python à configurer. Tes modèles, tes entrées et tes sorties peuvent être **partagés entre plusieurs installations**, sans toucher au fichier de chemins à la main.

Et surtout, Comfy Desktop fait **une sauvegarde de ton installation avant chaque mise à jour**. Si une mise à jour casse tout, tu reviens en arrière en quelques instants. Quiconque a déjà perdu une soirée à cause d'un node personnalisé cassé comprendra.

![Page de téléchargement de Comfy Desktop : faites tourner ComfyUI sur votre matériel, gratuit pour toujours, avec un bouton de téléchargement et un aperçu de l'écran de création d'une installation](/images/blog/comfy-desktop-1-2-apps-sans-nodes/comfy-desktop.webp)

*Source : comfy.org, capturé le 29 novembre 2026.*

## Ce que j'en pense

C'est la bonne direction. ComfyUI perd beaucoup de créateurs au moment de l'installation et devant le premier graphe. Une app « dépose, lance, récupère », c'est une porte d'entrée. Et rien n'est enlevé aux habitués : Comfy précise qu'on peut ouvrir le workflow de chaque app dans l'éditeur de graphe.

Mais six apps, c'est encore peu, et elles visent surtout l'image produit et la retouche. Pour la vidéo et la narration, il faudra toujours passer par le graphe. Dans les commentaires du billet, plusieurs utilisateurs disent aussi préférer la version portable, qui reste disponible.

## Ce que ça change pour toi

- **Si ComfyUI t'a fait fuir, réessaie avec Desktop 1.2.** L'installation en un clic enlève la partie la plus pénible.
- **Commence par une app, puis ouvre son workflow.** C'est une très bonne façon d'apprendre comment un graphe est construit.
- **Vérifie quelles apps sont gratuites en local.** Celles qui passent par un modèle partenaire consomment des crédits.
- **Fais une sauvegarde avant d'ajouter des nodes personnalisés**, même si Desktop le fait avant chaque mise à jour.
- **Pour la vidéo, garde le graphe.** Mon guide [ComfyUI pour les créateurs débutants](/blog/comfyui-guide-video-createurs-debutants) et celui pour [comprendre les nœuds d'un pipeline cinéma](/blog/comfyui-noeuds-debutant-pipeline-cinema) restent ton point de départ.

## Ce qu'on ne sait pas

- **Quels modèles** font tourner chaque app, et lesquelles sont gratuites en local.
- **Quand** les utilisateurs pourront publier leurs propres apps.
- **La mémoire graphique** nécessaire pour chaque app sur ta machine.

## FAQ

### Qu'est-ce que Comfy Desktop 1.2 ?

La nouvelle version de l'application de bureau de ComfyUI, sortie le 23 novembre 2026. Elle ajoute un nouveau look, une page par installation et un onglet d'apps qui donnent un résultat sans ouvrir de graphe.

### Quelles sont les six apps ?

Remove Background, SDR to HDR, Product Ads, Extend the Picture, Character Swap et Product Swap, selon le blog de Comfy.

### Les apps sont-elles gratuites ?

Celles qui reposent sur des modèles ouverts sont gratuites quand tu les fais tourner sur ta carte graphique. Celles qui utilisent des modèles partenaires consomment des crédits.

### Faut-il savoir utiliser les nodes ?

Non pour les apps. Oui dès que tu veux construire ton propre workflow, notamment pour la vidéo.

### Peut-on publier ses propres apps ?

Pas encore. Comfy dit y travailler, sans donner de date.

### Sur quels systèmes l'installer ?

Windows, macOS et Linux, depuis la page de téléchargement de comfy.org.

## Sources

- Blog officiel de Comfy, « Comfy Desktop becomes your front door to everything ComfyUI », 23 novembre 2026.
- Comfy, page de téléchargement de Comfy Desktop, consultée le 29 novembre 2026.
