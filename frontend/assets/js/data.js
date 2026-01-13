/**
 * Données de test alignées sur le schéma du projet (UGB / UAD)
 * Schéma: 
 * - ETUDIANT (IdEtud, nom, adresse, université, spécialité, nbreEmprunts)
 * - OUVRAGE (IdOuv, titre, #Auteur, éditeur, année, domaine, stock, site)
 * - AUTEUR (IdAut, nom_auteur)
 * - PRET (#Ouvg, #Etud, date_emprunt, date_retour)
 * - EMPLOYE (IdEmp, nom, adresse, statut, Bibliothèque)
 */

window.mockAuteurs = [
    { id: 'AUT001', nom: 'Thomas H. Cormen' },
    { id: 'AUT002', nom: 'Jean Dieudonné' },
    { id: 'AUT003', nom: 'Richard Feynman' },
    { id: 'AUT004', nom: 'Paula Bruice' },
    { id: 'AUT005', nom: 'C.J. Date' },
    { id: 'AUT006', nom: 'James Watson' }
];

window.mockStudents = [
    { id: 'ETU001', nom: 'Amadou Diallo', adresse: 'Sanar, Saint-Louis', universite: 'UGB', specialite: 'Informatique', nbreEmprunts: 2 },
    { id: 'ETU002', nom: 'Fatou Sow', adresse: 'Bambey, Diourbel', universite: 'UAD', specialite: 'Mathématiques', nbreEmprunts: 1 },
    { id: 'ETU003', nom: 'Moussa Ndiaye', adresse: 'Bango, Saint-Louis', universite: 'UGB', specialite: 'Physique', nbreEmprunts: 0 },
    { id: 'ETU004', nom: 'Aissatou Ba', adresse: 'Dakar, Plateau', universite: 'UAD', specialite: 'Chimie', nbreEmprunts: 1 },
    { id: 'ETU005', nom: 'Ibrahima Fall', adresse: 'Sanar Peulh, Saint-Louis', universite: 'UGB', specialite: 'Biologie', nbreEmprunts: 0 },
    { id: 'ETU006', nom: 'Mariama Diop', adresse: 'Bambey Sérère, Diourbel', universite: 'UAD', specialite: 'Informatique', nbreEmprunts: 0 }
];

window.mockOuvrages = [
    { id: 'OUV001', titre: 'Introduction aux Algorithmes', idAut: 'AUT001', editeur: 'Dunod', annee: 2020, domaine: 'Informatique', stock: 5, site: 'UGB' },
    { id: 'OUV002', titre: 'Analyse Mathématique', idAut: 'AUT002', editeur: 'Hermann', annee: 2018, domaine: 'Mathématiques', stock: 3, site: 'UAD' },
    { id: 'OUV003', titre: 'Physique Quantique', idAut: 'AUT003', editeur: 'Pearson', annee: 2019, domaine: 'Physique', stock: 2, site: 'UGB' },
    { id: 'OUV004', titre: 'Chimie Organique', idAut: 'AUT004', editeur: 'De Boeck', annee: 2021, domaine: 'Chimie', stock: 4, site: 'UAD' },
    { id: 'OUV005', titre: 'Base de Données', idAut: 'AUT005', editeur: 'Eyrolles', annee: 2022, domaine: 'Informatique', stock: 6, site: 'UGB' },
    { id: 'OUV006', titre: 'Biologie Moléculaire', idAut: 'AUT006', editeur: 'Flammarion', annee: 2017, domaine: 'Biologie', stock: 3, site: 'UAD' }
];

window.mockEmprunts = [
    { idOuv: 'OUV001', idEtud: 'ETU001', date_emprunt: '2025-01-05', date_retour: null, site: 'UGB' },
    { idOuv: 'OUV002', idEtud: 'ETU002', date_emprunt: '2025-01-03', date_retour: null, site: 'UAD' },
    { idOuv: 'OUV005', idEtud: 'ETU001', date_emprunt: '2025-01-08', date_retour: null, site: 'UGB' },
    { idOuv: 'OUV004', idEtud: 'ETU004', date_emprunt: '2025-01-10', date_retour: null, site: 'UAD' }
];

window.mockEmployes = [
    { idEmp: 'EMP001', nom: 'Samba Ka', adresse: 'Saint-Louis', statut: 'Bibliothécaire', Bibliothèque: 'UGB' },
    { idEmp: 'EMP002', nom: 'Abdoulaye Diop', adresse: 'Bambey', statut: 'Gestionnaire', Bibliothèque: 'UAD' }
];