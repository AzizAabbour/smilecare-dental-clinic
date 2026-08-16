# Directions de design — SmileCare Dental Clinic

## Trois pistes envisagées

### 1. **Lumière clinique éditoriale**
Une esthétique de magazine santé premium, organisée par de larges respirations, des surfaces lumineuses et une photographie humaine. Elle inspire la confiance sans devenir froide.

**Probabilité :** 0,07

### 2. **Atelier de sourire sculptural**
Un univers plus expressif, avec des formes souples et des compositions de portraits cadrées comme des affiches. Le soin devient une expérience de transformation personnelle.

**Probabilité :** 0,04

### 3. **Cabinet bleu cobalt**
Une direction graphique plus institutionnelle, contrastée et architecturale, qui s’appuie sur le bleu profond et des repères de navigation très structurés.

**Probabilité :** 0,09

---

## Direction retenue — Lumière clinique éditoriale

### Mouvement de design

**Éditorial médical contemporain** : l’élégance calme d’un journal de santé haut de gamme alliée à la précision rassurante d’un cabinet dentaire moderne.

### Principes fondamentaux

1. Des compositions asymétriques en deux temps : le contenu clinique précis est contrebalancé par une image, une forme organique ou une statistique à fort impact.
2. De l’espace blanc généreux, des cadres nets et une hiérarchie typographique sans ambiguïté pour transformer l’information médicale en lecture sereine.
3. Des bleus mesurés qui servent de repères de confiance, jamais de décor envahissant.
4. Des détails de matière discrets — brume bleutée, ombres très diffuses, contours souples — pour que l’expérience reste humaine et premium.

### Philosophie couleur

Le **blanc clinique** domine pour faire respirer les contenus et signifier l’hygiène. Le **bleu SmileCare** (#1976D2) est réservé aux actions, indicateurs et moments de confiance ; le **bleu nuit** (#0D47A1) structure les zones de décision. Les bleus très pâles instaurent une douceur visuelle sans emprunter les codes enfantins. Les touches de vert menthe sont uniquement fonctionnelles : confirmation, disponibilité et sérénité.

### Paradigme de mise en page

Le site s’organise comme une succession de **bandes éditoriales décalées** plutôt qu’une grille centrale répétitive : un titre peut vivre à gauche pendant que l’image occupe la verticale opposée ; les chiffres viennent se greffer aux transitions de section ; les parcours de soins sont présentés sous la forme d’un fil de lecture progressif. Les pages détaillées reprennent ce langage avec une colonne de contexte et une matière principale.

### Éléments signatures

1. Un motif de **croissant de sourire** bleu très pâle, recadré aux bords des sections.
2. Des **pastilles de confiance** compactes avec une icône linéaire et une donnée précise.
3. Un **trait de pulsation** bleu à l’extrémité arrondie, qui relie les étapes de soin et les sections clés.

### Philosophie d’interaction

Chaque interaction confirme calmement l’action : les liens soulignent leur trajectoire, les cartes montent d’un très léger cran et les formulaires donnent des retours immédiats et explicites. Les appels à l’action guident sans urgence artificielle, à l’exception assumée du parcours d’urgence.

### Animation

Les sections apparaissent en fondu ascendant court (environ 260 ms), avec un décalage subtil par groupe. Les images se révèlent via un masque horizontal doux ; les cartes flottantes ont une dérive lente et minimale. Les transitions de page restent sous 300 ms et toutes les animations non essentielles sont désactivées selon `prefers-reduced-motion`.

### Système typographique

**DM Sans** assure le corps de texte, les données et les interfaces pour sa grande lisibilité. **DM Serif Display** est réservé aux promesses, titres de page et chiffres-clés afin d’apporter une chaleur éditoriale. Les titres utilisent des contrastes de taille marqués, jamais des majuscules longues ; les libellés de catégories emploient un interlettrage léger en capitales.

### Essence de marque

**SmileCare est la clinique dentaire moderne qui rend chaque décision de soin claire, personnelle et apaisante.**

Personnalité : **rassurante, experte, attentionnée**.

### Voix de marque

La voix est directe, précise et chaleureuse. Les titres parlent du résultat attendu sans promesse excessive ; les appels à l’action proposent un prochain pas net ; les microcopies explicitent ce qui va se passer.

Exemples :

> « Un sourire suivi avec la même attention que vous. »

> « Choisissez un créneau : nous confirmerons votre rendez-vous rapidement. »

### Wordmark et logo

Le mot-symbole associe un nom en DM Serif Display à une marque graphique autonome : un **arc de sourire double** dessiné comme une protection enveloppante, avec un petit point de lumière à son extrémité. L’icône fonctionne seule dans l’en-tête, le favicon et les états de chargement ; aucun texte n’est intégré au visuel de logo.

### Couleur de marque signature

**Bleu sourire — #1976D2** : un bleu net, humain et immédiatement identifiable, qui sert de repère constant à travers les parcours de soins.

## Style Decisions

- Toute page ouvre sur un repère de marque ou éditorial explicite : la marque SmileCare, une promesse de page lisible et un appel à l’action bleu ou un signal de confiance.
- Les espaces publics, de prise de rendez-vous et les tableaux de bord partagent la même expression : titres en DM Serif Display, interface en DM Sans, bleu signature et motif d’arc de sourire ou de pulsation discret.
- Les appels à l’action décrivent le prochain pas avec une précision rassurante, sans formulations génériques ni promesses médicales excessives.
