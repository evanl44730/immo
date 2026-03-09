# Spécifications du Projet : ImmoGuessr

## 1. Description du Projet
ImmoGuessr est un mini-jeu web inspiré de GeoGuessr. L'utilisateur doit deviner le prix exact d'un bien immobilier à partir de plusieurs photos et de ses caractéristiques (surface, ville, DPE, etc.). Le jeu se déroule en 5 manches (rounds) et calcule un score basé sur le pourcentage d'erreur.

## 2. Stack Technique
- **Framework :** Next.js 14+ (App Router)
- **Langage :** TypeScript (Strict mode)
- **Styling :** Tailwind CSS, lucide-react (icônes)
- **Composants UI :** shadcn/ui (recommandé pour la rapidité)
- **Base de données / Backend :** Supabase (PostgreSQL)
- **Hébergement :** Render

## 3. Logique Métier & Règles du Jeu
- **Durée d'une partie :** 5 rounds.
- **Données d'un round :** Un tableau d'images, la ville, la surface (m2), le nombre de pièces, le DPE.
- **Scoring :** Le score maximum par round est de 5000 points. Le score diminue linéairement selon l'écart en pourcentage entre l'estimation et le prix réel. Si l'erreur dépasse 100%, le score est de 0.

### Formule Mathématique du Score :
$$Score = \max\left(0, \lfloor 5000 \times \left(1 - \frac{|Prix_{estime} - Prix_{reel}|}{Prix_{reel}}\right) \rfloor\right)$$

## 4. Schéma de Base de Données (Supabase)
Table `properties` :
- `id` (uuid, primary key)
- `created_at` (timestamp)
- `title` (text)
- `city` (text)
- `price` (integer) - Prix réel
- `surface_sqm` (integer) - Surface en mètres carrés
- `rooms` (integer) - Nombre de pièces
- `dpe` (text) - Lettre de A à G
- `image_urls` (text array) - Liste des URLs des photos

## 5. Architecture des Fichiers (Cible)
```text
/src
  /app
    /page.tsx               # Page d'accueil (Règles + Bouton Play)
    /game/page.tsx          # La boucle de jeu principale
    /game/result/page.tsx   # Écran de fin (Score total)
  /components
    /GameEngine.tsx         # Affiche l'UI du jeu et gère la validation
    /PropertyCard.tsx       # Affiche les photos et infos du bien
    /ScoreBoard.tsx         # Affiche le score et le vrai prix
  /lib
    /supabase.ts            # Client Supabase
    /scoring.ts             # Fonction utilitaire pour le calcul du score


Agent, tu dois accomplir ces étapes séquentiellement. Demande-moi confirmation avant de passer à l'étape suivante.

[ ] Étape 1 : Initialisation

Setup Next.js, Tailwind, TypeScript.

Création de la structure des dossiers dans /src.

[ ] Étape 2 : Utilitaires et Types

Créer l'interface TypeScript Property.

Implémenter la fonction de calcul de score dans /lib/scoring.ts basée sur la formule mathématique fournie. Ajouter des tests unitaires simples.

[ ] Étape 3 : Mocking des données

Créer un fichier mockData.ts contenant 5 biens immobiliers factices pour tester le jeu sans base de données dans un premier temps.

[ ] Étape 4 : Composants UI

Coder PropertyCard.tsx (carrousel d'images + infos de base).

Coder GameEngine.tsx (l'état du jeu : round actuel, input du prix, bouton valider, affichage du score du round).

[ ] Étape 5 : La Boucle de Jeu

Assembler le tout dans /game/page.tsx pour enchaîner les 5 rounds.

Rediriger vers /game/result/page.tsx à la fin.

[ ] Étape 6 : Intégration Supabase

Remplacer mockData par des requêtes réelles à Supabase.