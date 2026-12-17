# Muséum de Valbrune : site vitrine

Projet de formation réalisé en plusieurs étapes : intégration du site vitrine du Muséum de Valbrune, puis ajout de fonctionnalités interactives et dynamisation du contenu.

## Auteur

- Nom et prénom : Mendes Farias Hugo    
- Formation (DWWM / CDA) : DWWM
- Dates des projets : 
    - Projet 1 : du 9 au 20 novembre 2026 
    - Projet 2 : du 8 décembre au 25 décembre 2026

## Projet 2 : Interactivité et dynamisation du site

### Palier atteint

- [X] Palier 1 : Socle
- [X] Palier 2 : Standard
- [ ] Palier 3 : Avancé

### Dépôt GitHub

- Adresse du dépôt : https://github.com/hugomendes-dev/museum-valbrune

### Tags du vendredi

|       Tag       |    Date    | État du projet à cette date |
|-----------------|------------|-----------------------------|
| p2-semaine-1    | 11/12/2026 | Palier 1 : Socle terminé    |
| p2-semaine-2    |            |                             |
| p2-semaine-3    |            |                             |

### Choix technique : Sass ou Tailwind

- J'ai choisi la voie A : Bootstrap + Sass.

- J'ai déjà utilisé Bootstrap pendant le Projet 1, donc je préfère continuer avec cet outil que je connais déjà. Je souhaite découvrir Sass pour mieux organiser mon CSS et éviter d'avoir un fichier trop difficile à gérer.

- Contrairement au Projet 1, Bootstrap sera désormais installé directement dans mon projet avec npm, puis intégré à Sass. Cela me permettra de compiler Bootstrap et mes propres styles dans un seul fichier CSS.

### Versions utilisées

Versions vérifiées le 17/12/2026.

| Outil | Version | Justification |
|---|---|---|
| Node.js | 26.15.0 | J'utilise la version 26.15.0, qui est une version LTS (Long Term Support). Elle bénéficie d'un suivi à long terme et de mises à jour de sécurité. |
| npm | 11.21.3 | Je conserve la version fournie avec Node.js 26.15.0. Même si npm 12 est disponible, je préfère garder l'environnement fourni plutôt que de mettre à jour npm séparément sans nécessité pour le projet. |
| Bootstrap | 5.3.9 | Le dossier technique demande d'utiliser la branche 5.3 de Bootstrap, sans version alpha ou bêta. La version 5.3.9 respecte cette consigne. |
| Sass | 1.109.0 | Je conserve cette version car Sass 2.1.0 provoque une erreur de compilation avec Bootstrap 5.3.9. La version 1.109.0 permet donc de compiler correctement Bootstrap sans rencontrer ce problème. Le dossier technique indique que ses exemples ont été vérifiés avec Sass 1.108. |

Résultat de la commande npm list --depth=0 :

```text
museum-valbrune@1.0.0
├── bootstrap@5.3.9
└── sass@1.109.0
```

Sources :

- Node.js : https://nodejs.org/
- npm : https://www.npmjs.com/package/npm
- Bootstrap : https://www.npmjs.com/package/bootstrap
- Sass : https://www.npmjs.com/package/sass
- Dossier technique Projet 2 : page 2 (versions) et page 7 (voie A).

### Scripts npm

| Script | Fonction |
|---|---|
| npm run build:css | Compile les fichiers Sass en CSS une seule fois et génère assets/css/main.css. |
| npm run watch:css | Surveille les fichiers Sass et recompile automatiquement le CSS à chaque modification.

### Lancer le projet

1. Ouvrir le dossier museum-valbrune dans VS Code.
2. Installer l'extension Live Server si elle n'est pas déjà installée.
3. Ouvrir un fichier .html, puis cliquer sur « Go Live » en bas à droite de VS Code.

### Questions posées au client et réponses obtenues

| Date | Question | Réponse |
|---|---|---|
| 09/12/26 | **R10 : Charte éditoriale**<br>Je n'ai pas trouvé la charte éditoriale dans les documents. Pouvez-vous me la transmettre pour les messages d'erreur des formulaires de contact et de la lettre d'information ?<br>Sinon, pouvez-vous me donner les messages à afficher pour :<br>- Nom non renseigné.<br>- E-mail vide ou invalide.<br>- Message vide ou trop court.<br>- Consentement non coché.<br>- E-mail de la lettre d'information vide ou invalide. | **Réponse :**<br>- elle n'existe pas encore :<br>- « Ce champ est obligatoire. »<br>- « Saisissez une adresse e-mail valide, par exemple nom@domaine.fr »<br>- « Votre message dépasse la longueur autorisée. »<br>- « Merci d'accepter l'utilisation de vos données pour envoyer le formulaire. » |
| 09/12/26 | **R11 : Longueur du message**<br>Pouvez-vous me communiquer le nombre maximum de caractères autorisés pour le message ? | **Réponse :** « 800 » |
| 09/12/26 | **R12 : Ordre des expositions temporaires**<br>Vous indiquez que les expositions temporaires doivent suivre « l'ordre habituel du Muséum ». Quel ordre souhaitez-vous ?<br>- Date de début : plus ancienne ou plus récente en premier.<br>- Date de fin : plus ancienne ou plus récente en premier.<br>- Ordre alphabétique.<br>- Ordre défini par le Muséum. | **Réponse :** « celle qui se termine le plus tôt en premier » |
| 09/12/26 | **Nocturnes : Indicateur d'ouverture**<br>Le bandeau annonce une nocturne gratuite chaque premier jeudi du mois jusqu'à 21 h, mais le fichier horaires.json indique une fermeture à 18 h le jeudi.<br>Quelle information dois-je prendre en compte ?<br>- Suivre uniquement le JSON.<br>- Prendre en compte les nocturnes jusqu'à 21 h. Si oui, quelle est l'heure de la dernière entrée ?<br>- Le bandeau n'est-il plus à jour ? | **Réponse :** « c'est une exception le premier jeudi du mois »<br><br>Le client n'a pas précisé l'heure de la dernière entrée. J'ai donc appliqué la règle générale du fichier horaires.json : dernière entrée 45 minutes avant la fermeture, soit 20 h 15. |
| 09/12/26 | **Confirmation de la lettre d'information**<br>Sur la planche 1, le message de confirmation est indiqué entre crochets. Pouvez-vous me communiquer le texte exact à afficher après l'inscription ? | **Réponse :** « le même que pour le contact » |

**Remarque :** Le client a demandé d'utiliser le même message de confirmation que pour le formulaire de contact. J'ai remarqué que ce message parle de « message préparé », ce qui ne correspond pas exactement à une inscription à la lettre d'information. J'ai néanmoins conservé le texte demandé par le client.

**Remarque :** Le client a seulement précisé l'ordre des expositions temporaires dans sa réponse R12. Il n'a pas indiqué où placer les expositions permanentes. J'ai donc choisi d'afficher les temporaires en premier, en commençant par celle qui se termine le plus tôt, puis les permanentes. Je trouve cela plus utile pour les visiteurs, car les expositions temporaires peuvent bientôt disparaître.

### Difficultés rencontrées et solutions trouvées

- Le compteur de caractères ne revenait pas à zéro après l'envoi du formulaire, même si les champs étaient réinitialisés. Solution : rappeler la fonction de mise à jour du compteur juste après formulaire.reset(), car la réinitialisation ne déclenche pas l'événement input.

- Une accolade manquante dans un fichier JavaScript empêchait le module de se charger. Solution : vérifier la structure du code et s'assurer que chaque bloc est correctement fermé.

- J'avais placé des lignes de test directement dans validation.js. Solution : utiliser la Console du navigateur pour effectuer les tests ponctuels, sans modifier le fichier de validation.

- Le cadre du message de succès apparaissait vide dès le chargement de la page. Solution : ne pas prévoir d'encadré dans le HTML au chargement. C'est JavaScript qui ajoute la classe d'affichage du message au moment où le formulaire est validé avec succès.

- L'indicateur d'ouverture devait gérer correctement les heures limites : à 10 h, le Muséum ouvre ; à 17 h 15, la dernière entrée est encore autorisée ; à 18 h, le Muséum est fermé. Solution : convertir les horaires en minutes pour effectuer les comparaisons et gérer correctement la limite de dernière entrée.

### Sources consultées

- MDN Web Docs : https://developer.mozilla.org/fr/ (documentation JavaScript, méthodes trim() et padStart(), fonction setInterval(), attribut maxLength et autres notions utilisées).
- Documents du projet : sujet, dossier technique, maquettes et fichiers de données, notamment horaires.json.
- Réponses du client aux questions posées le 09/12/2026.

### Déclaration d'usage d'outils d'IA

J'ai utilisé Claude (Anthropic) pendant tout le projet, comme tuteur :

- relecture de mes questions au client
- explications des notions JavaScript sous forme d'indices quand je bloquais
- aide pour comprendre le fonctionnement des modules et corriger les erreurs
- vérification de mon code et des comportements attendus
- préparation de lignes de test pour vérifier les fonctionnalités dans la Console du navigateur
- mise en forme du récapitulatif de mes questions au client à partir de mes propres textes

Pour les fonctionnalités F7 à F10, j'ai beaucoup utilisé l'IA pour avancer dans le projet.

Certaines notions avaient été vues très rapidement en cours et j'avais des difficultés à les comprendre et à les appliquer seul. Même avec des indices et des explications, je me retrouvais parfois bloqué.

Dans ces situations, l'IA m'a fourni directement des réponses et des portions de code que j'ai intégrées dans mon projet. Cela concerne notamment le chargement des données JSON avec fetch, la migration du CSS en Sass, le tri des expositions, les filtres, la création des cartes en JavaScript et la fenêtre modale avec dialog.

J'ai également utilisé l'IA pour corriger des erreurs, comprendre certains problèmes et vérifier le fonctionnement de mes fichiers.

Je reste conscient que certaines parties du code ont été fournies directement par l'IA et que je ne maîtrise pas encore parfaitement toutes les notions utilisées. Je devrai donc reprendre ces fonctionnalités pour mieux les comprendre et être capable de les expliquer et de les modifier seul.

L'IA a donc participé directement à la production d'une partie du code de F7 à F10, et pas uniquement à mon apprentissage.

En dehors de ces cas, le code des modules JavaScript, le HTML, le CSS, les textes du README et les questions posées au client ont été écrits par moi.

### Checklist de recette

| # | Point de contrôle | OK ? | Commentaire |
|---|---|---|---|
| 1 | F1 à F6 : tous les critères d'acceptation vérifiés. | X | Vérifiés avant le tag p2-semaine-1, puis revérifiés le 17/12/2026 après la migration Sass (bandeau, formulaire, lettre d'information, indicateur d'ouverture). |
| 2 | F2 : les neuf cas du tableau de test donnent le texte attendu. | X | Les 9 cas du tableau et le cas de la nocturne donnent le texte attendu. |
| 3 | Aucune erreur dans la console, sur chaque page. | X | 0 erreur sur les 6 pages, à 375, 768 et 1280 px. |
| 4 | Tout fonctionne au clavier ; focus visible et jamais perdu. | X | Filtre (Entrée et Espace), fiche (Échap et bouton « Fermer la fiche »), formulaires et bandeau testés au clavier. Le focus revient sur le bouton « En savoir plus » à la fermeture de la fiche. |
| 5 | Messages et statuts annoncés (régions de statut, aria-invalid, aria-pressed, aria-expanded). | X | role="status" sur l'indicateur d'ouverture, les messages de succès, le compteur de caractères, le chargement et le nombre d'expositions. aria-invalid sur les champs en erreur, aria-pressed sur les boutons du filtre, aria-expanded sur le menu (Bootstrap). |
| 6 | Remarques du client R10 à R15 traitées, questions notées dans le README. | X | R10, R11 et R12 : questions et réponses notées ci-dessus. R13 : concerne l'agenda du palier 3, non réalisé. R14 : le message de remerciement est identique à la maquette. R15 : versions vérifiées le 17/12/2026, voir « Versions utilisées ». |
| 7 | Palier 2 : CSS compilé (voie A ou B), scripts npm build:css et watch:css fonctionnels. | X | Voie A : Bootstrap 5.3.9 compilé avec Sass 1.109.0. Les deux scripts fonctionnent. Plus de lien CDN pour le CSS. |
| 8 | Palier 2 : rendu toujours conforme aux maquettes à 375, 768 et 1280 px. | X | Rendu comparé avant et après la migration Sass sur les 6 pages : identique au projet 1. |
| 9 | F8 à F10 : chargement, erreur, filtre et fiche conformes aux wireframes des états. | X | Message de chargement, message d'erreur testé avec un fichier introuvable (« 0 expositions »), filtre avec compteur, fiche en dialog pleine largeur sur mobile. |
| 10 | Validateur W3C : 0 erreur. | X | 0 erreur et 0 avertissement sur les 6 pages (17/12/2026). |
| 11 | README : voie, versions, scripts, lancement, questions, déclaration IA. | X | Toutes les sections sont présentes. |
| 12 | Tags p2-semaine-1 et p2-semaine-2 présents sur GitHub (git ls-remote --tags origin). |  | p2-semaine-1 présent depuis le 11/12/2026. p2-semaine-2 à poser le 18/12/2026. |

---

## Projet 1 : Intégration HTML5 / Bootstrap

### Palier atteint

- [X] Palier 1 : Socle
- [X] Palier 2 : Standard
- [ ] Palier 3 : Avancé

### Dépôt GitHub

- Adresse du dépôt : https://github.com/hugomendes-dev/museum-valbrune
- Version de Bootstrap utilisée (relevée sur getbootstrap.com le jour du lancement) : 5.3.8

### Tags du vendredi

|     Tag     |   Date   |   État du projet à cette date   |
|-------------|----------|---------------------------------|
| semaine-1   |13/11/2026| Toutes les étapes palier 1 faites |
| semaine-2   |20/11/2026| Toutes les étapes du palier 2 faites |                              
| semaine-3   |          |                                 |

### Lancer le projet


1. Ouvrir le dossier museum-valbrune dans VS Code.
2. Installer l'extension Live Server si elle n'est pas déjà installée.
3. Ouvrir un fichier .html, puis cliquer sur « Go Live » en bas à droite de VS Code.

### Lien de mise en ligne (palier 3)

### Questions posées au client et réponses obtenues

| Date | Question | Réponse |
|---|---|---|
| 09/11/26 | **R2 : Signature de la direction**<br>La signature de la direction figure sur l'organigramme, mais celui-ci n'est fourni nulle part. J'aurais donc besoin de connaître le nom et la fonction de cette personne. Pouvez-vous me les communiquer ? | **Réponse :** « Direction du Muséum » |
| 09/11/26 | **R3 : Tarif famille**<br>Concernant le tarif Famille, la « règle habituelle » n'est écrite nulle part. Pouvez-vous me préciser ce que vous considérez comme une famille ?<br>Combien d'adultes et d'enfants sont inclus dans ce tarif ?<br>Jusqu'à quel âge un enfant peut-il bénéficier de ce tarif ?<br>Quel prix souhaitez-vous afficher ? | **Réponse :**<br>- « 2 adultes et 3 jeunes »<br>- « 12 à 17 ans »<br>- « 20 € » |
| 09/11/26 | **R5 : Bandeau d'information**<br>Je n'ai pas eu connaissance du message que vous avez communiqué oralement lors du lancement du projet. Quel texte souhaitez-vous afficher dans le bandeau d'information ? | **Réponse :** « Nocturne gratuite chaque jeudi premier du mois, jusqu'à 21h » |
| 09/11/26 | **R6 : Plan d'accès**<br>Pour le plan d'accès, j'ai bien le fichier plan-acces.webp. Est-ce que ce fichier suffit ou souhaitez-vous autre chose, comme une carte interactive ? | **Réponse :** « Le plan plan-acces.webp suffit » |
| 09/11/26 | **R7 : Réseaux sociaux**<br>Pour les réseaux sociaux, quand vous dites « mettez les liens là où nous ne sommes pas encore », qu'est-ce que vous voulez dire exactement ? Est-ce un endroit sur le site qui n'a pas encore été créé ou des réseaux sociaux sur lesquels le Muséum n'a pas encore de compte ? Quelle adresse souhaitez-vous que je mette dans le lien ? | **Réponse :** « Le Muséum n'a pas encore de compte : réseaux sociaux affichés en texte, sans lien » |
| 09/11/26 | **R8 : Année de mise en ligne**<br>Quelle année souhaitez-vous retenir pour la mise en ligne ? | **Réponse :** « 2026 » |
| 09/11/26 | **Lien « Agenda » dans la navigation**<br>La page Agenda sera ajoutée plus tard au site. En attendant, que souhaitez-vous faire du lien « Agenda » ? | **Réponse :** « Affiché en texte, mais sans lien » |

### Difficultés rencontrées et solutions trouvées

- Live Server ajoutait "-->" dans la page html : un commentaire du kit contenait </body>, ce qui perturbait le script injecté par Live Server. Solution : modifier ce commentaire.

- Modifications CSS invisibles dans le navigateur : j'oubliais d'enregistrer style.css. Solution : activer l'enregistrement automatique (Auto Save) dans VS Code.

- Pages non conformes à la maquette : j'avais d'abord suivi uniquement les légendes, et il manquait des titres et des pictogrammes. 
Solution : comparer chaque page avec l'image de la maquette, les légendes, les contenus et la charte avant de valider.

- Sections collées à l'intérieur de la section précédente : certaines balises fermantes étaient mal placées. Solution : déplacer les balises fermantes au bon endroit et replier les sections dans VS Code avant de coller du code.

- Liens du sommaire bleus au lieu d'être verts : Bootstrap appliquait sa couleur par défaut aux liens. Solution : modifier les variables CSS de Bootstrap pour utiliser les couleurs du site.

- Titres cachés sous le header fixe après un clic sur un lien du sommaire : le défilement ne tenait pas compte de la hauteur du header. Solution : ajouter scroll-padding-top sur html.

- Croix de fermeture du bandeau d'information mal alignée : le positionnement appliqué par Bootstrap ne respectait pas l'alignement de la grille. Solution : utiliser un container avec Flexbox et retirer la classe alert-dismissible.

- Images des cartes étirées en hauteur : les images ne conservaient pas leurs proportions. Solution : ajouter la classe img-fluid pour adapter automatiquement leur hauteur à leur largeur.

### Sources consultées

- Documentation officielle Bootstrap 5.3 : https://getbootstrap.com/docs/5.3/
- MDN Web Docs : https://developer.mozilla.org/fr/
- Documents du projet : sujet, dossier technique, contenus à intégrer, maquettes, charte graphique.
- Réponses du client aux questions ci-dessus.
- W3C : https://validator.w3.org/
- WAVE : https://wave.webaim.org/

### Déclaration d'usage d'outils d'IA

J'ai utilisé Claude (Anthropic) pendant tout le projet, comme tuteur :

- la lecture et la compréhension des documents du projet
- relecture de mes questions au client 
- explications des notions (grille Bootstrap, accessibilité, Git) sous forme d'indices quand je bloquais 
- QCM pour vérifier ma compréhension 
- vérification de mon code page par page, avec la liste des erreurs à corriger 
- préparation d'une fiche de révision 
- mise en forme de ce README à partir de mes notes

Lors du jour 2, Claude m'a donné pas mal de code pour le bandeau d'information et le bandeau principal. Je me suis rendu compte que ça allait un peu trop loin par rapport aux consignes du projet, et je lui ai fait remarquer. Après ça, on a repris avec une méthode basée sur des indices pour que je puisse faire le code moi-même et comprendre ce que je faisais. Une fois, après plusieurs essais de ma part, il m'a quand même montré une structure HTML pour m'aider à avancer. Je suis capable d'expliquer ce code comme le reste du site.

Lors du jour 5, Claude m'a aussi donné directement les lignes de code corrigées pour régler des erreurs de copier-coller dans les attributs class des pictogrammes, notamment sur les pages Infos pratiques et Accueil. C'était de la correction de mon propre code, mais les lignes m'ont quand même été fournies par l'IA et je les ai recopiées.

Lors des jours 6 à 9, Claude m'a d'abord donné directement certaines variables et propriétés CSS que je ne connaissais pas, notamment --bs-link-color, --bs-btn-focus-shadow-rgb et scroll-padding-top. Nous avons ensuite repris certains points avec une méthode basée sur des indices pour que je comprenne leur fonctionnement et leur utilité. Pour certaines corrections, il m'a également fourni directement des exemples de lignes de code, notamment l'ajout de la classe img-fluid sur les images. J'ai intégré ces modifications dans mon projet et je suis capable d'expliquer leur rôle.

J'ai également utilisé Claude pour vérifier une partie de la checklist directement sur mes fichiers.

En dehors de ces cas, l'IA n'a produit ni le code ni les textes du site : les textes viennent des documents fournis et des réponses du client. Je sais expliquer tout ce que je rends.

### Checklist de recette

| # | Point de contrôle | OK ? | Commentaire |
|---|---|---|---|
| 1 | Toutes les pages du palier visé existent et sont reliées par la navigation. | X | Les 6 pages sont créées : Accueil, Le Muséum, Expositions, Infos pratiques, Contact et Mentions légales. |
| 2 | En-tête et pied de page identiques sur toutes les pages. | X | Même en-tête sur les 6 pages, avec uniquement le lien actif qui change. Les pieds de page sont identiques. |
| 3 | Affichage correct à 375, 768 et 1280 px, sans barre de défilement horizontale. | X | Tests réalisés à 375, 768 et 1280 px. Correction des images des cartes avec la classe img-fluid pour conserver leurs proportions. |
| 4 | Menu replié fonctionnel sous 992 px. | X | Menu burger testé à 768 px, il s'ouvre correctement. |
| 5 | Validateur W3C : 0 erreur sur chaque page. | X | 0 erreur sur les 6 pages. |
| 6 | Un seul h1 par page, hiérarchie des titres respectée. | X | Exactement un h1 sur chacune des 6 pages. Hiérarchie des titres vérifiée. |
| 7 | Couleurs et polices conformes à la planche. | X | Couleurs de la charte et polices Fraunces et Atkinson Hyperlegible intégrées dans le CSS. |
| 8 | Boutons principaux et liens aux bonnes couleurs, y compris au survol. | X | Couleurs personnalisées dans le CSS pour respecter la charte graphique. |
| 9 | Textes intégrés tels que fournis. | X | Textes repris du document Contenus, sans modification. |
| 10 | Chaque image a un attribut alt adapté, ainsi que width et height. | X | Toutes les images ont un attribut alt, width et height adaptés. |
| 11 | Navigation au clavier possible, focus visible, lien d'évitement présent. | X | Navigation au clavier possible, focus visible et lien d'évitement présent. |
| 12 | Chaque champ de formulaire a un label relié. | X | Tous les champs de Contact et de la lettre d'information ont un label relié avec for et id. |
| 13 | Tableaux avec th et scope. | X | Tous les th des deux tableaux ont un attribut scope (col ou row). |
| 14 | Aucune ressource inutile chargée ; aucun attribut style dans le HTML. | X | Bootstrap CSS est utilisé pour la mise en page, les cartes et les boutons. Bootstrap JS est utilisé pour le menu burger, le bandeau d'information et l'accordéon de la FAQ. Aucun attribut style présent dans les 6 pages HTML. |
| 15 | Remarques du client (sujet § 5.5) toutes traitées, questions notées dans le README. | X | Les 9 remarques du client (R1 à R9) ont été traitées. Les questions et les réponses sont notées dans le README. |
| 16 | Commits réguliers poussés sur GitHub ; tags semaine-1 et semaine-2 présents (git ls-remote --tags origin). | X | Tag semaine-1 présent depuis le 13/11. Tag semaine-2 présent depuis le 20/11. |
| 17 | README complet. | X | Complet. |