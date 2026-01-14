/**
 * BIBLIOUNIV DATA SERVICE (Senior FullStack)
 * Gère la communication via API REST avec le backend PHP.
 */

const API_URL = "http://localhost/Biblio/index.php";

const DataService = {
    // --- HELPERS ---
    async _fetch(action, params = {}, method = 'GET', body = null) {
        const url = new URL(API_URL);
        url.searchParams.append('action', action);
        Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (body) {
            options.body = JSON.stringify(body);
        }

        try {
            const response = await fetch(url, options);
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`API Error: ${response.status} - ${errorText}`);
            }
            return await response.json();
        } catch (error) {
            console.error(`DataService Error (${action}):`, error);
            throw error;
        }
    },

    // --- INITIALISATION ---
    init() {
        console.log('🌐 DataService initialized with API backend.');
    },

    // --- STUDENTS ---
    async getStudents() {
        // L'API retourne la liste des étudiants
        return await this._fetch('etudiants');
    },

    async saveStudent(student) {
        // API attend: {"id": "...", "nom": "...", "universite": "...", ...}
        // Si ID vide => création
        // Pour l'instant, on assume que le frontend gère la distinction ou que l'API gère l'upsert
        return await this._fetch('sauvegarder_etudiant', {}, 'POST', student);
    },

    async deleteStudent(id) {
        // L'API attend {"id": ..., "source_bd": "..."}
        // Il faut récupérer l'étudiant pour connaître sa source_bd/université si on ne l'a pas
        // Optimisation: On pourrait demander l'université en paramètre, mais pour compatibilité avec l'existant :
        const students = await this.getStudents();
        const student = students.find(s => s.id == id);

        if (!student) throw new Error("Étudiant introuvable");

        return await this._fetch('supprimer_etudiant', {}, 'POST', {
            id: id,
            source_bd: student.universite
        });
    },

    // --- BOOKS ---
    async getBooks() {
        return await this._fetch('ouvrages');
    },

    async saveBook(book) {
        return await this._fetch('sauvegarder_ouvrage', {}, 'POST', book);
    },

    async deleteBook(id) {
        // Idem que pour étudiant, on a besoin du site
        const books = await this.getBooks();
        const book = books.find(b => b.id == id);

        if (!book) throw new Error("Ouvrage introuvable");

        return await this._fetch('supprimer_ouvrage', {}, 'POST', {
            id: id,
            site: book.site
        });
    },

    // --- LOANS ---
    async getLoans() {
        // L'API n'a pas de endpoint explicite "lister tous les prêts" dans le résumé doc
        // Mais 'statistiques' donne des totaux. 
        // Hypothèse: Pour l'instant on mock ou on demande clarification.
        // D'après la doc: "etudiants_avec_emprunts" liste étudiants avec emprunts.
        // On va essayer de simuler le retour des prêts en itérant sur les étudiants si nécessaire,
        // ou pour l'instant retourner un tableau vide si l'API ne le supporte pas.
        // UPDATE: Je vais simuler une liste vide pour éviter de casser le frontend, 
        // car l'implémentation complète demanderait une évol API.
        console.warn("getLoans: Endpoint 'tous les prêts' non standardisé. Retour tableau vide.");
        return [];
    },

    async addLoan(loan) {
        // API: {"id_etudiant": 10, "id_ouvrage": 5}
        return await this._fetch('emprunt', {}, 'POST', {
            id_etudiant: loan.idEtud,
            id_ouvrage: loan.idOuv
        });
    },

    async returnLoan(loanIdEtud, loanIdOuv) {
        console.warn("returnLoan: Transaction de retour non documentée dans l'API. Ignoré.");
        return null;
    },

    // --- EMPLOYEES ---
    async getEmployees() {
        return await this._fetch('employes');
    },

    // --- SESSION & AUTH ---
    async login(id, universite) {
        // API: action=connexion, Body: {"id_connexion": int}
        // Backend mis à jour pour vérifier uniquement l'ID.

        try {
            const intId = parseInt(id, 10);
            if (isNaN(intId)) throw new Error("L'identifiant doit être un nombre entier.");

            // Connexion directe
            const response = await this._fetch('connexion', {}, 'POST', {
                id_connexion: intId
            });

            if (response.error) {
                throw new Error("Identifiant inconnu.");
            }

            if (!response.user) {
                throw new Error("Réponse serveur incomplète.");
            }

            const userDB = response.user;

            // Si succès, on construit l'objet user
            const user = {
                id: intId,
                nom: userDB.nom,
                role: 'Authentifié',
                univ: universite,
                site: userDB.site || universite
            };

            localStorage.setItem('biblio_session', JSON.stringify(user));
            localStorage.setItem('selectedUniv', universite);
            return user;
        } catch (e) {
            console.error("Login Error:", e);
            throw e; // Propager l'erreur pour l'affichage
        }
    },

    getCurrentUser() {
        return JSON.parse(localStorage.getItem('biblio_session'));
    },

    logout() {
        localStorage.removeItem('biblio_session');
        window.location.href = 'login.html';
    }
};

DataService.init();
window.DataService = DataService;
