-- MySQL Initialization for UAD Site
-- Database: uad_db

SET FOREIGN_KEY_CHECKS = 0;

-- Table: AUTEUR
CREATE TABLE IF NOT EXISTS AUTEUR (
    IdAut INT PRIMARY KEY,
    nom_auteur VARCHAR(100)
);

-- Table: EMPLOYE_uad
CREATE TABLE IF NOT EXISTS EMPLOYE_uad (
    IdEmp INT PRIMARY KEY,
    nom VARCHAR(100),
    adresse VARCHAR(255),
    statut VARCHAR(50),
    Bibliotheque VARCHAR(50)
    -- MySQL doesn't fully support CHECK constraints in older versions, but useful for doc
);

-- Table: ETUDIANT_uad
CREATE TABLE IF NOT EXISTS ETUDIANT_uad (
    IdEtud INT PRIMARY KEY,
    nom VARCHAR(100),
    adresse VARCHAR(255),
    universite VARCHAR(50),
    specialite VARCHAR(100),
    nbreEmprunts INT DEFAULT 0
);

-- Table: OUVRAGE_uad
CREATE TABLE IF NOT EXISTS OUVRAGE_uad (
    IdOuv INT PRIMARY KEY,
    titre VARCHAR(200),
    IdAut INT,
    editeur VARCHAR(100),
    annee INT,
    domaine VARCHAR(100),
    stock INT,
    site VARCHAR(50),
    FOREIGN KEY (IdAut) REFERENCES AUTEUR(IdAut)
);

-- Table: PRET
-- Managed by origin university (UAD students' loans)
CREATE TABLE IF NOT EXISTS PRET (
    IdOuv INT,
    IdEtud INT,
    date_emprunt DATE,
    date_retour DATE,
    PRIMARY KEY (IdOuv, IdEtud, date_emprunt),
    FOREIGN KEY (IdEtud) REFERENCES ETUDIANT_uad(IdEtud)
    -- No FK on IdOuv to allow remote books
);

SET FOREIGN_KEY_CHECKS = 1;

-- Data Seeding

-- Authors (Replicated)
INSERT INTO AUTEUR VALUES (1, 'Victor Hugo'), (2, 'Chinua Achebe'), (3, 'Mariama Ba');

-- Employees (2)
INSERT INTO EMPLOYE_uad VALUES (1, 'Ibrahima Gaye', 'Bambey', 'Responsable', 'UAD');
INSERT INTO EMPLOYE_uad VALUES (2, 'Awa Diouf', 'Diourbel', 'Agent', 'UAD');

-- Students (3)
INSERT INTO ETUDIANT_uad VALUES (1, 'Modou Seck', 'Campus UAD', 'UAD', 'Sante', 0);
INSERT INTO ETUDIANT_uad VALUES (2, 'Khady Toure', 'Bambey', 'UAD', 'Economie', 0);
INSERT INTO ETUDIANT_uad VALUES (3, 'Oumar Sy', 'Thies', 'UAD', 'Droit', 0);

-- Works (Books)
INSERT INTO OUVRAGE_uad VALUES (1, 'Things Fall Apart', 2, 'Penguin', 1958, 'Litterature', 4, 'UAD');
INSERT INTO OUVRAGE_uad VALUES (2, 'Programmation Web', 1, 'Eyrolles', 2024, 'Informatique', 10, 'UAD');
