export const TERMS_VERSION = "2026-12-30-v2";

export const LEGAL_ENTITY = {
  name: "BUSINESSDYNAMITE",
  form: "SAS",
  capitalFr: "1 000 €",
  capitalEn: "€1,000",
  address: "ZAC Les Terrasses de la Sarre, Pépinière Synergie 4, 57400 Sarrebourg, France",
  siren: "840 854 129",
  siret: "840 854 129 00011",
  ape: "8559B (Autres enseignements)",
  rcs: "Metz",
  vat: "FR90840854129",
  director: "Frank Houbre, Président",
  email: "hello@businessdynamite.xyz",
  phone: "+33 9 80 80 93 35",
  host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com)",
  mediator: {
    name: "SAS Médiation Solution",
    address: "222 chemin de la Bergerie, 01800 Saint-Jean-de-Niost, France",
    url: "https://www.sasmediationsolution-conso.fr",
    phone: "+33 4 82 53 93 06",
  },
} as const;

export type LegalDoc = {
  title: string;
  intro: string;
  updated: string;
  version: string;
  sections: { h: string; p: (string | string[])[] }[];
};

const E = LEGAL_ENTITY;

export const CGV_FR: LegalDoc = {
  title: "Conditions générales de vente",
  intro: "Applicables aux produits numériques vendus sur frankhoubre.com, aux prestations de conseil B2B et à l’usage des outils gratuits.",
  updated: "30 décembre 2026",
  version: TERMS_VERSION,
  sections: [
    {
      h: "L’essentiel",
      p: [
        [
          "Obligation de moyens : aucun résultat financier, commercial, d’audience, artistique ou professionnel n’est garanti.",
          "Les outils, abonnements et crédits IA tiers ne sont jamais inclus dans le prix d’un produit numérique ou d’une formation.",
          "Pour les contenus numériques livrés immédiatement (ex. guide « Viral AI videos »), vous validez une case expresse avant paiement sur Stripe.",
          "Les prestations de conseil B2B (ex. 4 999 € HT/jour) font l’objet d’un devis écrit distinct.",
          "Les droits légaux impératifs des consommateurs demeurent intégralement préservés.",
        ],
        "Ce résumé facilite la lecture. Seul le texte intégral ci-dessous fait foi.",
      ],
    },
    {
      h: "1. Vendeur et champ d’application",
      p: [
        `${E.name}, ${E.form} au capital de ${E.capitalFr}, siège social : ${E.address}, immatriculée au RCS de ${E.rcs} sous le numéro ${E.siren} (SIRET ${E.siret}), code APE ${E.ape}, TVA intracommunautaire ${E.vat}. Président : ${E.director}.`,
        `Contact : ${E.email} · Téléphone : ${E.phone}.`,
        `Les présentes CGV (version ${TERMS_VERSION}) régissent : (a) les produits numériques vendus directement sur frankhoubre.com (tels que /en/viral-ai-videos), (b) les prestations de conseil et formation d’équipes B2B présentées sur /prestation, et (c) l’accès aux ressources gratuites, tunnels emails et outils/calculateurs en ligne (/outils/*). Chaque version publiée est datée, numérotée et archivée durablement.`,
      ],
    },
    {
      h: "2. Produits numériques, prestations B2B et dépenses supplémentaires",
      p: [
        "Produits numériques : contenus fournis en ligne sans support matériel (pages d’accès privées, prompts, méthodes, guides). Ils sont livrés immédiatement après confirmation du paiement par Stripe.",
        "Prestations B2B (/prestation) : les interventions d’audit, conseil ou formation d’équipes (tarif indicatif affiché : 4 999 € HT/jour) ne constituent une commande ferme qu’après signature d’un devis ou contrat écrit précisant le périmètre, les livrables, les frais de déplacement éventuels et l’échéancier.",
        "Outils et calculateurs gratuits (/outils/*) : les estimations budgétaires, prompts ou sorties générées sont fournis à titre purement indicatif, sans garantie d’exactitude ni valeur de devis ou de conseil juridique/financier.",
        "Dépenses supplémentaires non incluses : les crédits IA, abonnements logiciels, API, banques sonores ou visuelles, hébergements et connexion internet nécessaires pour appliquer les méthodes présentées ne sont pas inclus dans le prix et restent entièrement à la charge du client.",
      ],
    },
    {
      h: "3. Prix, paiement et preuve d’acceptation",
      p: [
        "Pour les consommateurs, les prix sont affichés toutes taxes comprises (ou taxes applicables détaillées avant validation finale). Les paiements directs sont traités par Stripe ; nous ne conservons aucune donnée complète de carte bancaire. Des frais de change éventuels appliqués par la banque du client restent à sa charge.",
        "Preuve d’acceptation : avant tout paiement sur Stripe Checkout, le client coche une case obligatoire confirmant l’acceptation des présentes CGV (version " + TERMS_VERSION + ") et, pour les produits numériques livrés immédiatement, sa demande expresse d’accès immédiat ainsi que sa reconnaissance de la perte du droit de rétractation de 14 jours. L’acceptation horodatée et la version sont conservées sur la session Stripe (preuve électronique au sens de l’article 1366 du code civil).",
        "Pour les clients professionnels (B2B), la TVA française ou l’autoliquidation (article 196 de la directive 2006/112/CE ou article 259, 1° du CGI) s’applique selon le lieu d’établissement et les justificatifs fournis.",
      ],
    },
    {
      h: "4. Droit de rétractation et remboursement",
      p: [
        "Contenus numériques livrés immédiatement sur frankhoubre.com (hors formations hébergées sur formations.frankhoubre.com qui bénéficient de leur propre garantie de 30 jours) : conformément aux articles L. 221-25 et L. 221-28, 13° du code de la consommation, en cochant la case obligatoire avant paiement sur Stripe, vous demandez expressément la fourniture immédiate du contenu numérique et reconnaissez renoncer à votre délai légal de rétractation de quatorze (14) jours.",
        "En cas de défaut technique empêchant l’accès au contenu acheté, écrivez à " + E.email + " : nous rétablissons l’accès ou vous remboursons intégralement.",
        "Dans les cas où la loi prévoit un droit de rétractation (sans renonciation valide), vous disposez de quatorze (14) jours pour nous écrire à " + E.email + " en utilisant le modèle : « À l’attention de " + E.name + ", " + E.address + ", " + E.email + ". Je me rétracte du contrat portant sur [titre], commandé le [date]. Nom : [nom]. Email : [email]. Date : [date]. »",
        "Tout rejet bancaire (chargeback) initié sans réclamation préalable au support entraîne la suspension de l’accès pendant l’instruction du litige.",
      ],
    },
    {
      h: "5. Garanties légales (consommateurs)",
      p: [
        "Les consommateurs bénéficient de la garantie légale de conformité des contenus et services numériques pendant deux (2) ans à compter de la fourniture (articles L. 224-25-1 à L. 224-25-31 du code de la consommation), incluant les mises à jour nécessaires au maintien de leur conformité technique, ainsi que de la garantie des vices cachés (articles 1641 à 1649 du code civil) pendant deux (2) ans à compter de la découverte du défaut.",
      ],
    },
    {
      h: "6. Intelligence artificielle, outils tiers et limites techniques",
      p: [
        "Les modèles d’intelligence artificielle générative sont probabilistes : un même prompt peut produire des résultats différents, incomplets, imparfaits, avec artefacts ou inexactitudes factuelles (« hallucinations »). Les résultats passés publiés sur nos réseaux ou études de cas (tels que des vues Instagram ou sélections en festivals) reflètent une exécution particulière et ne sont jamais garantis.",
        "Les plateformes et modèles d’IA tiers évoluent rapidement (tarifs, fonctionnalités, interfaces, API, modération, fermeture). " + E.name + " ne contrôle aucun de ces services tiers et ne saurait être tenue responsable de leur évolution ou indisponibilité.",
        "Aucune garantie de protégeabilité par le droit d’auteur ou d’exclusivité n’est donnée pour les contenus générés intégralement ou partiellement par IA.",
      ],
    },
    {
      h: "7. Propriété intellectuelle et droits des tiers",
      p: [
        "Tous les contenus publiés ou vendus sur frankhoubre.com (textes, méthodes, prompts, vidéos, outils, code, visuels) appartiennent à " + E.name + " ou à Frank Houbre. L’accès à un produit numérique est personnel et non cessible : toute revente, partage de lien privé, redistribution, scraping ou utilisation pour entraîner un modèle d’IA est interdit.",
        "L’utilisateur conserve ses droits sur ses propres créations dans les limites des licences des outils tiers utilisés. Avant toute publication ou exploitation commerciale d’une création assistée par IA, il lui appartient seul de vérifier l’absence d’atteinte aux droits de tiers (droit d’auteur, marques, image et voix de personnes réelles avec accord écrit préalable) et de respecter les obligations d’étiquetage IA applicables (AI Act, règles des plateformes).",
        "Engagement de création originale : nos méthodes, guides et outils visent exclusivement la création d’œuvres originales. " + E.name + " déconseille et interdit formellement toute reproduction ou exploitation non autorisée d’œuvres protégées, personnages, franchises, univers, marques, logos ou visages/voix de personnes réelles sans autorisation écrite préalable.",
        "Garantie d’éviction (B2B) : tout client professionnel garantit et indemnise " + E.name + " contre toute réclamation, action ou condamnation de tiers (y compris les frais raisonnables de défense) liée à ses prompts, fichiers sources, contenus générés ou exploitations commerciales. Les consommateurs (B2C) demeurent personnellement responsables de leurs actes et créations dans les limites du droit applicable.",
        "Signalement de droits d’auteur (LCEN art. 6 / DSA / DMCA) : toute notification d’atteinte aux droits de tiers peut être adressée à " + E.email + " (identité, preuve des droits, URL exacte et description de l’œuvre) ; tout contenu manifestement contrefaisant est retiré promptement.",
      ],
    },
    {
      h: "8. Obligation de moyens, responsabilité et séparation B2C / B2B",
      p: [
        E.name + " est tenue à une obligation de moyens. Aucun résultat financier, commercial, de vues, d’audience, de clientèle ou de récompense en festival n’est garanti. Rien sur ce site ne constitue un conseil juridique, fiscal ou financier.",
        "Consommateurs (B2C) : aucune clause des présentes ne supprime ni ne réduit le droit à réparation d’un consommateur en cas de manquement du vendeur à ses obligations.",
        "Professionnels (B2B) : les règles propres aux consommateurs (rétractation, garantie conformité C. conso, médiation) ne s’appliquent pas. Sauf dol, faute lourde ou dommage corporel, les dommages indirects sont exclus et la responsabilité totale cumulée est plafonnée aux sommes effectivement payées pour la commande ou mission concernée au cours des douze (12) derniers mois. Conformément à l’article L. 441-10 du code de commerce, tout retard de paiement B2B entraîne des pénalités égales à 3× le taux d’intérêt légal et l’indemnité forfaitaire de recouvrement de 40 €.",
      ],
    },
    {
      h: "9. Médiation, droit applicable et litiges internationaux",
      p: [
        `Toute réclamation doit d’abord être adressée par écrit à ${E.email}.`,
        `Médiation de la consommation (B2C) : à défaut d’accord amiable, le consommateur peut saisir gratuitement ${E.mediator.name}, ${E.mediator.address}, tél. ${E.mediator.phone}, site : ${E.mediator.url}.`,
        "Droit applicable : droit français. Pour les consommateurs résidant hors de France (UE, Québec, Royaume-Uni, États-Unis, etc.), ce choix ne vous prive jamais des dispositions impératives plus protectrices de votre pays de résidence (Rome I art. 6 ; Loi sur la protection du consommateur du Québec et art. 3149 C.c.Q. ; lois locales) ni du droit de saisir le tribunal de votre domicile lorsque la loi le prévoit.",
        "Litiges B2B : compétence exclusive des tribunaux du ressort de Metz (France).",
      ],
    },
  ],
};

export const CGV_EN: LegalDoc = {
  title: "Terms of Sale",
  intro: "Terms governing digital products sold on frankhoubre.com, B2B consulting services, and free online tools.",
  updated: "December 30, 2026",
  version: TERMS_VERSION,
  sections: [
    {
      h: "In short",
      p: [
        [
          "Obligation of means: no financial, commercial, audience, artistic, or career outcome is guaranteed.",
          "Third-party AI tools, subscriptions, and credits are never included in the price of a digital product or course.",
          "For instant digital downloads (e.g., “Viral AI videos”), you tick a mandatory consent checkbox on Stripe Checkout before paying.",
          "B2B consulting engagements (e.g., €4,999 excl. tax/day) require a separate written quote.",
          "Mandatory statutory consumer rights remain fully intact.",
        ],
        "This summary aids reading. Only the full text below is legally binding.",
      ],
    },
    {
      h: "1. Seller and scope",
      p: [
        `${E.name}, a French simplified joint-stock company (${E.form}) with a share capital of ${E.capitalEn}, registered office at ${E.address}, registered with the ${E.rcs} Trade and Companies Register under number ${E.siren} (SIRET ${E.siret}), APE code ${E.ape}, EU VAT number ${E.vat}. President: ${E.director}.`,
        `Contact: ${E.email} · Phone: ${E.phone}.`,
        `These Terms of Sale (version ${TERMS_VERSION}) apply to: (a) digital products sold directly on frankhoubre.com (such as /en/viral-ai-videos), (b) B2B consulting and team training services presented on /prestation, and (c) free resources, email funnels, and online tools/calculators (/outils/*). Every published version is dated, numbered, and archived durably.`,
      ],
    },
    {
      h: "2. Digital products, B2B services, and extra expenses",
      p: [
        "Digital products: online content supplied without a physical medium (private access pages, prompts, methods, guides), delivered immediately after Stripe payment confirmation.",
        "B2B services (/prestation): audits, consulting, or team training (indicative rate: €4,999 excl. tax/day) become binding only upon execution of a written quote or contract specifying scope, deliverables, travel expenses, and payment schedule.",
        "Free tools and calculators (/outils/*): budget estimates, prompts, and outputs are informational only, with no warranty of accuracy or value as a formal quote, legal, or financial advice.",
        "Additional expenses not included: AI credits, software subscriptions, APIs, stock/audio licenses, hosting, and internet costs needed to apply the methods are not included and remain solely the customer's responsibility.",
      ],
    },
    {
      h: "3. Pricing, payment, and proof of acceptance",
      p: [
        "For consumers, prices include applicable taxes where collected (or taxes are shown before final payment). Direct payments are processed by Stripe; we never store full card numbers. Bank currency conversion fees remain the buyer's responsibility.",
        "Proof of acceptance: before paying on Stripe Checkout, buyers check a mandatory box confirming acceptance of these Terms (version " + TERMS_VERSION + ") and, for immediate digital products, expressly requesting instant access and acknowledging waiver of the 14-day withdrawal right. The timestamped consent and version are stored on the Stripe session (electronic evidence under Article 1366 of the French Civil Code).",
        "For B2B customers, French VAT or reverse-charge rules (Article 196 of Directive 2006/112/EC or Article 259(1) of the French Tax Code) apply according to location and tax details provided.",
      ],
    },
    {
      h: "4. Right of withdrawal and refunds",
      p: [
        "Immediate digital content on frankhoubre.com (separate from courses on formations.frankhoubre.com / courses.frankhoubre.com which carry their own 30-day guarantee): under Articles L. 221-25 and L. 221-28(13) of the French Consumer Code, by checking the mandatory box on Stripe before paying, you expressly request immediate supply of the digital content and acknowledge losing your 14-day right of withdrawal.",
        "If a technical issue prevents access to purchased content, write to " + E.email + ": we will restore access or issue a full refund.",
        "Where a statutory withdrawal right applies (no valid waiver), you have 14 days to write to " + E.email + " using the model: “To " + E.name + ", " + E.address + ", " + E.email + ". I withdraw from my purchase of [title], ordered on [date]. Name: [name]. Email: [email]. Date: [date].”",
        "Initiating a bank chargeback without contacting support first results in suspension of access while the dispute is reviewed.",
      ],
    },
    {
      h: "5. Legal guarantees (consumers)",
      p: [
        "Consumers benefit from the two-year legal guarantee of conformity for digital content and services (French Consumer Code Art. L. 224-25-1 to L. 224-25-31), including necessary technical updates, plus the two-year hidden-defect warranty (French Civil Code Art. 1641–1649).",
      ],
    },
    {
      h: "6. Artificial intelligence, third-party tools, and technical limits",
      p: [
        "Generative AI models are probabilistic: the same prompt can yield variable, incomplete, imperfect outputs, artifacts, or factual errors (“hallucinations”). Past results shared on our channels or case studies (such as Instagram views or festival selections) reflect individual runs and are never guaranteed.",
        "Third-party AI platforms and models change rapidly (pricing, features, interfaces, APIs, moderation, shutdowns). " + E.name + " controls none of these services and is not liable for their changes or unavailability.",
        "No guarantee of copyrightability or exclusivity is given for fully or partially AI-generated outputs.",
      ],
    },
    {
      h: "7. Intellectual property and third-party clearance",
      p: [
        "All content published or sold on frankhoubre.com (texts, methods, prompts, videos, tools, code, visuals) belongs to " + E.name + " or Frank Houbre. Access to a digital product is personal and non-transferable: reselling, sharing private links, redistribution, scraping, or using content to train AI models is prohibited.",
        "You retain rights to your own creations within third-party tool licence limits. Before publishing or commercially exploiting any AI-assisted work, you are solely responsible for clearing third-party rights (copyright, trademarks, real-person likeness/voice with prior written consent) and complying with applicable AI disclosure/labeling laws (EU AI Act, platform policies).",
        "Original creation commitment: our methods, guides, and tools are intended exclusively for creating original works. " + E.name + " expressly advises against and prohibits any unauthorized reproduction or exploitation of copyrighted works, characters, franchises, universes, trademarks, logos, or real persons' likenesses or voices without prior written authorization.",
        "Indemnification (B2B): any business customer agrees to indemnify and hold " + E.name + " harmless against any third-party claim, action, or judgment (including reasonable defense costs) arising from prompts, source files, generated outputs, or commercial exploitation. Consumers (B2C) remain personally responsible for their own acts and creations as provided by applicable law.",
        "Copyright notices (LCEN Art. 6 / DSA / DMCA): any infringement notice may be sent to " + E.email + " (identity, proof of rights, exact URL, and description of the work); verified infringing content is removed promptly.",
      ],
    },
    {
      h: "8. Obligation of means, liability, and B2C / B2B separation",
      p: [
        E.name + " owes an obligation of means only. No financial, commercial, view-count, audience, client, or festival-award outcome is guaranteed. Nothing on this site is legal, tax, or financial advice.",
        "Consumers (B2C): nothing in these terms removes or reduces a consumer's statutory right to compensation or remedies for breach of our obligations.",
        "Business customers (B2B): consumer-specific rules do not apply. Except for willful misconduct, gross negligence, or personal injury, indirect losses are excluded and total liability is capped at amounts actually paid for the relevant order or engagement over the preceding twelve (12) months. Late B2B payments incur 3× statutory interest plus a €40 fixed recovery fee (Art. L. 441-10 French Commercial Code).",
      ],
    },
    {
      h: "9. Mediation, governing law, and international disputes",
      p: [
        `Please submit complaints in writing first to ${E.email}.`,
        `Consumer mediation (B2C): if unresolved, consumers may refer the dispute free of charge to ${E.mediator.name}, ${E.mediator.address}, phone ${E.mediator.phone}, website: ${E.mediator.url}.`,
        "Governing law: French law. For consumers living outside France (EU, Quebec, UK, US, etc.), this choice never deprives you of mandatory protections under your local law (Rome I Art. 6; Quebec Consumer Protection Act and Art. 3149 C.c.Q.; local laws) or your right to bring claims before your local courts where provided by law.",
        "B2B disputes: exclusive jurisdiction of the courts of Metz, France.",
      ],
    },
  ],
};
