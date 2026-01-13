-- PostgreSQL Initialization for UGB Site
-- Database: ugb_db

-- Table: AUTEUR (Replicated for simplicity or assume availability)
CREATE TABLE AUTEUR (
    IdAut INT PRIMARY KEY,
    nom_auteur VARCHAR(100)
);

-- Table: EMPLOYE_ugb
CREATE TABLE EMPLOYE_ugb (
    IdEmp INT PRIMARY KEY,
    nom VARCHAR(100),
    adresse VARCHAR(255),
    statut VARCHAR(50),
    Bibliotheque VARCHAR(50) CHECK (Bibliotheque = 'UGB')
);

-- Table: ETUDIANT_ugb
CREATE TABLE ETUDIANT_ugb (
    IdEtud INT PRIMARY KEY,
    nom VARCHAR(100),
    adresse VARCHAR(255),
    universite VARCHAR(50) CHECK (universite = 'UGB'),
    specialite VARCHAR(100),
    nbreEmprunts INT DEFAULT 0
);

-- Table: OUVRAGE_ugb
CREATE TABLE OUVRAGE_ugb (
    IdOuv INT PRIMARY KEY,
    titre VARCHAR(200),
    IdAut INT,
    editeur VARCHAR(100),
    annee INT,
    domaine VARCHAR(100),
    stock INT,
    site VARCHAR(50) CHECK (site = 'UGB'),
    FOREIGN KEY (IdAut) REFERENCES AUTEUR(IdAut)
);

-- Table: PRET
CREATE TABLE PRET (
    IdOuv INT,
    IdEtud INT,
    date_emprunt DATE,
    date_retour DATE,
    PRIMARY KEY (IdOuv, IdEtud, date_emprunt),
    FOREIGN KEY (IdEtud) REFERENCES ETUDIANT_ugb(IdEtud)
);

-- Data Seeding

-- Authors
INSERT INTO AUTEUR VALUES (1, 'Victor Hugo'), (2, 'Chinua Achebe'), (3, 'Mariama Ba');

-- Employees (2)
INSERT INTO EMPLOYE_ugb VALUES (1, 'Moussa Diop', 'Saint-Louis', 'Bibliothecaire', 'UGB');
INSERT INTO EMPLOYE_ugb VALUES (2, 'Fatou Ndiaye', 'Saint-Louis', 'Archiviste', 'UGB');

-- Students (3)
INSERT INTO ETUDIANT_ugb VALUES (1, 'Amadou Sow', 'Village UGB', 'UGB', 'Informatique', 0);
INSERT INTO ETUDIANT_ugb VALUES (2, 'Aminata Fall', 'Sanar', 'UGB', 'Mathematiques', 0);
INSERT INTO ETUDIANT_ugb VALUES (3, 'Cheikh Gueye', 'Saint-Louis', 'UGB', 'Geographie', 0);

-- Works (Books)
INSERT INTO OUVRAGE_ugb VALUES (1, 'Une si longue lettre', 3, 'NEA', 1979, 'Litterature', 5, 'UGB');
INSERT INTO OUVRAGE_ugb VALUES (2, 'Les Miserables', 1, 'Gallimard', 1862, 'Litterature', 2, 'UGB');
