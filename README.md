# BIBLIOUNIV - Système de Gestion de Bibliothèque Distribuée

Système de gestion de bibliothèque multi-sites pour UGB (Saint-Louis) et UAD (Bambey).

## 🚀 Lancement Rapide

### Prérequis
- XAMPP/WAMP avec Apache et PHP
- PostgreSQL (pour UGB)
- MySQL (pour UAD)

### Démarrage du Frontend
```bash
# Windows
start-frontend.bat

# Ou manuellement
http://localhost/frontend/src/login.html
```

### Configuration Backend
1. Importer les schémas de base de données :
   - `projetFinal_BDD/Database/ugb_init.sql` → PostgreSQL
   - `projetFinal_BDD/Database/uad_init.sql` → MySQL

2. Configurer `projetFinal_BDD/Biblio/config.php` avec vos credentials

## 📁 Structure du Projet

```
BDD/
├── frontend/               # Interface utilisateur
│   ├── src/               # Pages HTML
│   └── assets/            # CSS, JS, images
├── projetFinal_BDD/       # Backend PHP
│   ├── Biblio/            # API REST (index.php)
│   └── Database/          # Scripts SQL
└── start-frontend.bat     # Script de lancement
```

## 🔐 Connexion Test

**UGB:**
- ID: 1
- Université: UGB

**UAD:**
- ID: 1  
- Université: UAD

## 🏗️ Architecture Distribuée

- **Fragmentation Horizontale**: Étudiants, Employés, Ouvrages par site
- **Fragmentation Dérivée**: Prêts stockés avec l'université de l'étudiant
- **Réplication Totale**: Table AUTEUR
- **Middleware**: `index.php` agrège les données des deux sites

## 📚 Documentation

Voir `conception_repartie.md` pour les détails de l'architecture distribuée.
