# Présentation du 3 décembre : affiche et démonstration

- **Où et quand :** Atrium Hydro-Québec, 15 h 30 à 18 h 30.
- **Format :** babillard de 72 po × 48 po, 4 juges, 5 à 10 minutes par équipe.
- **Grille orale (15 points) :** clarté 4, arguments 3, usage de l'affiche 3, appréciation globale 5.

## Message en une phrase

**Fidélia dit à une petite équipe qui relancer, remercier ou solliciter en premier, et ne garde l'IA que là où elle fait mieux que la méthode habituelle.**

Vocabulaire à l'oral (zéro jargon) :

| Ne pas dire | Dire |
|---|---|
| AUC-PR | précision pour trouver les bons donateurs |
| règle RFM | méthode habituelle (dernier don, fréquence, montant) |
| R1 et R2 | nos deux conditions pour utiliser le modèle |
| gradient boosting, régression logistique | modèle qui apprend des dons passés |
| IC à 95 %, bootstrap, Brier | seulement si un juge demande : fiche technique (`docs/affiche/Fiche-technique.pdf`) |

## Affiche : structure (paysage, 5 blocs, 220 mots, un seul message)

**Message unique de l'affiche :** *L'IA n'est utilisée que là où elle gagne : 3 modèles sur 4.* Notre différence : l'IA seulement si elle fait 2 fois mieux que le hasard **et** mieux que la méthode habituelle. Le 3 sur 4 vaut pour nos donateurs fictifs ; la réactivation reste « à l'essai », car elle n'a pas fait ses preuves sur de vrais donateurs.

**Modèles à suivre :** les exemples du cours, surtout `files/Poster_Exemple 2.pdf` : peu de blocs, gros visuels, beaucoup d'air. Fichier final : `docs/affiche/Affiche-Fidelia.pdf` (48 × 36 po paysage). Source : `docs/affiche/affiche.html` ; aperçu : `docs/affiche/apercu.png`. Régénérer chiffres, graphique, captures recadrées, QR code et PDF depuis `reports/` : `python3 docs/affiche/build_affiche.py` (QR : `pip install segno`, sinon `qr.svg` est réutilisé). Le script affiche le nombre de mots (cible : 150 à 220 ; texte des graphiques non compté).

**Règles :** 5 blocs au plus, aucun paragraphe de plus de 2 lignes, titre ≥ 160 px, chiffres clés ≥ 200 px, texte ≥ 44 px (page de 4608 × 3456 px). Deux couleurs (vert, or) et un neutre ; orange seulement pour « méthode habituelle gardée ».

**Bandeau :** *Fidélia* ; *Qui relancer, remercier ou solliciter ? L'IA répond aux petits OBNL.* ; les 4 noms, HEC Montréal, TECH 60711. Un seul chiffre : *43,3 %* des donateurs seulement redonnent l'année suivante (FEP 2025 : données 2025, rapport AFP et GivingTuesday publié en 2026).

**Colonne gauche, 1 · Avant :** Sophie débordée. « J'ai 2 heures par semaine pour 4 000 donateurs. Par qui je commence ? »

**Colonne centre, 2 · Avec Fidélia :** 4 étapes (historique des dons → l'IA classe et explique → l'équipe valide → courriel personnalisé), puis la fiche d'un donateur à relancer, en grand, avec le badge rouge **Démo 1** : risque de 35 %, « Relancer (risque d'arrêt) », dons espérés 63 $, et les 3 raisons (dernier don il y a 101 jours, 3 paiements échoués sur 90 jours, donne moins qu'il y a un an). Captures : `fiche-risque.png` et `fiche-raisons.png` (donateur fictif Olivier Gauthier), recadrées en `*-affiche.png`.

**Colonne droite, 3 · Résultat :** titre *L'IA n'est utilisée que là où elle gagne : 3 modèles sur 4* et la règle (battre nettement la méthode habituelle **et** faire 2 fois mieux que le hasard). Petit graphique à 4 barres (précision du modèle ÷ méthode habituelle) : Relancer ×2,7, Proposer le mensuel ×2,6, Réactiver ×3,1 « (à l'essai) » en vert (IA utilisée) ; Solliciter plus ×1,2 en orange (méthode habituelle gardée). Sous les barres : « ×2,7 = 2,7 fois mieux que la méthode habituelle (donateurs fictifs) ». Une ligne sur les 18 824 vrais donateurs : « l'IA repère qui dépassera son dernier don ; réactiver n'est pas encore prouvé (« à l'essai ») ». Puis *×3* avec le badge **Démo 2** : « de dons menacés visés, même effort ; liste Relancer, 300 contacts, donateurs fictifs, contre la méthode habituelle » (`reports/impact-42.json`, bloc app, Relancer à 300 contacts : ×3,13). Ce chiffre ne dépend pas de l'effet supposé des courriels. Enfin les garde-fous avec le badge **Démo 3** : un humain valide chaque envoi, Loi 25 (droit de refuser le profilage, prévu en V1, pas dans le prototype), au plus 1 courriel par 30 jours.

**Pied :** coûts (30 à 33 k$ pour la V1 en 2 mois et le pilote, réserve comprise, puis ≈ 28 k$/an), revenus (99 $/mois, rentable vers 35 clients ; concurrents dès 125 $/mois chez Bloomerang), feuille de route, grand QR « Essayez la démo », une ligne de sources.

**Fiche technique (à poser sur la table) :** `docs/affiche/Fiche-technique.pdf`, 1 page lettre, source `fiche-technique.html`, régénérée par le même script. Elle reprend tout ce qui a quitté l'affiche : canevas d'IA (4 cases), nos deux conditions (R1, R2) avec AUC-PR et intervalles, graphique « L'IA fait-elle mieux ? » (×2,7, ×2,6, ×3,1 « utilisé, à l'essai », ×1,2), ciblage (liste Relancer ×3,1 avec 300 contacts et ×6,1 avec 100, quel que soit l'effet ; les 4 listes ×3 et ×4,8 si l'effet supposé se vérifie ; ×3,3 et ×4,9 contre le hasard), 41 % des dons à risque avec 10 % des mensuels (méthode habituelle : 7 %), robustesse 15 sur 20, KDD 98 (réactivation : pas encore validée ; don plus élevé : R1 et R2 remplies, AUC-PR 0,040 contre 0,0186, 2,2 fois mieux), équité (ratio 1,80, IC 1,51 à 2,10), garde-fous, limites, rentabilité (33 à 36 clients, V1 30 000 à 33 000 $), références (mêmes formes que le rapport).

## Démonstration : script de 5 minutes avec la visite guidée

Dans l'application, cliquer sur **« Visite guidée »** (barre de gauche). Un écran d'accueil s'ouvre, puis 8 étapes et un écran de fin (même ordre que `src/components/tour/GuidedTour.tsx`). À chaque étape, la zone utile s'éclaire, le reste de l'écran s'assombrit et la bulle s'accroche à côté. Avancer avec « Suivant » ou la flèche droite du clavier (← pour revenir, Échap pour quitter). Les badges rouges **Démo 1**, **Démo 2** et **Démo 3** de l'affiche marquent les trois moments forts.

0. **(20 s) Écran d'accueil.** *Affiche : bandeau (43,3 %) et bloc 1 (Sophie).* Le 43,3 % monte à l'écran. « Moins d'un donateur sur deux redonne l'année suivante. Or aller chercher un dollar chez un donateur fidèle coûte jusqu'à 7 fois moins cher que chez un nouveau (Johnson, 2023). Fidélia dit à une petite équipe par qui commencer, et n'utilise l'IA que là où elle bat la méthode habituelle. » Cliquer sur « Commencer la visite ».
1. **(25 s) Étape 1 : tout, d'un coup d'œil.** *Affiche : bloc 1, Sophie et ses 4 000 donateurs.* Les 4 chiffres du haut s'éclairent. « 4 000 donateurs. En rouge, 8 406 $ de dons mensuels qui risquent de s'arrêter. En vert foncé, ce qu'une campagne de 300 contacts peut récupérer. »
2. **(40 s) Étape 2 : Fidélia fait-il mieux ?** *Affiche : graphique à 4 barres du bloc 3.* « On compare toujours à la méthode habituelle des organismes : trier par dernier don, fréquence et montant. Pour repérer ceux qui vont arrêter, Fidélia trouve 2,7 fois plus de vrais cas. Il gagne sur 3 listes sur 4. Sur la hausse du don, il ne fait pas mieux : il ne fait pas semblant, il garde le tri simple. C'est notre règle : l'IA seulement là où elle gagne. »
3. **(25 s) Étape 3 : qui contacter cette semaine.** *Affiche : bloc 2, les 4 étapes.* « Une liste par action. Chaque donateur est classé par dollars à gagner : on commence en haut. »
4. **(50 s) Étape 4 : pourquoi ce donateur ?** *Affiche : badge **Démo 1**, la fiche.* La fiche d'Olivier Gauthier s'ouvre seule : risque de 35 %, dernier don il y a 101 jours, 3 paiements échoués sur 90 jours (barres rouges de l'historique). « Le modèle explique sa décision en mots simples. Vous décidez : un clic prépare le courriel. » (Si on a importé un autre fichier, la visite ouvre un autre donateur ; « Remettre la démo à zéro », page Données, revient à la démo.)
5. **(50 s) Étape 5 : combien ça rapporte.** *Affiche : badge **Démo 2**, le ×3.* Le curseur et l'encadré vert foncé s'éclairent. Glisser « Donateurs contactés » de 300 à 100. « Même effort, plus de dons sauvés. Pour la liste Relancer, 3,1 fois plus de dons menacés visés que la méthode habituelle, quel que soit l'effet des courriels : c'est le ×3 de l'affiche. Avec 100 contacts, 6,1 fois. Le total en dollars suppose un effet des courriels, réglable ici ; les donateurs mis de côté le mesureront. » Chiffres identiques à `reports/impact-42.json` (bloc app), vérifiés par `npm run check:browser`.
6. **(40 s) Étape 6 : le vrai modèle, en direct.** *Affiche : bloc 3 ; détail sur la fiche technique.* Le bloc « Essayez vous-même » s'éclaire. Baisser « Courriels ouverts » vers 10 %, monter « Paiements échoués » à 3 et « Dernier don » à 100 jours : le risque passe de 1 % à environ 26 % et les trois raisons s'affichent. « Le modèle a appris des dons passés et tourne ici, dans le navigateur. Il réagit tout de suite et dit pourquoi. »
7. **(40 s) Étape 7 : vérifié sur une vraie base de données.** *Affiche : ligne KDD 98 du bloc 3.* L'onglet Données réelles s'ouvre. « Pas seulement sur nos donateurs fictifs. Même méthode, testée sur une base publique de 95 412 vrais donateurs (KDD Cup 1998). Avec le même budget, 51 % de profit en plus que le tri habituel. Et pour repérer qui donnera plus que son dernier don, 2,2 fois mieux. La réactivation, elle, n'est pas encore prouvée sur de vrais donateurs : elle reste à l'essai, et nous le disons. »
8. **(40 s) Étape 8 : rien ne part sans un humain.** *Affiche : badge **Démo 3**, les garde-fous.* « Le courriel parle de la carte expirée, sans montant inventé. Je relis, j'approuve, j'envoie. Rien ne part sans un humain. Environ 10 % des donateurs sont mis de côté pour mesurer si les courriels rapportent vraiment. »
9. **(15 s) Écran de fin.** « Simple, mesurable, responsable. Un humain décide toujours. » Cliquer sur « Explorer Fidélia » pour répondre aux questions dans l'application.

Si un juge demande l'équité : « Pour proposer le don mensuel, le modèle choisit 1,8 fois plus souvent les 70 ans et plus. C'est moins que leur vrai taux de passage au mensuel : il les sous-estime un peu, et surestime les 35 à 54 ans. L'âge n'est pas utilisé, mais d'autres indices le reflètent. C'est l'alerte « équilibre entre tranches d'âge » de l'application : on la mesure et on la revérifiera sur de vraies données. »

Si un juge veut les chiffres techniques : tendre la fiche technique (`Fiche-technique.pdf`), ou le volet « Voir le détail » de l'application.

## Les 5 questions probables des juges

1. **Pourquoi ne pas utiliser ChatGPT ?** ChatGPT écrit bien, mais il ne sait pas qui va partir. Notre modèle apprend des dons passés, donne toujours la même réponse, coûte peu et protège la confidentialité (§4.2).
2. **Vos données sont fausses ?** Oui, par obligation : pas de vraies données d'OBNL. C'est pourquoi on a testé la méthode sur 18 824 vrais donateurs (KDD 98) et sur 5 autres jeux fictifs (§6.2).
3. **Un OBNL de 3 personnes a-t-il assez de données ?** Il faut environ 100 cas par liste (par exemple 100 départs). En dessous, l'outil classe automatiquement avec la méthode habituelle. Avec très peu de cas (moins de 100 exemples d'apprentissage, ou moins de 10 cas à l'apprentissage, 3 en validation ou 3 en test), la liste n'est pas proposée et un message l'explique (§5.4).
4. **Combien ça coûte ?** 99 $ par mois par OBNL. Hébergement : 2,20 à 8,60 $ par OBNL et par mois. Frais fixes : environ 28 000 $ par an (un quart de poste pour la maintenance et le support, plus les obligations légales). Première version : 30 000 à 33 000 $, 2 mois de travail, pilote de 3 mois et réserve compris, car le prototype existe déjà. Rentable vers 35 clients (33 à 36), soit environ 0,6 % des 5 962 organismes de bienfaisance québécois de 100 000 $ à 1 M$ de revenus.
5. **Comment savoir que ça marche vraiment, et si le modèle se trompe ?** Un humain valide chaque envoi. Un groupe témoin ne reçoit rien : on compare. Dans le prototype, environ 10 % des donateurs sont mis de côté, selon un tirage fixé par leur numéro : 10 % en moyenne, 11 sur 181 dans la démo (environ 6 %). Chez un seul petit OBNL, il est trop petit pour conclure ; il faut regrouper plusieurs organisations (environ 1 100 à 1 300 témoins, §5.4, §11). En cas de dérive : surveillance et retour à la méthode habituelle (§7).

## Vidéo de secours

Enregistrer la visite guidée et le script ci-dessus en capture d'écran (QuickTime, 1080p), avec voix off. La garder sur un ordinateur et sur une clé USB.
