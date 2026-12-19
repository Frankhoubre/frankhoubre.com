---
title: "Créer une bible visuelle pour une série ou un film IA"
date: "2026-12-19"
dateModified: "2026-12-19"
category: "tutoriels"
excerpt: "Méthode concrète pour bâtir une bible visuelle IA : palette plafonnée, lois de lumière, planches personnages et test de rejet avant le premier plan."
thumbnail: "/images/blog/creer-bible-visuelle-serie-anime-ia/hero.webp"
---

Une série ou un court-métrage généré avec l'IA ne se casse presque jamais sur un mauvais prompt. Il se casse quand le plan 14 est sublime, le plan 15 aussi, mais que les deux semblent venir de deux studios qui ne se parlent pas.

Après avoir bouclé deux épisodes de [*Lost Garden*](https://www.lostgarden.world/fr/making-of-lost-garden-episode-1) (environ 38 minutes au total, en solo), ma conviction est simple : une bible visuelle n'est pas un moodboard d'inspiration. C'est un filtre de rejet. Sa valeur se mesure au nombre de belles images que tu acceptes de jeter parce qu'elles trahissent ton monde.

![Bureau de réalisateur en bois à la tombée du jour, avec croquis de personnages imprimés, nuanciers bleu ardoise et pierre humide sous une lampe chaude](/images/blog/creer-bible-visuelle-serie-anime-ia/hero.webp)

## Pourquoi un moodboard ne suffit pas en production IA

Un moodboard réunit ce que tu aimes. Il ouvre des portes. En production générative, tu n'as pas besoin d'ouvrir des portes : un modèle d'images t'en ouvre cent par minute. Tu as besoin de fermer presque toutes celles qui te tentent.

Sans règle écrite avant la génération, deux dérives arrivent vite :

- **La dérive chromatique** : chaque décor ajoute un néon magenta, un coucher de soleil doré ou une brume verte qui n'existait pas dans la scène précédente.
- **La dérive matérielle** : un plan tire vers le celluloïd plat, le suivant glisse vers la 3D brillante, le troisième imite une peinture à l'huile.

Sur une bande-annonce de 20 secondes, le montage rapide peut masquer ce mélange. Sur un récit de 3 à 20 minutes, le spectateur décroche en une minute sans savoir pourquoi. Il sent que le lieu n'obéit à aucune physique.

## Les cinq blocs d'une bible visuelle exploitable

Tu n'as pas besoin d'un PDF de 80 pages. Un document de 4 à 6 pages bien tranchées suffit pour tenir un court-métrage entier, et il se consulte réellement pendant la génération.

### 1. Le plafond de palette et les couleurs interdites

Fixe trois couleurs dominantes et une couleur d'accent rare. Écris aussi explicitement ce qui est banni.

Pour un univers souterrain humide comme *Lost Garden*, cela donne : bleu profond, gris pierre mouillée et cyan de brume. L'accent chaud n'intervient qu'à travers la lanterne. Les jaunes solaires, les oranges saturés et les roses fluo sont interdits. Avoir une liste d'interdits accélère énormément le tri : tu ne te demandes plus « est-ce que cette image est belle ? », mais « respecte-t-elle la règle ? ».

### 2. Les lois de lumière

Décris d'où vient la lumière dans ton monde, quelle est sa dureté et comment les ombres se comportent. Ce travail prolonge directement la méthode décrite dans [comment décrire la lumière comme un directeur photo](/blog/comment-decrire-lumiere-directeur-photo-prompt).

Pose trois questions simples :

- Y a-t-il une source dominante constante (fenêtre nord, néon cassé, feu de camp, brume diffuse) ?
- Les noirs sont-ils profonds et écrasés ou relevés et laiteux ?
- Quel ratio entre face éclairée et face dans l'ombre veux-tu garder dans les gros plans ?

### 3. Les planches personnages (avant toute scène)

C'est la partie que presque tout le monde saute au début, et celle qui coûte le plus cher ensuite. Pour chaque personnage récurrent, verrouille une planche multi-angles neutre (face, trois-quarts, profil, dos), plus une silhouette en pied sur fond uni et deux gros plans d'expression.

Sur *Lost Garden*, les chevaliers disposaient de planches complètes dès le départ. Rose n'en avait pas au tout début : seulement deux images fixes réussies. Dès que la caméra changeait d'angle ou de contre-jour, les modèles prenaient des libertés sur son visage et ses proportions. Si tu dois refaire une chose avant ton premier épisode, fais les planches de tes rôles secondaires aussi. Pour aller plus loin sur ce point technique, lis [comment garder le même personnage en vidéo IA](/blog/garder-meme-personnage-video-ia) et [générer des personnages cohérents sur plusieurs images](/blog/personnages-coherents-plusieurs-images-ia).

### 4. Les matières et le niveau de détail

Un modèle tend toujours vers la surcharge. Si tu ne fixes pas le grain de surface, il ajoute des gravures, des coutures et des reflets inutiles qui vont ensuite trembler dès que le plan s'anime.

Note trois textures autorisées (pierre humide, drap de laine brut, métal mat) et trois textures refusées (chrome miroir, peau cireuse, motifs micro-gravés). Cette contrainte protège autant le style artistique que la stabilité vidéo.

### 5. Les bornes de cadrage et d'optique

Décide à l'avance quelles focales existent dans ta série. Par exemple : 24 mm pour les décors oppressants, 35 mm pour l'action à hauteur d'homme, 85 mm pour les silences sur un visage. Interdis le fisheye, les travellings circulaires gratuits et les drones impossibles si ton récit demande de la retenue.

## Tableau : moodboard classique vs bible de production IA

| Critère | Moodboard classique | Bible de production IA |
|---|---|---|
| Rôle | Donner une ambiance | Accepter ou refuser un plan en 5 secondes |
| Palette | Planche de nuances variées | 3 dominantes + 1 accent + couleurs interdites |
| Personnages | Photos de référence inspirantes | Planches face, 3/4, profil, dos, silhouette |
| Lumière | Exemples esthétiques disparates | Source, dureté, niveau des noirs fixés |
| Matières | Implicites | Textures autorisées et textures bannies |
| Résultat au montage | Plans jolis mais disparates | Séquence tenue et racontable |

## Le test de rejet en 5 secondes

Avant de lancer la moindre animation depuis une image clé (sur [Imaginode](https://imaginode.ai) ou ailleurs), passe l'image fixe à travers quatre vérifications rapides :

1. **Test vignette** : réduis l'image en petit format sur téléphone. Est-ce que la silhouette principale se lit immédiatement ?
2. **Test palette** : une couleur bannie a-t-elle glissé dans un coin ou un reflet ?
3. **Test voisin** : place l'image juste à côté du plan précédent et du plan suivant dans ton timeline. On dirait la même scène ou deux films distincts ?
4. **Test scénario** : ce plan fait-il avancer l'intention écrite dans [ScreenWeaver](https://screenweaver.ai) (ou ton document de script) ?

Si l'image échoue à deux critères, ne tente pas de la « sauver » avec un prompt magique. Corrige la source ou régénère tout de suite.

## Relier la bible à l'étalonnage et au son

Une bible visuelle ne s'arrête pas à la génération. Quand tu mélanges plusieurs moteurs vidéo sur un même film, de légers écarts de contraste ou de grain apparaissent forcément. Garde un bloc final de deux lignes pour ta post-production : température cible, niveau du plancher des noirs, grain choisi et signature sonore du lieu.

Ces deux lignes te feront gagner des heures quand tu passeras à [l'étalonnage de tes plans IA dans DaVinci Resolve](/blog/comment-etalonner-video-ia-davinci-resolve) et au [travail sur la profondeur sonore d'un court-métrage](/blog/gerer-profondeur-sons-ambiances-court-metrage-ia). Pour éviter les incohérences typiques d'un premier montage, garde aussi sous la main la liste des [erreurs de raccord fréquentes en film IA](/blog/film-ia-erreurs-raccord-incoherences-visuelles-eviter).

## Passer du document à un film complet

La meilleure bible reste courte et vivante. Mets-la à jour dès qu'une scène t'oblige à inventer une règle, mais ne change jamais les lois de base au milieu de l'acte II. Si tu veux voir comment cette architecture s'intègre de bout en bout (scénario, références, direction photo, montage et livraison), tout le cursus est détaillé dans le [catalogue Studio Frank Houbre](https://formations.frankhoubre.com/catalogue).

## FAQ

**Combien de pages doit faire une bible visuelle pour un court-métrage IA ?**
Entre quatre et six pages suffisent largement. L'objectif est d'avoir un outil ouvert à côté de son écran pendant chaque session de génération, pas un dossier théorique qu'on ne relit jamais.

**Faut-il créer la bible avant d'écrire le scénario ?**
Non. Le scénario fixe d'abord les lieux, les ambiances et les arcs émotionnels. La bible traduit ensuite ces besoins narratifs en règles visuelles strictes avant la toute première génération d'images.

**Peut-on utiliser des images de films existants dans une bible IA ?**
Uniquement pour réfléchir en interne sur une lumière ou un cadrage, jamais comme image de référence directe envoyée dans un générateur ni comme imitation explicite d'un studio. Construis tes propres références à partir de tes règles de monde.

**Quelle est l'erreur la plus courante sur les planches personnages ?**
Se contenter d'un seul beau portrait de face. Dès que la caméra passe en profil ou en contre-plongée, le modèle invente la coiffure, la mâchoire ou les proportions du costume. Une planche multi-angles règle la majorité de ces dérives.

**Comment tenir une bible quand on utilise plusieurs modèles vidéo sur un même projet ?**
Verrouille toujours tes images clés sur les mêmes références de bible avant de les animer. Ensuite, unifie le rendu final en post-production avec un léger grain commun, une température homogène et un plancher de noirs stable.

**Quand faut-il mettre à jour sa bible visuelle ?**
Uniquement entre deux séquences ou avant un nouvel épisode, si un nouveau lieu ou un personnage récurrent entre dans le récit. Modifier la palette ou la texture en plein milieu d'une scène oblige à refaire les plans déjà validés.
