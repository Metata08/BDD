# Documentation Complète de l'API Microservice

Le **Biblio** agit comme une façade unifiée pour les deux bases de données distribuées (UGB - PostgreSQL et UAD - MySQL). Il gère la transparence de la localisation et les transactions distribuées.

## URL de Base
`http://localhost:8000/Biblio/index.php`

## Tableau Récapitulatif des Endpoints

### 1. Authentification & Statistiques
| Action | Méthode | Paramètres | Corps (JSON) | Description |
| :--- | :---: | :--- | :--- | :--- |
| **`connexion`** | `POST` | - | `{"id_connexion": 101, "nom_connexion": "..."}` | Authentifie un employé sur l'une des deux bases. |
| **`statistiques`** | `GET` | - | - | Retourne les statistiques globales (Total étudiants, ouvrages, prêts). |

### 2. Gestion des Étudiants
| Action | Méthode | Paramètres | Corps (JSON) | Description |
| :--- | :---: | :--- | :--- | :--- |
| **`etudiants`** | `GET` | - | - | Liste tous les étudiants (UGB + UAD) triés par nom. |
| **`etudiants_avec_emprunts`** | `GET` | - | - | Liste uniquement les étudiants ayant au moins 1 emprunt actif. |
| **`sauvegarder_etudiant`** | `POST` | - | `{"id": "...", "nom": "...", "universite": "UGB", ...}` | Crée ou met à jour un étudiant. ID vide = Création. |
| **`supprimer_etudiant`** | `POST` | - | `{"id": 101, "source_bd": "UGB"}` | Supprime un étudiant. |

### 3. Gestion des Ouvrages
| Action | Méthode | Paramètres | Corps (JSON) | Description |
| :--- | :---: | :--- | :--- | :--- |
| **`ouvrages`** | `GET` | `id_utilisateur` (opt) | - | Liste les ouvrages. Si `id_utilisateur` est fourni, filtre selon le site de l'employé. |
| **`sauvegarder_ouvrage`** | `POST` | - | `{"titre": "...", "site": "UAD", "stock": 10, ...}` | Crée ou met à jour un ouvrage. |
| **`supprimer_ouvrage`** | `POST` | - | `{"id": 10, "site": "UGB"}` | Supprime un ouvrage. |

### 4. Gestion des Employés
| Action | Méthode | Paramètres | Corps (JSON) | Description |
| :--- | :---: | :--- | :--- | :--- |
| **`employes`** | `GET` | `id_utilisateur` (opt) | - | Liste les employés. Filtrage par site si l'ID est fourni. |
| **`sauvegarder_employe`** | `POST` | - | `{"nom": "...", "site": "UGB", "statut": "..."}` | Crée ou met à jour un employé. |
| **`supprimer_employe`** | `POST` | - | `{"id": 102, "site": "UAD"}` | Supprime un employé. Protégé pour les Super Admins. |

### 5. Transactions (Prêts)
| Action | Méthode | Paramètres | Corps (JSON) | Description |
| :--- | :---: | :--- | :--- | :--- |
| **`emprunt`** | `POST` | - | `{"id_etudiant": 10, "id_ouvrage": 5}` | **Transaction Distribuée**. <br> 1. Vérifie l'étudiant (Local/Distant) <br> 2. Vérifie le stock livre (Local/Distant) <br> 3. Décrémente stock, Incrémente emprunts étudiant, Crée le prêt. <br> 4. Commit/Rollback sur les deux bases. |

## Exemple de Flux (Prêt Inter-Bibliothèque)
1.  **Frontend** envoie `POST ?action=emprunt` avec étudiant UGB (Postgres) et livre UAD (MySQL).
2.  **API** ouvre transaction sur UGB et UAD.
3.  **API** met à jour `ETUDIANT_ugb` (nbreEmprunts + 1).
4.  **API** met à jour `ouvrages_uad` (stock - 1).
5.  **API** insert dans `PRET` sur UGB (car l'étudiant est UGB).
6.  **Succès** : `commit` sur les deux. **Erreur** : `rollback` sur les deux pour garantir la cohérence.
