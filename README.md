# RECONV-like Landing (Next.js + Tailwind) 

Ce projet reproduit, à des fins d'exemple, une landing page **dans l'esprit de** https://www.reconv.fr/ (mise en page/sections), avec un contenu **paraphrasé** pour éviter toute copie textuelle.

## Développement local

```bash
npm install
npm run dev
```

Puis ouvrez http://localhost:3000

## Déploiement sur Vercel

1. Créez un dépôt Git (GitHub, GitLab ou Bitbucket) et poussez ces fichiers.
2. Sur https://vercel.com, cliquez **New Project**, importez votre dépôt.
3. Détection automatique : framework **Next.js**. Laissez les valeurs par défaut.
4. Cliquez **Deploy**. 

## Personnalisation

- Remplacez `public/hero.jpg` par vos visuels.
- Éditez `app/page.tsx` pour modifier les sections, textes et CTA.
- Mettez à jour mentions légales/CGV/CGU et la partie paiement selon vos besoins.

> Note : ce code n’intègre pas le paiement ni la génération de PDF ; il s’agit d’un gabarit de page marketing prêt à déployer.
