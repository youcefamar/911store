# Boutique 911

[العربية](README.ar.md) · [English](README.md)

Boutique 911 est une boutique de vêtements en Algérie. Choisissez une couleur,
consultez le guide des tailles et sélectionnez la livraison à domicile ou le
retrait en agence. Le paiement se fait à la réception.

## Gestion des commandes

Dans le tableau de bord, vérifiez les commandes à confirmer et l’historique
des refus. Appelez la personne qui a passé la commande pour confirmer la
taille, l’adresse et le montant total avant l’expédition.

## Installation

Installez les dépendances avec `npm ci`. Appliquez le [schéma](supabase/schema.sql)
dans un projet Supabase dédié et copiez `.env.example` vers `.env`. Renseignez
les paramètres Supabase, puis lancez `npm run dev`. Ouvrez immédiatement
[la configuration](http://localhost:8080/setup) pour créer le compte propriétaire.
Désactivez ensuite les inscriptions publiques. Indiquez **Boutique 911** comme
nom de boutique et vérifiez les tarifs de livraison.

[Déploiement](docs/DEPLOY.md) · [Sécurité](SECURITY.md) · [Licence](LICENSE)
