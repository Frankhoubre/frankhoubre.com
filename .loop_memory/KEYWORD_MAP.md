# KEYWORD_MAP.md — Clusters, coverage, gaps

Full slug/title coverage lives in `CONTENT_INDEX.md` (auto-generated). This file
is the human judgment layer: clusters, what is saturated, what to avoid, and
where the real gaps are. Read it before choosing any evergreen topic.

> 2026-07-09: the evergreen slot is now driven by `seo-90-day-plan.md` (repo
> root, GSC-backed, J1 = 2026-07-10). This map is the FALLBACK. Reserved and
> forbidden keywords now live in `seo-content-map.md` §3-4 and
> `seo-cross-domain-strategy.md` (root) — they take precedence over this file.

Site theme: making cinematic images, video, audio and music with AI, plus the
production workflow and the business around it. FR is primary (219 articles),
EN mirrors FR slugs (47 and growing via a separate translation loop).

## Pillar / money pages (link evergreen articles up to these)

- `/outils/generateur-prompt-cinema` — cinematic prompt generator
- `/outils/generateur-storyboard-pdf` — storyboard PDF generator
- `/outils/calculateur-budget-production-ia` — AI production budget calculator
- `/outils/reverse-prompting-image-ia` — reverse prompting
- `/outils/annuaire-generateurs-images-ia-gratuits` — free image-gen directory
- `/outils/annuaire-ia-audio-sfx-musicales` — audio/SFX/music directory
- `/prestation` — services (commercial intent)
  - satellite blog: `integrer-ia-boite-production-depart` (intention « ia boîte de
    production », guide décideur, pousse vers /prestation ; ne pas recréer d'article
    « démarrer l'IA en entreprise », cette intention est prise)

## Existing clusters (saturated — go narrow or skip)

These are well covered. New articles here MUST take a narrower angle or a
distinct intent, or they cannibalize. Check CONTENT_INDEX before writing.

1. **Video realism & motion** — motion blur, fluidity, realistic movement,
   "why AI video lacks realism", average-render-to-pro. Heavy coverage.
2. **Image realism & prompting** — hyper-realistic photos, skin texture, film
   grain, photographic render secrets, blurry-image fixes. Heavy.
3. **Character / scene consistency** — consistent characters across images,
   why characters change each scene, location bibles, props consistency. Good.
4. **Framing & cinematography** — camera angles, framing like a pro, shot
   duration by intent, shotlists, transitions between shots. Good.
5. **Tool tests & comparatives** — Adobe Firefly, Topaz Video AI, Leonardo,
   ChatGPT Image, Midjourney vs DALL-E, Canva AI, alternatives lists. Growing.
6. **ComfyUI / Stable Diffusion** — beginner nodes, pipeline, install. Some.
   Intentions déjà prises, ne pas recréer : `comfyui-guide-video-createurs-debutants`
   (apprendre l'interface), `comfyui-noeuds-debutant-pipeline-cinema` (graphe
   minimal image), `video-ia-locale-comfyui-wan` (plan 90j J26 : chaîne
   matérielle de la vidéo en local, VRAM, fichiers, poids disque, coût local vs
   GPU loué vs API), `flux-2-open-weights-images-ia-local-2026` (image en local),
   `wan-alibaba-guide-complet` (le modèle WAN lui-même).
7. **Business / legal / pricing** — pricing a video, client contract clauses,
   AI copyright, music rights, client PDF reporting, internal team training.
8. **Audio / sound** — sound depth & ambience for short films, native synced
   audio. Light coverage = opportunity.

## Topics to AVOID (would cannibalize existing primary keywords)

- Generic "best free AI image generator" (covered: `meilleur-generateur-image-ia-gratuit`,
  `generateur-image-ia-sans-inscription`, the free-gen directory).
- Generic "Midjourney vs DALL-E" (covered: `midjourney-vs-dalle-3-concept-art`).
- Generic "how to make hyper-realistic AI photos" (covered: `photos-hyper-realistes-ia`,
  `secrets-prompts-rendu-photographique-ia`).
- Generic "why AI video isn't realistic" (covered: `pourquoi-videos-ia-manquent-de-realisme`).
- Generic Adobe Firefly review (covered: `adobe-firefly-avis`).
Use these as link targets, not as new articles.

## CORRECTION 2026-06-17 (run 1)

The earlier "audio cluster is thin" note was WRONG (it came from partial slug
scanning). Audio/voice/music is actually WELL covered: elevenlabs-tutoriel-
definitif-voix-ultra-realistes, doublage-voix-off-cloner-diriger-voix-film,
generer-bande-originale-film-clip-ia-musicale, gerer-profondeur-sons-ambiances-
court-metrage-ia, comment-mixer-audio-image-rendu-cinema-video-ia, comment-
integrer-sound-design-video-ia, suno-udio-creer-chanson-structuree-a-z-ia,
synchronisation-labiale-lip-sync, gerer-voix-off-narration-documentaire-ia,
localisation-voix-off-multilingue-ia, video-ia-audio-synchronise-natif-2026.
=> Treat audio as SATURATED. Always grep the repo before assuming a gap.

Genuine gaps found run 1: dedicated frame-to-frame FLICKER troubleshooting
(now FILLED: corriger-scintillement-flicker-video-ia). Still open: job-to-be-done
comparators (product ads vs talking-head vs B-roll), quote/scope templates,
version-control for AI projects.

## USED (Run 23 — 2026-07-20)

- `Kimi K3 Moonshot AI modèle IA chinois juillet 2026` — FILLED: kimi-k3-moonshot-modele-ia-chinois-juillet-2026
- `WAICO chine alliance IA mondiale WAIC Shanghai juillet 2026` — FILLED: waico-chine-alliance-ia-mondiale-waic-shanghai-2026
- `dzine ai image animator (animer portrait ia)` — FILLED: dzine-image-animator-tutoriel (plan 90j J8)

## USED (Run 22 — 2026-07-17)

- `Apple Intelligence Chine Alibaba Qwen CAC approbation juillet 2026` — FILLED: apple-intelligence-chine-alibaba-qwen-approbation-juillet-2026
- `PrismML Bonsai 27B on-device iPhone modèle IA mobile juillet 2026` — FILLED: prismml-bonsai-27b-modele-ia-iphone-juillet-2026
- `animé ia festival (voidborn)` — FILLED: voidborn-anime-ia-festival-coulisses (plan 90j J7)

## USED (J40 — 2026-09-25, jour UPDATE)

- `comparer ia doublage heygen` — FILLED: heygen-elevenlabs-comparatif (plan 90j J40,
  section doublage ajoutée au pilier existant, titre reécrit pour porter l'intention).
  Anti-cannibalisation avec J6 `doublage-ia-alternatives-heygen-comparatif` : le pilier
  compare HeyGen et ElevenLabs entre eux sur voix, avatar et coût du doublage, J6 garde
  la comparaison de HeyGen face à ses concurrents (Descript, Murf, Captions, Synthesia).
  Croisement bidirectionnel en place depuis le 2026-09-25.

## USED (Run 21 — 2026-07-16)

- `PixVerse 439 millions levée fonds vidéo IA juillet 2026` — FILLED: pixverse-439-millions-levee-fonds-video-ia-juillet-2026
- `Claude Fable 5 gratuit juillet 2026 prolongé 19 juillet` — FILLED: claude-fable-5-gratuit-prolonge-19-juillet-2026
- `alternatives heygen doublage (doublage ia comparatif)` — FILLED: doublage-ia-alternatives-heygen-comparatif (plan 90j J6)

## USED (Run 20 — 2026-07-14)

- `iOS 27 beta publique live Siri IA test juillet 2026` — FILLED: ios-27-beta-publique-live-siri-ia-test-juillet-2026
- `Mistral Robostral Navigate robot IA juillet 2026` — FILLED: mistral-robostral-navigate-robot-ia-juillet-2026
- `claude code (claude code tarif, claude code prix)` — FILLED: claude-code-createurs-video-guide (plan 90j J5)

## USED (Run 19 — 2026-07-13)

- `Apple OpenAI procès secrets commerciaux hardware IA juillet 2026` — FILLED: apple-openai-proces-secrets-commerciaux-juillet-2026
- `Meta Muse Spark 1.1 agent multimodal API juillet 2026` — FILLED: meta-muse-spark-11-agent-multimodal-juillet-2026
- `ronces film ia (court métrage ia coulisses)` — FILLED: ronces-coulisses-court-film-ia (plan 90j J4)

## USED (Run 18 — 2026-07-12)

- `ChatGPT Work GPT-5.6 disponibilité générale juillet 2026` — FILLED: chatgpt-work-gpt-56-disponibilite-generale-juillet-2026
- `Google Gemini 3.5 Pro fenêtre 2M tokens juillet 2026` — FILLED: google-gemini-35-pro-fenetre-2m-tokens-juillet-2026
- `frank houbre formation (ai studios avis)` — FILLED: frank-houbre-formation-ai-studios (plan 90j J3)

## USED (Run 17 — 2026-07-11)

- `GPT-Live OpenAI voix full-duplex ChatGPT juillet 2026` — FILLED: openai-gpt-live-voix-duplex-chatgpt-juillet-2026
- `Meta Muse Image générateur IA Instagram juillet 2026` — FILLED: meta-muse-image-generateur-instagram-juillet-2026
- `méthode réalisateur IA diriger avant générer` — FILLED: methode-realisateur-ia-diriger-avant-generer (plan 90j J2)

## USED (Run 16 — 2026-07-10)

- `Grok 4.5 xAI modèle agentique prix juillet 2026` — FILLED: xai-grok-45-coding-agentique-createurs-juillet-2026
- `Google Photos Video Remix Gemini Omni juillet 2026` — FILLED: google-photos-video-remix-gemini-omni-juillet-2026
- `WAN Alibaba modèle vidéo open source guide complet` — FILLED: wan-alibaba-guide-complet (plan 90j J1)

## USED (Run 15 — 2026-07-07)

- `xAI Grok Voice 21 nouvelles voix Voice Agent Builder juillet 2026` — FILLED: xai-grok-voice-21-voix-voice-agent-builder-juillet-2026
- `Meta Watermelon modèle IA GPT-5.5 parité juillet 2026` — FILLED: meta-watermelon-modele-ia-gpt-55-parite-juillet-2026
- `checklist livraison vidéo IA client` — FILLED: checklist-avant-livrer-video-ia-client

## USED (Run 14 — 2026-07-06)

- `Runway Agent Skills campagnes pub vidéo IA juillet 2026` — FILLED: runway-agent-skills-campagnes-pub-video-ia-juillet-2026
- `plugin Runway Dev Claude Code Codex Cursor / Runway API agent de code / Runway Dev MCP` — FILLED: runway-dev-plugin-claude-code-codex-cursor (actu 05/11/2026, FR + EN). Une future evolution du plugin = UPDATE de cet article, pas un nouveau.
- `EU AI Act Article 50 marquage vidéo IA août 2026` — FILLED: eu-ai-act-article-50-marquage-video-ia-aout-2026
- `présenter projet vidéo IA client non-tech` — FILLED: presenter-projet-video-ia-client-non-tech

## USED (Run 13 — 2026-07-05)

- `Kling AI levée fonds 2,8 milliards valorisation juillet 2026` — FILLED: kling-ai-levee-fonds-28-milliards-valorisation-juillet-2026
- `iOS 27 beta publique Apple Intelligence Siri IA 2026` — FILLED: apple-ios-27-beta-publique-apple-intelligence-siri-ia
- `créer devis projet vidéo IA client modèle structure` — FILLED: creer-devis-projet-video-ia-client-modele-structure

## USED (Run 12 — 2026-07-04)

- `Anthropic Samsung chip IA 2nm juillet 2026` — FILLED: anthropic-samsung-chip-ia-2nm-juillet-2026
- `Microsoft Frontier Company 2,5 milliards déploiement IA enterprise 2026` — FILLED: microsoft-frontier-company-25-milliards-deploiement-ia-2026
- `choisir format vertical horizontal vidéo IA plateformes` — FILLED: choisir-format-vertical-horizontal-video-ia-plateformes

## USED (Run 11 — 2026-07-03)

- `Claude Sonnet 5 modèle agentique Anthropic juin 2026` — FILLED: claude-sonnet-5-anthropic-agent-ia-juin-2026
- `Californie Anthropic Claude accord agences État 2026` — FILLED: californie-anthropic-claude-accord-agences-etat-2026
- `prompt négatif vidéo IA à quoi ça sert` — FILLED: prompt-negatif-video-ia-a-quoi-ca-sert

## USED (Run 10 — 2026-07-02)

- `Claude Fable 5 retour juillet 2026 accès mondial` — FILLED: anthropic-fable-5-retour-global-juillet-2026
- `Google Gemini 3.1 Flash Image Omni Flash image vidéo API 2026` — FILLED: google-gemini-31-flash-image-omni-flash-video-juin-2026
- `ElevenLabs Music v2 créateurs vidéo guide` — FILLED: elevenlabs-music-v2-guide-createurs-video

## USED (Run 9 — 2026-06-28)

- `Anthropic Mythos 5 réautorisé sécurité nationale juin 2026` — FILLED: anthropic-mythos-5-reautorisation-cybersecurite-juin-2026
- `GPT-5.6 Sol Terra Luna OpenAI juin 2026` — FILLED: openai-gpt-56-sol-terra-luna-modeles-juin-2026
- `créer B-roll IA plans de coupe vidéo` — FILLED: creer-broll-ia-plans-coupe-convaincants

## USED (Run 8 — 2026-06-26)

- `OpenAI Broadcom Jalapeño chip IA inférence 2026` — FILLED: openai-broadcom-jalapeno-chip-inference-ia-2026
- `Google A24 partenariat IA outils cinéma 2026` — FILLED: google-a24-partenariat-ia-outils-cinema-2026
- `vidéo IA talking-head présentations outil choisir` — FILLED: video-ia-talking-head-presentations-quel-outil-choisir

## USED (Run 7 — 2026-06-25)

- `Sora API arrêt septembre 2026 alternatives` — FILLED: sora-api-arret-septembre-2026-alternatives-createurs
- `Anthropic IPO valorisation 965 milliards 2026` — FILLED: anthropic-ipo-confidential-965-milliards-valorisation-2026
- `livrer fichiers sources projet vidéo IA client` — FILLED: livrer-fichiers-sources-projet-video-ia-client

## USED (Run 6 — 2026-06-23)

- `Lionsgate Runway AI séries courtes franchises Hollywood 2026` — FILLED: lionsgate-runway-ai-series-courtes-ip-hollywood-2026
- `MiniMax Hub plateforme vidéo IA Shanghai 2026` — FILLED: minimax-hub-plateforme-video-ia-shanghai-juin-2026
- `meilleur outil IA vidéo publicité produit` — FILLED: meilleur-outil-ia-video-publicite-produit-comparatif

## USED (hors loop — 2026-10-12)

- `MCP ScreenWeaver / ScreenWeaver Claude ChatGPT connecteur / écrire scénario dans Claude / storyboard depuis ChatGPT` — FILLED: screenweaver-mcp-claude-chatgpt-scenario-storyboard (FR + EN, tutoriels). Angle créateur : installation par client, 11 outils, séance type en 4 messages, limites. Ne pas recréer d'article MCP ScreenWeaver ; les futures capacités du MCP (génération d'images, création de projet) = UPDATE de cet article. Pendant business sur businessdynamite.xyz/mcp-screenweaver-video-client-chatgpt-claude (angle freelance vidéo, rentabilité).

## USED (Run 5 — 2026-06-22)

- `Seedance 2.0 Mini ByteDance vidéo rapide juin 2026` — FILLED: seedance-2-mini-bytedance-video-rapide-juin-2026
- `Google Flow Veo 3.1 audio édition 2026` — FILLED: google-flow-veo-31-edition-audio-juin-2026
- `erreurs anatomiques vidéo IA corps mains` — FILLED: corriger-erreurs-anatomiques-video-ia-corps-mains

## USED (Run 4 — 2026-06-21)

- `Midjourney Medical scanner pivot hardware 2026` — FILLED: midjourney-medical-scanner-pivot-hardware-juin-2026
- `Google Imagen Gemini image preview déprécié migration 2026` — FILLED: google-imagen-gemini-image-preview-depreciation-juin-2026
- `pipeline IA script storyboard production de A à Z` — FILLED: pipeline-ia-script-storyboard-production-de-a-z

## USED (Run 3 — 2026-06-20)

- `Grok Imagine Video 1.5 xAI génération vidéo IA` — FILLED: grok-imagine-video-1-5-xai-generation-video-ia
- `Higgsfield Creative OS Claude Adobe 2026` — FILLED: higgsfield-creative-os-claude-adobe-juin-2026
- `gérer versions projets vidéo IA` — FILLED: gerer-versions-projets-video-ia
- `court métrage ia qualité (pourquoi les courts IA sont oubliables)` — FILLED: pourquoi-courts-metrages-ia-oubliables (plan 90j J38). Diagnostic côté spectateur uniquement. Le rendu reste à comment-passer-rendu-amateur-a-cinema-ia, le REX personnel à erreurs-premiers-films-ia-lecons, la notation des jurys à festivals-films-ia-criteres-jurys, le tutoriel à creer-court-metrage-100-ia-sans-camera-acteurs. Ne pas créer d'autre article sur « pourquoi mon film IA ne marche pas ».

## Gaps / opportunities (good evergreen candidates — confirm intent first)

- ~~Audio cluster~~ (CORRECTED above: saturated, not a gap).
- **End-to-end pipeline.** "Script to screen with AI" full workflow tying
  prompt generator + storyboard + budget tools together (links all pillars +
  natural ScreenWeaver bridge).
- **Specific tool deep-dives** not yet covered: Veo workflow, Sora practical
  guide, Kling settings, Luma Ray, Runway Gen tips, Suno song structure.
- **Troubleshooting long tail.** "AI video flickers between frames",
  "hands/eyes still break", "color shifts across shots fix".
- **Business long tail.** Quote template, scope creep on AI projects,
  delivering source files, invoicing AI work, client objections about AI.
- **Format / platform.** Vertical vs horizontal for AI clips, loop-perfect
  social, thumbnail testing (note: `ab-test-miniatures-youtube-ia` exists).
- **Comparators by job-to-be-done.** "Best AI video tool for music videos"
  exists; consider "for product ads", "for talking-head", "for B-roll".

## Keyword discipline

- One primary keyword + one search intent per article.
- Before writing: grep the repo for the keyword, scan CONTENT_INDEX, scan this
  file. If overlap, narrow the angle, change the intent, or update the existing
  article and add internal links instead of publishing a near-duplicate.
- Record each new article's primary + secondary keywords in CONTENT_LEDGER.md.

## Note: Ahrefs MCP is available

This environment exposes Ahrefs tools (keywords explorer, GSC, rank tracker,
site audit). When connected to the frankhoubre.com project, use real volume and
GSC query data to pick keywords instead of guessing. See SETUP_LOOP.md.
- `appel d'offres vidéo IA / marché public vidéo freelance / répondre appel d'offres vidéo / mémoire technique vidéo` : FILLED: freelance-video-ia-appel-offres (FR + EN, business, 2026-10-13). Seul article commande publique ; devis = creer-devis-projet-video-ia-client-modele-structure, pricing general = monetiser-competences-creation-ia-freelance-agence.
- `Grimes film IA / Gods Don't Give Gifts / film entierement genere par IA en salles` — FILLED: grimes-film-ia-gods-dont-give-gifts (actu 06/11/2026, FR + EN). Sortie du 4/12 et box-office = UPDATE de cet article.
- `Underdog Woof / voix IA locale / synthese vocale hors ligne 32 Mo` — FILLED: underdog-woof-voix-ia-locale-32-mo (actu 07/11/2026, FR + EN). Version francaise ou licence commerciale = UPDATE de cet article.
- `Sylvain Chomet Dior IA / film Dior accuse d'IA / interpolation animation 2D` — FILLED: chomet-dior-accuse-ia-interpolation (actu 08/11/2026, FR + EN). Reaction de Dior ou nom de l'outil d'interpolation = UPDATE de cet article.
- `Nolan Odyssey IA / generique anti entrainement IA / reserver son film contre l'entrainement IA / opt-out TDM film` — FILLED: nolan-odyssey-mention-anti-entrainement-ia (actu 09/11/2026, FR + EN). Le robots.txt reste sur signal-commun-entrainement-ia-robots-txt ; un guide evergreen « proteger son film de l'entrainement IA » serait un UPDATE ou un nouvel article lie aux deux.
- `Apple Creator Studio IA payante / intelligence usage pack / quota IA Logic Pro Final Cut` — FILLED: apple-packs-ia-payants-logic-pro-final-cut (actu 10/11/2026, FR + EN).
- `Adobe MAX 2026 Premiere / Color Mode Premiere / Generative Remove video / Premiere IA montage` — FILLED: adobe-max-2026-premiere-ia-montage (actu 11/11/2026, FR + EN). Ouverture de la beta MCP en 2027 ou test de Color Mode = UPDATE de cet article.
- `Adobe Project Live Set / Adobe MAX Sneaks 2026 / Project Screen Test / montage video IA temps reel` — FILLED: adobe-project-live-set-video-temps-reel (actu 12/11/2026, FR + EN). Annonce produit de Live Set ou Screen Test = UPDATE de cet article.
- `ecrire avec l'IA etude / IA ecriture creative qualite / garder l'idee IA scenario / PNAS Nexus Hosanagar` — FILLED: ia-ecriture-creative-garder-les-idees (actu 13/11/2026, FR + EN). Acces a l'article complet ou etude sur des pros = UPDATE de cet article.
- `previz 3D IA / previsualisation IA / Intangible 2.0 / Bloomway 3D Director Studio / mise en scene 3D video IA` — FILLED: previz-3d-ia-intangible-bloomway (actu 14/11/2026, FR + EN). Test reel d'un des deux outils = UPDATE de cet article.
- `ecole cinema IA / scenariste IA / enseigner l'ecriture de scenario avec l'IA / film school AI screenwriting` — FILLED: ecoles-cinema-ia-scenaristes (actu 15/11/2026, FR + EN). Source LA Times 11/11 (Ada Tseng) lue via la reprise LMU ; LA Times bloque les captures automatiques.
- `Disney IA animation / Ozzy Fox / Animaj / Sketch-to-Motion / interpolation IA animation` — FILLED: disney-ozzy-fox-animaj-ia-animation (actu 16/11/2026, FR + EN). Source Bloomberg 13/11 via Yahoo Finance/TNW + page Animaj.
- `C2PA / Content Credentials / etiquetage IA / label IA image / originalite` — FILLED: c2pa-etiqueter-originalite-pas-ia-adobe (actu 17/11/2026, FR + EN). Source Digital Trends 15/11 (Ely Greenfield, Adobe) + c2pa.org.
- `Suno Visuals / clip video IA chanson / lyric video IA / pochette album IA / Suno video` — FILLED: suno-visuals-clips-video-ia-chansons (actu 18/11/2026, FR + EN). Source billet Suno 17/11 + suno.com/visuals + MBW.
- `Artificial film / film OpenAI Sam Altman / Andrew Garfield Sam Altman / Guadagnino Artificial bande-annonce` — FILLED: artificial-film-guadagnino-openai-bande-annonce (actu 19/11/2026, FR + EN). Sources ABC Audio 18/11, Gizmodo 18/11, Variety 8/09.
- `Genie 4 / Project Genie / modele de monde Google / world model cinema / reperage decor IA` — FILLED: genie-4-mondes-interactifs-reperage-cinema (actu 20/11/2026, FR + EN). Sources blog Google 18/11 et 19/11.
- `loi DEFIANCE / DEFIANCE Act / deepfake sexuel loi / Paris Hilton deepfake / droit a l'image IA createur` — FILLED: loi-defiance-deepfakes-sexuels-createurs (actu 21/11/2026, FR + EN). Sources The Next Web 18/11, Gray DC 18/11, CNIL.
- `Topview Film Studio / film hybride IA / Video Relight / acteurs reels et IA / figurants IA` — FILLED: topview-film-hybride-acteurs-ia (actu 22/11/2026, FR + EN). Sources TV Tech ~20/11, Unite.ai, topview.ai.
- `Arthur Harari IA / L'Inconnu deepfake / Lea Seydoux deepfake / IA ecriture scenario pente glissante / Marrakech IA` — FILLED: harari-ia-pente-glissante-deepfake-seydoux (actu 23/11/2026, FR + EN). Source Variety 22/11.
- `Gods Don't Give Gifts Oscar / film IA inéligible Oscar animation / Academie regles IA / Oscar film d'animation IA` — FILLED: oscar-animation-gods-dont-give-gifts-ineligible (actu 24/11/2026, FR + EN). Source IndieWire 23/11.
- `New York Times Photoshop 2027 / Photoshop IA metadonnees / C2PA photographes presse / etiquette IA photo` — FILLED: new-york-times-photoshop-2027-ia-photographes (actu 25/11/2026, FR + EN). Source The Verge 24/11.
- `Google My Channel brevet / videos IA personnalisees / chaine TV generee par IA / avatar spectateur` — FILLED: google-my-channel-brevet-videos-ia-personnalisees (actu 26/11/2026, FR + EN). Sources Patentlyze 20/11, The Verge 25/11.
- `Fincher IA Cliff Booth / Fincher intelligence artificielle doublage / recaler les levres IA / postsynchronisation IA` — FILLED: fincher-ia-cliff-booth-doublage-levres (actu 28/11/2026, FR + EN). Source Variety 25/11.
- `Comfy Desktop 1.2 / ComfyUI sans nodes / apps ComfyUI / installer ComfyUI facilement` — FILLED: comfy-desktop-1-2-apps-sans-nodes (actu 29/11/2026, FR + EN). Source blog officiel de Comfy 23/11.
- `Prime Video IA HD / films MGM en HD / upscaling IA classiques / restauration IA streaming` — FILLED: prime-video-ia-classiques-mgm-hd (actu 30/11/2026, FR + EN). Sources Amazon 25/11, TechRepublic 27/11.
- `Anthropic retard modele / limite de vitesse IA / pace the frontier / loi IA Amodei` — FILLED: anthropic-retarde-prochain-modele-limite-vitesse (actu 01/12/2026, FR + EN). Source : essai darioamodei.com (novembre 2026), Bloomberg 30/11.
- `Veo 3.1 retire Flow / Google Flow 5 decembre / Omni Flash 1.2 / Veo 3.1 Lite` : FILLED: google-flow-veo-31-fast-quality-retires-5-decembre (actu 02/12/2026, FR + EN). Source : aide Google Flow consultee le 02/12.
- `Val Kilmer IA / As Deep as the Grave / acteur decede IA` : FILLED: val-kilmer-ia-as-deep-as-the-grave-2027 (actu 03/12/2026, FR + EN). Sources : Reuters 02/12 (via wtvbam.com), News9 03/12.
- `Netflix GlowNet / IA HDR 16 bits / image IA etalonnage ACES` : FILLED: netflix-glownet-ia-hdr-images-basse-qualite (actu 06/12/2026, FR + EN). Sources : GIGAZINE 03/12, Wccftech 05/12 (billet Netflix TechBlog bloque par Cloudflare).
- `Micro-Edits Cornell Adobe / IA montage coupes fines / coupe avant clignement` : FILLED: micro-edits-cornell-adobe-ia-montage-coupes (actu 07/12/2026, FR + EN). Sources : Cornell Chronicle 02/12, Tech Edition 05/12.
- `Vidu S3 / modeles video temps reel open weights / licence Europe exclue` : FILLED: vidu-s3-modeles-video-temps-reel-europe-exclue (actu 08/12/2026, FR + EN). Sources : fiche et licence Hugging Face (08/12), The Defiant 07/12, AI Weekly 08/12.
- `Born of the Tide / long metrage animation IA Kling / film anime IA 105 minutes` : FILLED: born-of-the-tide-film-anime-ia-kling (actu 09/12/2026, FR + EN). Source : communique Kling AI via Media OutReach (DagangNews 09/12), site kling.ai.
- `Goodwatch / TrueShort streaming animation IA enfants / dessins animes IA` : FILLED: goodwatch-trueshort-animation-ia-enfants (actu 10/12/2026, FR + EN). Sources : C21Media 09/12, site trueshort.com.
- `SynthID Detector C2PA / verifier image IA / detecteur IA Google` : FILLED: synthid-detector-c2pa-verifier-image-ia (actu 13/12/2026, FR + EN). Sources : blog.google 10/12, The Verge 11/12.
- `Viking slop / video IA historique / films d epoque IA` : FILLED: viking-slop-videos-ia-histoire-fausse (actu 14/12/2026, FR + EN). Source : TechCrunch 13/12 (Mme Amanda Silberling).
- `PixVerse V7 / video IA 60 secondes / plan sequence IA long` : FILLED: pixverse-v7-video-ia-60-secondes (actu 15/12/2026, FR + EN). Source : communique PixVerse 15/12 (pixverse.ai, Business Wire).
- `ChatGPT Skydive / Gemini computer use Mac / IA qui controle l ordinateur` : FILLED: chatgpt-skydive-gemini-mac-ia-pilote-ordinateur (actu 16/12/2026, FR + EN). Sources : openai.com/index/meet-skydive (14/12), The Decoder (15/12), notes de version Gemini.
