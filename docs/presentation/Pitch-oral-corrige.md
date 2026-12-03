# Pitch oral Fidélia (version corrigée, environ 4 min 30)

Base : le pitch de l'équipe (Google Doc). Corrigé sur le rapport final et calé sur la visite guidée en 8 étapes. Les chiffres entre crochets s'affichent à l'écran au même moment.

---

## 1. Le besoin (35 s)

Imaginez Sophie. Elle s'occupe des dons dans un petit OBNL québécois. 4 000 donateurs. Deux heures par semaine.

Sa question : par qui je commence ?

Seulement 43,3 % des donateurs redonnent l'année suivante. Pourtant, garder un donateur coûte jusqu'à 7,5 fois moins cher que d'en trouver un nouveau. Et 53 % des petits OBNL confient leurs données à quelqu'un qui n'a pas été formé pour ça.

Les données sont là. Le temps et les compétences, non. C'est pour Sophie qu'on a créé Fidélia.

*[Cliquer sur « Visite guidée ». Le 43,3 % monte à l'écran. Cliquer sur « Commencer la visite ».]*

## 2. La solution, en démo (2 min 30)

**Étape 1 : ce qui est en jeu.** Chaque lundi, Fidélia analyse l'historique des dons. Ici, un OBNL fictif, Les Petits Pas. En rouge, [8 406 $] de dons mensuels qui risquent de s'arrêter. En vert, ce qu'une campagne de 300 contacts peut récupérer.

**Étape 2 : mieux que le tri habituel.** Sans IA, les organismes trient leurs donateurs à la main : ceux qui ont donné récemment, souvent et beaucoup passent en premier. C'est la méthode RFM. Fidélia lit aussi les courriels ouverts et les paiements échoués. Sur nos donateurs fictifs, parmi les 50 premiers noms, 34 % vont vraiment arrêter, contre 8 % avec ce tri. Et là où l'IA ne fait pas mieux, comme pour demander une hausse du don, Fidélia garde le tri simple.

**Étape 3 : par qui commencer.** Cinq listes : relancer, proposer le mensuel, réactiver, solliciter plus, remercier. Chaque liste est classée par dollars à gagner. Sophie commence en haut.

**Étape 4 : expliqué, pas une boîte noire.** Olivier : [35 %] de risque d'arrêter. Pourquoi ? Dernier don il y a 101 jours, 3 paiements échoués. Sophie comprend, décide, et un clic prépare le courriel.

**Étape 5 : même effort, plus de dons sauvés.** *[Glisser de 300 à 100 contacts.]* Pour la liste Relancer, Fidélia vise 3,1 fois plus de dons menacés que le tri habituel, et 6,1 fois plus avec 100 contacts. En dollars, si 15 à 30 % des contactés changent d'avis, c'est notre hypothèse, environ 870 $ de plus par an pour 100 contacts.

**Étape 6 : une vraie IA, en direct.** *[Baisser « Courriels ouverts », monter « Paiements échoués » et « Dernier don ».]* Le modèle tourne ici, dans le navigateur. Le risque passe de [1 %] à [26 %], et il dit pourquoi.

**Étape 7 : vérifié sur une vraie base.** Pas seulement sur nos données fictives. Même méthode sur une base publique de 95 412 vrais donateurs. À budget égal, [51 %] de profit en plus. Pour repérer qui donnera plus, 2,2 fois mieux. La réactivation, elle, n'est pas encore prouvée sur de vrais donateurs : on le dit, elle reste à l'essai.

**Étape 8 : rien ne part sans un humain.** Le courriel parle de la vraie situation du donateur, sans montant inventé. Sophie relit, approuve, envoie. 10 % des donateurs sont mis de côté pour prouver que ça rapporte.

## 3. Une IA responsable (30 s)

Trois choix. Un humain valide chaque envoi. La Loi 25 est respectée : refus du profilage et données hébergées au Québec dans la version finale ; dans le prototype, tout se calcule dans le navigateur. Et on mesure les biais : pour proposer le mensuel, les 70 ans et plus sont choisis 1,8 fois plus souvent. L'application l'affiche, et un plafond est prévu.

## 4. Le marché (30 s)

Les outils existants coûtent de 125 $ par mois à plus de 15 000 $ par an, et aucun ne montre s'il bat le tri habituel. Fidélia : 49 à 99 $ par mois, en français. Environ 4 000 $ à débourser pour la première version. Rentable vers 26 à 28 clients, soit 0,5 % des 5 962 organismes visés au Québec.

## 5. Conclusion (15 s)

Sophie a toujours deux heures et 4 000 donateurs. Mais elle sait par qui commencer, pourquoi, et quoi leur dire.

Fidélia recommande. L'humain décide. Le QR code de l'affiche vous ouvre la démo. Merci.

---

## Ce qui a changé par rapport au Google Doc

| Avant | Après | Pourquoi |
|---|---|---|
| « Dans la solution envisagée, les données ne quittent jamais l'ordinateur » | Prototype : dans le navigateur. Version finale : hébergée au Québec | La version finale tourne sur AWS à Montréal (rapport, VI.A) |
| « Un biais… sur lequel nous avons travaillé afin de le corriger » | Mesuré (1,8), affiché, plafond prévu | Pas corrigé dans le prototype (rapport, IX.B) |
| « Sur KDD 98, 2,2 fois supérieures à RFM » | 2,2 fois pour repérer qui donnera plus ; réactivation pas encore prouvée | Une seule des deux tâches passe R1 et R2 (rapport, VIII) |
| 34 % contre 8 % sans contexte | « Sur nos donateurs fictifs » | Honnêteté sur les données |
| 870 $ sans condition | « Si 15 à 30 % changent d'avis, notre hypothèse » | L'effet des relances n'est pas mesuré (rapport, I.E) |
| RFM expliquée en partie 4 | Expliquée dès l'étape 2, en mots simples | Les juges doivent comprendre la comparaison au moment où ils la voient |
| Démo en 4 clics libres | Les 8 étapes de la visite guidée | Même ordre que l'écran, rien à chercher |
| Environ 6 min | Environ 4 min 30 | Les juges ont 5 à 10 min, questions comprises |

## Si un juge demande

- **C'est quoi RFM ?** Le tri classique : récence, fréquence, montant. Gratuit, dans Excel. C'est ce que l'IA doit battre.
- **Vos données sont fausses ?** Oui, par obligation. D'où le test sur 95 412 vrais donateurs (KDD Cup 1998).
- **Pourquoi pas ChatGPT ?** Il écrit bien, mais il ne sait pas qui va partir. Notre modèle apprend des dons passés, coûte peu et garde les données privées.
- **Et si le modèle se trompe ?** Un humain valide chaque envoi, et si l'IA ne bat plus le tri habituel, Fidélia revient automatiquement au tri.
- **Rentable vers 35 clients sur l'affiche ?** Avec un quart de poste de soutien : 26 à 28 clients. Avec un demi-poste : environ 50.
