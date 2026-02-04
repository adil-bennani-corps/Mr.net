# 🚀 Guide de Démarrage - mr.net

Bienvenue dans votre nouveau site vitrine IT professionnel !

## ✅ Ce qui a été créé

### Pages complètes
- ✓ **Page d'accueil** avec hero section, services, à propos, blog preview
- ✓ **Page Services** avec détails des 5 services + tarifs
- ✓ **Page À Propos** avec mission, valeurs et processus
- ✓ **Page Contact** avec formulaire avancé (nom, email, téléphone, entreprise, service, délai, message)
- ✓ **Page Blog** avec structure pour futurs articles
- ✓ **Page Mentions Légales** avec RGPD et confidentialité

### Composants réutilisables
- ✓ Header avec navigation responsive
- ✓ Footer complet avec liens et coordonnées
- ✓ Logo SVG adaptatif (3 variants: default, white, dark)
- ✓ Composant CTA réutilisable

### Design & Style
- ✓ Mesh gradients sage vert/gris perle
- ✓ Design minimaliste et épuré
- ✓ Animations fluides
- ✓ Responsive sur tous les appareils
- ✓ Tailwind CSS avec thème personnalisé

## 🎯 Prochaines Étapes

### 1. Tester le site localement

Le serveur est déjà lancé ! Ouvrez votre navigateur à l'adresse:
```
http://localhost:3000
```

Si le serveur n'est pas lancé, exécutez:
```bash
cd mrnet-site
npm run dev
```

### 2. Personnalisations recommandées

#### A. Informations légales (IMPORTANT)
Éditez `/app/legal/page.tsx` et complétez:
- Numéro d'entreprise
- Nom du directeur de publication
- Informations d'hébergement

#### B. Logo (optionnel)
Si vous avez un logo existant:
1. Remplacez `/components/Logo.tsx`
2. Ou ajoutez votre fichier logo dans `/public/images/`

#### C. Images (recommandé)
Ajoutez des images réelles pour:
- Section "About Us" de la page d'accueil
- Galerie de projets (quand disponibles)
- Articles de blog

#### D. Formulaire de contact
Le formulaire est actuellement en mode "simulation". Pour l'activer:

**Option 1 - EmailJS (recommandé, gratuit)**
```bash
npm install @emailjs/browser
```
Puis configurez dans `/app/contact/page.tsx`

**Option 2 - Formspree**
```bash
npm install @formspree/react
```

**Option 3 - API Route Next.js**
Créez `/app/api/contact/route.ts` avec votre logique d'envoi

#### E. Analytics (optionnel)
Ajoutez Google Analytics ou Plausible dans `/app/layout.tsx`

### 3. Contenu à ajouter

#### Articles de blog
Créez des articles dans `/app/blog/` en suivant la structure:
```
/app/blog/[slug]/page.tsx
```

#### Témoignages clients
Ajoutez une section témoignages sur la page d'accueil quand disponibles

#### Projets réalisés
Créez une galerie de projets web réalisés

### 4. Déploiement

#### Option A - Vercel (Recommandé)
1. Créez un compte sur [vercel.com](https://vercel.com)
2. Connectez votre repository GitHub
3. Cliquez sur "Deploy"
4. Votre site sera en ligne en quelques minutes !

#### Option B - Netlify
1. Créez un compte sur [netlify.com](https://netlify.com)
2. Drag & drop le dossier `.next` après build
3. Configurez le domaine personnalisé

#### Option C - Autres
Le site fonctionne sur toute plateforme supportant Next.js:
- Railway
- Render
- AWS Amplify

### 5. Domaine personnalisé

Une fois déployé, configurez votre domaine `mrnet.be`:
1. Dans les paramètres de votre hébergeur (Vercel/Netlify)
2. Ajoutez `mrnet.be` comme domaine custom
3. Mettez à jour les DNS chez votre registrar

## 📋 Checklist avant mise en ligne

- [ ] Tester toutes les pages
- [ ] Vérifier tous les liens
- [ ] Tester le formulaire de contact
- [ ] Compléter les mentions légales
- [ ] Ajouter les vraies images (si disponibles)
- [ ] Configurer l'envoi d'emails du formulaire
- [ ] Tester sur mobile et tablette
- [ ] Vérifier le SEO (titres, descriptions)
- [ ] Configurer le domaine mrnet.be
- [ ] Ajouter Google Analytics (optionnel)

## 🎨 Personnalisation avancée

### Changer les couleurs
Éditez `/tailwind.config.ts`:
```typescript
colors: {
  sage: { ... },  // Couleur principale
  pearl: { ... }, // Couleur secondaire
}
```

### Ajouter des pages
Créez un nouveau dossier dans `/app/`:
```
/app/nouvelle-page/page.tsx
```

### Modifier le logo
Éditez `/components/Logo.tsx` ou remplacez par une image

## 📞 Support

Pour toute question sur le code ou la personnalisation:
- Consultez la documentation Next.js: [nextjs.org/docs](https://nextjs.org/docs)
- Consultez la documentation Tailwind: [tailwindcss.com/docs](https://tailwindcss.com/docs)

## 🎉 C'est tout !

Votre site est prêt à être personnalisé et déployé. Bon développement ! 🚀
