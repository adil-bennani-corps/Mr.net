# mr.net - Site Vitrine IT Professionnel

Site vitrine haut de gamme pour mr.net, entreprise de services IT basée à Bruxelles.

## 🎨 Design

- **Style**: Minimaliste et épuré
- **Colorimétrie**: Vert sauge et gris perle
- **Visuels**: Mesh gradients doux, mise en page aérée
- **Ambiance**: Sérénité visuelle et professionnalisme

## 🚀 Technologies

- **Framework**: Next.js 16 avec App Router
- **Langage**: TypeScript
- **Styling**: Tailwind CSS 4
- **Déploiement**: Vercel (recommandé)

## 📄 Pages

- **Accueil** (`/`) - Hero, services, à propos, blog preview
- **Services** (`/services`) - Détails complets des 5 services IT
- **À Propos** (`/about`) - Mission, valeurs, processus
- **Contact** (`/contact`) - Formulaire de devis avancé
- **Blog** (`/blog`) - Articles et ressources IT
- **Mentions Légales** (`/legal`) - RGPD, confidentialité, cookies

## 🛠️ Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Compiler pour la production
npm run build

# Lancer en production
npm start
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📋 Services Proposés

1. **Création Web Pro** - Sites web sur mesure (exclusivement pour professionnels)
2. **Dépannage Mac/PC** - Résolution de pannes et problèmes système
3. **Assistance à Distance** - Support en ligne sécurisé
4. **Installation Réseau** - Configuration Wi-Fi, Ethernet, périphériques
5. **Maintenance Préventive** - Optimisation et mises à jour régulières

## 💰 Tarifs

- **Particuliers**: 55€/h (diagnostic, optimisation, virus)
- **Professionnels**: 85€ HT/h (réseau, cloud, email, sauvegarde)
- **Création Web**: Sur devis personnalisé

## 📞 Contact

- **Téléphone**: 02/844.31.38
- **Email**: contact@mrnet.be
- **Horaires**: Lun-Sam, 9h-18h
- **Zone**: Bruxelles et environs

## 🎯 Slogan

"Votre partenaire IT de confiance à Bruxelles"

## 📦 Structure du Projet

```
mrnet-site/
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   ├── services/          # Page Services
│   ├── about/             # Page À Propos
│   ├── contact/           # Page Contact
│   ├── blog/              # Page Blog
│   └── legal/             # Mentions légales
├── components/            # Composants réutilisables
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Logo.tsx
│   └── CTA.tsx
├── public/                # Assets statiques
└── tailwind.config.ts     # Configuration Tailwind

```

## 🎨 Personnalisation

### Couleurs

Les couleurs sont définies dans `tailwind.config.ts`:
- **Sage**: Vert sauge (principal)
- **Pearl**: Gris perle (texte et fond)

### Typographie

Police par défaut: Inter (Google Fonts)

## 🚀 Déploiement

### Vercel (Recommandé)

1. Connectez votre repository GitHub
2. Vercel détectera automatiquement Next.js
3. Déployez en un clic

### Autres plateformes

Le site peut être déployé sur n'importe quelle plateforme supportant Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

## 📝 TODO / Améliorations Futures

- [ ] Ajouter des articles de blog réels
- [ ] Intégrer un système de gestion de contenu (CMS)
- [ ] Ajouter des témoignages clients réels
- [ ] Ajouter une galerie de projets réalisés
- [ ] Implémenter l'envoi réel du formulaire de contact
- [ ] Ajouter Google Analytics ou alternative
- [ ] Optimiser les images (next/image)
- [ ] Ajouter des tests (Jest, Cypress)

## 📄 Licence

© 2026 mr.net - Tous droits réservés
