import { COMPANY as C } from './company';

/**
 * Pages légales d'Uptimizz. Chaque page est rendue dans l'application et servie en HTML
 * statique (prérendu au moment du build), avec son titre et sa description.
 * Format du texte : voir Markdown.tsx (un retour à la ligne dans un paragraphe = saut de ligne).
 */
export type LegalPage = {
  path: string;
  title: string;
  description: string;
  updated?: string;
  body: string;
};

const mail = `[${C.email}](mailto:${C.email})`;
const phone = `[${C.phone}](${C.phoneHref})`;

const mentions: LegalPage = {
  path: '/mentions-legales',
  title: 'Mentions légales',
  description:
    'Informations légales du site Uptimizz, édité par DIGITIPS CONSULTING, Abomey-Calavi, Bénin.',
  body: `
## Éditeur du site

Le site uptimizz.com et le service Uptimizz sont édités et exploités par :

**${C.name}**
Entreprise individuelle de droit béninois
Exploitant : ${C.operator}
RCCM : ${C.rccm} — ${C.registry}
IFU : ${C.ifu}
Adresse : ${C.address}, ${C.country}
Téléphone : ${phone}
Adresse électronique : ${mail}

Directeur de la publication : ${C.operator}

## Hébergement

Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.

## Activité

${C.name} exerce une activité de conseil en communication et en marketing et de création de services numériques. Uptimizz est un service d'accompagnement à l'optimisation de profil professionnel LinkedIn, vendu directement aux utilisateurs sous forme de crédits prépayés.

## Propriété intellectuelle

L'ensemble des éléments composant le site et le service — textes, interfaces, identité visuelle, code — est la propriété de ${C.name}, sauf mention contraire. Toute reproduction ou exploitation sans autorisation écrite préalable est interdite.

Les contenus générés pour un utilisateur à partir de ses propres informations lui appartiennent et il peut en faire librement usage.

## Marques citées

LinkedIn est une marque déposée de LinkedIn Corporation. Uptimizz n'est ni affilié à LinkedIn, ni partenaire, ni approuvé par LinkedIn Corporation.

## Contact

Pour toute question relative au site ou au service : ${mail}.
`,
};

const conditions: LegalPage = {
  path: '/conditions',
  title: "Conditions générales d'utilisation et de vente",
  description: "Conditions d'utilisation du service Uptimizz et conditions de vente des crédits.",
  updated: '15 décembre 2026',
  body: `
## 1. Objet et acceptation

Les présentes conditions régissent l'accès au service Uptimizz, accessible à l'adresse uptimizz.com, et la vente des crédits permettant d'en utiliser les fonctionnalités.

Uptimizz est édité et exploité par ${C.name}, entreprise individuelle immatriculée au Registre du Commerce et du Crédit Mobilier de Cotonou sous le numéro ${C.rccm}, dont l'établissement principal est situé ${C.address}, ${C.country} (ci-après « ${C.name} », « nous »).

La création d'un compte vaut acceptation pleine et entière des présentes conditions. Si vous n'en acceptez pas les termes, vous ne devez pas utiliser le service.

## 2. Description du service

Uptimizz est un service en ligne qui aide un professionnel à améliorer sa présence sur LinkedIn. Il propose notamment :

- un audit du profil, avec un score global et par section ;
- des propositions de réécriture du titre, du résumé, des expériences et des compétences ;
- une stratégie de contenu et un plan éditorial ;
- la rédaction de publications et la génération de visuels associés ;
- l'identification de contacts pertinents et la rédaction de messages d'approche ;
- un suivi des contacts et des relances.

Le service fonctionne à partir des informations que l'utilisateur fournit lui-même, par import du PDF de son profil LinkedIn ou par saisie directe.

**Uptimizz ne demande jamais le mot de passe LinkedIn de l'utilisateur, ne se connecte pas à son compte LinkedIn et ne publie rien en son nom.** L'utilisateur reste seul maître de son compte LinkedIn et de ce qu'il y publie.

## 3. Nature du service et absence de garantie de résultat

Uptimizz est un outil d'aide à la rédaction et à l'organisation. Il fournit des analyses, des propositions de texte et des suggestions de méthode.

**Uptimizz ne garantit aucun résultat professionnel ou commercial.** L'obtention d'un emploi, d'un entretien, d'un client, d'une mission, d'une visibilité accrue ou de tout autre résultat dépend de facteurs extérieurs au service, notamment du marché, du parcours de l'utilisateur et de la manière dont il met en œuvre les recommandations. Aucune promesse de revenu ni d'embauche n'est faite ni ne doit être déduite de l'usage du service.

Certaines fonctionnalités reposent sur des modèles d'intelligence artificielle. Les contenus produits sont des propositions qu'il appartient à l'utilisateur de relire, de vérifier et d'adapter avant toute utilisation publique.

## 4. Compte utilisateur

L'accès au service suppose la création d'un compte. L'utilisateur s'engage à fournir des informations exactes et à les tenir à jour. Il est responsable de la confidentialité de ses identifiants et de toute activité effectuée depuis son compte.

L'utilisateur doit être âgé d'au moins 18 ans, ou disposer de l'autorisation de son représentant légal.

Un compte est personnel. Il ne peut être partagé, cédé ou revendu.

## 5. Crédits : fonctionnement

L'utilisation du service repose sur des crédits prépayés. Il n'existe aucun abonnement et aucun prélèvement automatique ou récurrent.

- Chaque action consommant des ressources (audit, réécriture, rédaction d'un post, génération d'une image, message d'approche) débite un nombre de crédits défini et affiché avant lancement de l'action.
- **Un crédit n'est débité que si l'action aboutit.** Si une action échoue pour une raison technique, les crédits correspondants sont automatiquement restitués sur le compte.
- Les crédits achetés sont valables sans limite de durée tant que le compte reste actif.
- Les crédits n'ont pas de valeur monétaire hors du service. Ils ne peuvent être ni cédés, ni transférés entre comptes, ni convertis en espèces hors des cas de remboursement prévus à l'article 7 et dans la politique de remboursement.

## 6. Prix, commande et paiement

Les prix des packs de crédits sont affichés sur la page tarifs du site, en francs CFA (XOF). Une conversion indicative en euros est proposée à titre informatif ; la transaction est effectuée en francs CFA.

Au jour de la mise à jour des présentes :

| Pack | Prix | Crédits |
|---|---|---|
| Découverte | 1 500 F CFA | 10 crédits |
| Essentiel | 3 500 F CFA | 30 crédits |
| Pro | 7 000 F CFA | 80 crédits |

Les prix peuvent évoluer. Le prix applicable est celui affiché au moment de la commande.

Le paiement s'effectue par mobile money, via un prestataire de services de paiement agréé. ${C.name} ne collecte ni ne conserve les codes, codes PIN ou identifiants de paiement de l'utilisateur : ces données sont traitées directement par le prestataire.

La commande est ferme dès confirmation du paiement par le prestataire. Un récapitulatif est adressé à l'utilisateur par voie électronique.

## 7. Livraison et remboursement

Les crédits sont crédités sur le compte de l'utilisateur immédiatement après confirmation du paiement, et en tout état de cause dans un délai maximal de vingt-quatre (24) heures.

Les conditions de remboursement sont détaillées dans la [politique de remboursement et de livraison](/remboursement), qui fait partie intégrante des présentes conditions.

## 8. Obligations de l'utilisateur

L'utilisateur s'engage à :

- fournir des informations exactes le concernant ;
- n'utiliser le service que pour son propre profil professionnel ou celui d'une personne qui l'a mandaté ;
- relire et valider tout contenu avant publication ;
- respecter les conditions d'utilisation des plateformes tierces sur lesquelles il publie, notamment celles de LinkedIn ;
- ne pas utiliser le service pour diffuser des contenus illicites, trompeurs, diffamatoires, haineux, ou portant atteinte aux droits de tiers ;
- ne pas tenter de contourner les limitations techniques du service, d'en extraire le code ou d'y introduire un programme malveillant.

## 9. Suspension et résiliation

${C.name} peut suspendre ou fermer un compte en cas de manquement grave aux présentes conditions, notamment en cas d'usage frauduleux ou illicite du service. Dans cette hypothèse, les crédits non consommés ne sont pas remboursés.

L'utilisateur peut à tout moment demander la fermeture de son compte en écrivant à ${mail}. Les crédits non consommés peuvent faire l'objet d'un remboursement dans les conditions prévues par la politique de remboursement.

## 10. Responsabilité

${C.name} met en œuvre les moyens raisonnables pour assurer la disponibilité et le bon fonctionnement du service, sans garantir une disponibilité ininterrompue.

La responsabilité de ${C.name} ne saurait être engagée pour les conséquences de l'utilisation, par l'utilisateur, des contenus produits par le service, ni pour les décisions prises par des tiers (recruteurs, clients, plateformes) à la suite de cette utilisation.

En tout état de cause, la responsabilité de ${C.name} est limitée au montant des sommes effectivement versées par l'utilisateur au cours des six (6) mois précédant le fait générateur.

## 11. Données personnelles

Le traitement des données personnelles est décrit dans la [politique de confidentialité](/confidentialite).

## 12. Modification des conditions

Les présentes conditions peuvent être modifiées. Les utilisateurs sont informés de toute modification substantielle par voie électronique ou par un avis sur le site, au moins trente (30) jours avant son entrée en vigueur. Les conditions applicables à une commande sont celles en vigueur au jour de cette commande.

## 13. Droit applicable et règlement des litiges

Les présentes conditions sont régies par le droit de la République du Bénin.

En cas de différend, l'utilisateur est invité à contacter ${C.name} à l'adresse ${mail} afin de rechercher une solution amiable. À défaut d'accord dans un délai de trente (30) jours, le litige sera porté devant les juridictions compétentes de Cotonou.
`,
};

const remboursement: LegalPage = {
  path: '/remboursement',
  title: 'Politique de remboursement et de livraison',
  description: 'Délais de livraison des crédits Uptimizz et conditions de remboursement.',
  updated: '5 décembre 2026',
  body: `
## Livraison

Uptimizz est un service entièrement numérique. Aucun bien physique n'est expédié.

Après confirmation du paiement par le prestataire mobile money, les crédits achetés sont ajoutés au compte de l'utilisateur **immédiatement**, et au plus tard dans un délai de vingt-quatre (24) heures.

L'utilisateur accède à ses crédits en se connectant à son compte sur uptimizz.com. Un récapitulatif de commande lui est adressé par voie électronique.

## Si les crédits n'apparaissent pas

Si le paiement a été débité mais que les crédits n'apparaissent pas sur le compte après vingt-quatre (24) heures, l'utilisateur écrit à ${mail} en indiquant la date, le montant et le numéro mobile money utilisé.

Nous vérifions la transaction et, selon le cas :

- créditons le compte du nombre de crédits dû ; ou
- remboursons intégralement la somme versée.

Dans les deux cas, le traitement intervient dans un délai maximal de sept (7) jours ouvrés à compter de la réception de la demande.

## Action échouée

Si une action lancée depuis le service échoue pour une raison technique, les crédits correspondants sont **automatiquement restitués** sur le compte. Aucune démarche n'est nécessaire.

Si une restitution automatique n'a pas eu lieu, l'utilisateur le signale à ${mail} : les crédits sont recrédités après vérification, sous trois (3) jours ouvrés.

## Remboursement des crédits non consommés

L'utilisateur peut demander le remboursement de ses crédits non consommés dans un délai de **quatorze (14) jours** à compter de la date d'achat du pack concerné.

- Si **aucun crédit** du pack n'a été consommé, le remboursement est **intégral**.
- Si une partie des crédits a été consommée, le remboursement porte sur les crédits restants, au prorata du prix payé pour le pack.

Les crédits déjà consommés correspondent à un service numérique exécuté : ils ne sont pas remboursables. Au-delà de quatorze (14) jours, les crédits non consommés restent utilisables sans limite de durée, mais ne sont plus remboursables.

## Comment demander un remboursement

Écrire à ${mail} avec :

- l'adresse électronique du compte ;
- la date et le montant de l'achat ;
- le numéro mobile money utilisé pour le paiement ;
- le motif de la demande.

Nous accusons réception sous deux (2) jours ouvrés et traitons la demande dans un délai maximal de sept (7) jours ouvrés.

Le remboursement est effectué par le même moyen de paiement que celui utilisé lors de l'achat, sur le même numéro mobile money. Les éventuels frais prélevés par l'opérateur mobile money ne sont pas remboursables.

## Contestation d'un paiement

En cas de paiement contesté, de double débit ou de transaction non reconnue, l'utilisateur contacte ${mail}. Nous répondons à toute demande relative à une fraude présumée dans un délai d'**un (1) jour ouvré**.

## Nous contacter

${mail} · ${phone}
${C.name} — ${C.address}, Bénin
`,
};

const confidentialite: LegalPage = {
  path: '/confidentialite',
  title: 'Politique de confidentialité',
  description: 'Comment Uptimizz collecte, utilise et protège vos données personnelles.',
  updated: '5 décembre 2026',
  body: `
## Responsable du traitement

${C.name}, entreprise individuelle immatriculée au RCCM de Cotonou sous le numéro ${C.rccm}, ${C.address}, ${C.country}, est responsable du traitement des données personnelles collectées dans le cadre du service Uptimizz.

Contact pour toute question relative aux données : ${mail}.

## Données collectées

**Données de compte** — adresse électronique, nom, mot de passe (stocké sous forme chiffrée, jamais en clair).

**Données de profil professionnel** — les informations que l'utilisateur importe ou saisit lui-même : titre, résumé, expériences, formations, compétences, et, le cas échéant, le contenu du PDF de son profil LinkedIn.

**Données d'usage** — actions réalisées dans le service, crédits consommés, historique des contenus générés, suivi des contacts saisis par l'utilisateur.

**Données de transaction** — date, montant et référence des achats de crédits. **Nous ne collectons ni ne conservons aucun code PIN, mot de passe mobile money ou identifiant de paiement.** Ces éléments sont traités directement par le prestataire de paiement.

**Données techniques** — adresse IP, type de navigateur, pages consultées, à des fins de sécurité et de mesure d'audience.

Nous ne demandons jamais le mot de passe LinkedIn de l'utilisateur et ne nous connectons pas à son compte LinkedIn.

## Finalités

Les données sont utilisées pour :

- créer et gérer le compte utilisateur ;
- fournir les fonctionnalités du service (audit, réécritures, contenus, prospection) ;
- traiter les achats de crédits et les demandes de remboursement ;
- répondre aux demandes d'assistance ;
- assurer la sécurité du service et prévenir la fraude ;
- respecter les obligations légales, comptables et fiscales applicables.

## Traitement par intelligence artificielle

Certaines fonctionnalités font appel à des modèles d'intelligence artificielle fournis par des prestataires tiers. Les informations de profil nécessaires à l'action demandée leur sont transmises pour générer le résultat.

Ces prestataires peuvent être situés hors de la République du Bénin. Nous retenons des prestataires offrant des garanties contractuelles appropriées en matière de protection des données et, lorsque l'option existe, nous choisissons les modalités excluant la réutilisation des données transmises pour l'entraînement de leurs modèles.

L'utilisateur ne doit pas transmettre au service des informations sensibles ou confidentielles qui ne seraient pas nécessaires à l'optimisation de son profil professionnel.

## Destinataires

Les données ne sont ni vendues, ni louées, ni échangées.

Elles peuvent être communiquées à :

- nos prestataires techniques (hébergement, base de données, envoi d'e-mails, fournisseurs de modèles d'intelligence artificielle), dans la seule mesure nécessaire à l'exécution du service ;
- notre prestataire de services de paiement, pour le traitement des transactions ;
- les autorités compétentes, lorsque la loi l'exige.

## Durée de conservation

- Données de compte et de profil : pendant toute la durée de vie du compte, puis **douze (12) mois** après sa fermeture.
- Contenus générés : pendant toute la durée de vie du compte.
- Données de transaction : **dix (10) ans**, conformément aux obligations comptables et fiscales applicables.
- Données techniques : **douze (12) mois**.

## Sécurité

Les données sont transmises via des connexions chiffrées (HTTPS) et stockées sur une infrastructure sécurisée, avec un accès restreint aux seules personnes qui en ont besoin. Les mots de passe sont stockés sous forme de condensats non réversibles.

## Droits des utilisateurs

Conformément au Code du numérique en République du Bénin, l'utilisateur dispose d'un droit d'accès, de rectification, d'effacement, d'opposition et de portabilité de ses données.

Ces droits s'exercent en écrivant à ${mail}. Nous répondons dans un délai maximal de trente (30) jours.

L'utilisateur peut également supprimer son compte depuis son espace personnel, ou en faire la demande à la même adresse.

En cas de difficulté, l'utilisateur peut saisir l'Autorité de Protection des Données à caractère Personnel (APDP) de la République du Bénin.

## Cookies

Le site utilise des cookies strictement nécessaires à son fonctionnement (session, authentification, sécurité) et, le cas échéant, des cookies de mesure d'audience. Les cookies non essentiels ne sont déposés qu'après consentement, révocable à tout moment depuis les paramètres du navigateur.

## Modification

La présente politique peut être mise à jour. Toute modification substantielle est portée à la connaissance des utilisateurs par voie électronique ou par un avis sur le site.
`,
};

const contact: LegalPage = {
  path: '/contact',
  title: 'Contact',
  description: "Contacter l'équipe Uptimizz — support, facturation, questions.",
  body: `
## Nous écrire

Nous répondons à toute demande sous **deux (2) jours ouvrés**. Les demandes relatives à un paiement contesté ou à une fraude présumée sont traitées sous **un (1) jour ouvré**.

**Adresse électronique**
${mail}
Support, questions sur le service, facturation, remboursement, données personnelles.

**Téléphone**
${phone}
Du lundi au vendredi, de 9h à 18h (UTC+1)

## Adresse

**${C.name}**
${C.addressLines.join('\n')}
${C.country}

RCCM : ${C.rccm} · IFU : ${C.ifu}
`,
};

/** Page servie (en statique, avec le code 404) pour une adresse qui n'existe pas. */
export const NOT_FOUND_PAGE: LegalPage = {
  path: '/404',
  title: 'Page introuvable',
  description: "Cette page n'existe pas ou n'existe plus.",
  body: `
Cette page n'existe pas ou n'existe plus. Vérifie l'adresse, ou repars de la page d'accueil.

[Revenir à la page d'accueil](/) · [Nous contacter](/contact)
`,
};

export const LEGAL_PAGES: LegalPage[] = [
  mentions,
  conditions,
  remboursement,
  confidentialite,
  contact,
];

export const LEGAL_LINKS = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Conditions générales', href: '/conditions' },
  { label: 'Remboursement et livraison', href: '/remboursement' },
  { label: 'Confidentialité', href: '/confidentialite' },
  { label: 'Contact', href: '/contact' },
];
