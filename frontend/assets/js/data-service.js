/**
 * BIBLIOUNIV DATA SERVICE (Senior FullStack)
 * Gère la persistance, l'intégrité et les règles métier distribuées.
 */

const INITIAL_DATA = {
    authors: [
        { id: 'AUT001', nom: 'Thomas H. Cormen' },
        { id: 'AUT002', nom: 'Jean Dieudonné' },
        { id: 'AUT003', nom: 'Richard Feynman' },
        { id: 'AUT004', nom: 'Paula Bruice' },
        { id: 'AUT005', nom: 'C.J. Date' },
        { id: 'AUT006', nom: 'James Watson' }
    ],
    students: [
        { id: 'ETU001', nom: 'Amadou Diallo', adresse: 'Sanar, Saint-Louis', universite: 'UGB', specialite: 'Informatique', nbreEmprunts: 2 },
        { id: 'ETU002', nom: 'Fatou Sow', adresse: 'Bambey, Diourbel', universite: 'UAD', specialite: 'Mathématiques', nbreEmprunts: 1 },
        { id: 'ETU003', nom: 'Moussa Ndiaye', adresse: 'Bango, Saint-Louis', universite: 'UGB', specialite: 'Physique', nbreEmprunts: 0 },
        { id: 'ETU004', nom: 'Aissatou Ba', adresse: 'Dakar, Plateau', universite: 'UAD', specialite: 'Chimie', nbreEmprunts: 1 },
        { id: 'ETU005', nom: 'Ibrahima Fall', adresse: 'Sanar Peulh, Saint-Louis', universite: 'UGB', specialite: 'Biologie', nbreEmprunts: 0 },
        { id: 'ETU006', nom: 'Mariama Diop', adresse: 'Bambey Sérère, Diourbel', universite: 'UAD', specialite: 'Informatique', nbreEmprunts: 0 }
    ],
    books: [
        { id: 'OUV001', titre: 'Introduction aux Algorithmes', idAut: 'AUT001', editeur: 'Dunod', annee: 2020, domaine: 'Informatique', stock: 5, site: 'UGB' },
        { id: 'OUV002', titre: 'Analyse Mathématique', idAut: 'AUT002', editeur: 'Hermann', annee: 2018, domaine: 'Mathématiques', stock: 3, site: 'UAD' },
        { id: 'OUV003', titre: 'Physique Quantique', idAut: 'AUT003', editeur: 'Pearson', annee: 2019, domaine: 'Physique', stock: 2, site: 'UGB' },
        { id: 'OUV004', titre: 'Chimie Organique', idAut: 'AUT004', editeur: 'De Boeck', annee: 2021, domaine: 'Chimie', stock: 4, site: 'UAD' },
        { id: 'OUV005', titre: 'Base de Données', idAut: 'AUT005', editeur: 'Eyrolles', annee: 2022, domaine: 'Informatique', stock: 6, site: 'UGB' },
        { id: 'OUV006', titre: 'Biologie Moléculaire', idAut: 'AUT006', editeur: 'Flammarion', annee: 2017, domaine: 'Biologie', stock: 3, site: 'UAD' }
    ],
    loans: [
        { idOuv: 'OUV001', idEtud: 'ETU001', date_emprunt: '2025-01-05', date_retour: null, site: 'UGB' },
        { idOuv: 'OUV002', idEtud: 'ETU002', date_emprunt: '2025-01-03', date_retour: null, site: 'UAD' },
        { idOuv: 'OUV005', idEtud: 'ETU001', date_emprunt: '2025-01-08', date_retour: null, site: 'UGB' },
        { idOuv: 'OUV004', idEtud: 'ETU004', date_emprunt: '2025-01-10', date_retour: null, site: 'UAD' }
    ],
    employees: [
        { idEmp: 'EMP001', nom: 'Samba Ka', adresse: 'Saint-Louis', statut: 'Bibliothécaire', Bibliothèque: 'UGB' },
        { idEmp: 'EMP002', nom: 'Abdoulaye Diop', adresse: 'Bambey', statut: 'Gestionnaire', Bibliothèque: 'UAD' }
    ]
};

const DataService = {
    // Clés de stockage
    KEYS: {
        STUDENTS: 'biblio_students',
        BOOKS: 'biblio_books',
        LOANS: 'biblio_loans',
        AUTHORS: 'biblio_authors',
        EMPLOYEES: 'biblio_employees'
    },

    // --- INITIALISATION ---
    init() {
        const seedIfEmpty = (key, initial) => {
            const current = localStorage.getItem(key);
            if (!current || current === '[]') {
                localStorage.setItem(key, JSON.stringify(initial));
            }
        };

        seedIfEmpty(this.KEYS.STUDENTS, INITIAL_DATA.students);
        seedIfEmpty(this.KEYS.BOOKS, INITIAL_DATA.books);
        seedIfEmpty(this.KEYS.LOANS, INITIAL_DATA.loans);
        seedIfEmpty(this.KEYS.AUTHORS, INITIAL_DATA.authors);
        seedIfEmpty(this.KEYS.EMPLOYEES, INITIAL_DATA.employees);

        console.log('📦 DataService initialized with internal persistent snapshot.');
    },

    // --- GENERIC HELPERS ---
    _get(key) { return JSON.parse(localStorage.getItem(key)) || []; },
    _save(key, data) { localStorage.setItem(key, JSON.stringify(data)); },

    // --- STUDENTS ---
    getStudents() {
        return this._get(this.KEYS.STUDENTS).map(s => ({
            ...s,
            nbreEmprunts: s.nbreEmprunts || 0
        }));
    },
    saveStudent(student) {
        let students = this.getStudents();
        if (student.id) {
            const idx = students.findIndex(s => s.id === student.id);
            if (idx > -1) students[idx] = { ...students[idx], ...student };
        } else {
            student.id = `ETU${String(students.length + 1).padStart(3, '0')}`;
            student.nbreEmprunts = 0;
            students.push(student);
        }
        this._save(this.KEYS.STUDENTS, students);
        return student;
    },
    deleteStudent(id) {
        const activeLoans = this.getLoans().filter(l => l.idEtud === id && !l.date_retour);
        if (activeLoans.length > 0) throw new Error("Impossible de supprimer : cet étudiant a des emprunts en cours.");

        let students = this.getStudents();
        students = students.filter(s => s.id !== id);
        this._save(this.KEYS.STUDENTS, students);
    },

    // --- BOOKS ---
    getBooks() { return this._get(this.KEYS.BOOKS); },
    saveBook(book) {
        let books = this.getBooks();
        if (book.id) {
            const idx = books.findIndex(b => b.id === book.id);
            if (idx > -1) books[idx] = { ...books[idx], ...book };
        } else {
            book.id = `OUV${String(books.length + 1).padStart(3, '0')}`;
            books.push(book);
        }
        this._save(this.KEYS.BOOKS, books);
        return book;
    },
    deleteBook(id) {
        const activeLoans = this.getLoans().filter(l => l.idOuv === id && !l.date_retour);
        if (activeLoans.length > 0) throw new Error("Ouvrage en circulation. Retournez l'ouvrage avant suppression.");

        let books = this.getBooks();
        books = books.filter(b => b.id !== id);
        this._save(this.KEYS.BOOKS, books);
    },

    // --- LOANS ---
    getLoans() { return this._get(this.KEYS.LOANS); },
    addLoan(loan) {
        const student = this.getStudents().find(s => s.id === loan.idEtud);
        if (student.nbreEmprunts >= 5) throw new Error("Quota atteint : maximum 5 prêts autorisés.");

        const book = this.getBooks().find(b => b.id === loan.idOuv);
        if (book.stock <= 0) throw new Error("Ouvrage épuisé sur ce site.");

        let loans = this.getLoans();
        loan.date_retour = null;
        loan.site = book.site;
        loans.push(loan);
        this._save(this.KEYS.LOANS, loans);

        this.updateStudentLoanCount(loan.idEtud, 1);
        this.updateBookStock(loan.idOuv, -1);

        return loan;
    },
    returnLoan(loanIdEtud, loanIdOuv, loanDateE) {
        let loans = this.getLoans();
        const idx = loans.findIndex(l => l.idEtud === loanIdEtud && l.idOuv === loanIdOuv && l.date_emprunt === loanDateE);

        if (idx > -1 && !loans[idx].date_retour) {
            loans[idx].date_retour = new Date().toISOString().split('T')[0];
            this._save(this.KEYS.LOANS, loans);

            this.updateStudentLoanCount(loanIdEtud, -1);
            this.updateBookStock(loanIdOuv, 1);
        }
    },

    // --- UTILS ---
    updateStudentLoanCount(id, delta) {
        let students = this.getStudents();
        const idx = students.findIndex(s => s.id === id);
        if (idx > -1) {
            students[idx].nbreEmprunts += delta;
            this._save(this.KEYS.STUDENTS, students);
        }
    },
    updateBookStock(id, delta) {
        let books = this.getBooks();
        const idx = books.findIndex(b => b.id === id);
        if (idx > -1) {
            books[idx].stock += delta;
            this._save(this.KEYS.BOOKS, books);
        }
    },
    getAuthors() { return this._get(this.KEYS.AUTHORS); },
    getEmployees() { return this._get(this.KEYS.EMPLOYEES); },

    // --- SESSION & AUTH ---
    login(matricule, universite) {
        // En mode mock, on accepte tout matricule d'étudiant ou employé existant
        const student = this.getStudents().find(s => s.id === matricule && s.universite === universite);
        if (student) {
            const user = { id: student.id, nom: student.nom, role: 'Étudiant', univ: student.universite };
            this._save('biblio_session', user);
            localStorage.setItem('selectedUniv', student.universite);
            return user;
        }

        const employee = this.getEmployees().find(e => e.idEmp === matricule && e.Bibliothèque === universite);
        if (employee) {
            const user = { id: employee.idEmp, nom: employee.nom, role: employee.statut, univ: employee.Bibliothèque };
            this._save('biblio_session', user);
            localStorage.setItem('selectedUniv', employee.Bibliothèque);
            return user;
        }

        throw new Error("Identifiants incorrects ou utilisateur non enregistré sur ce site.");
    },
    getCurrentUser() {
        return JSON.parse(localStorage.getItem('biblio_session'));
    },
    logout() {
        localStorage.removeItem('biblio_session');
        window.location.href = 'login.html';
    }
};

// Initialisation globale
DataService.init();
window.DataService = DataService;
