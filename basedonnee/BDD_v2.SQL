

--------------------------------------------MYSQL---------------------------------------

------------------------------------------Schéma Global--------------------------------

-- =========================
-- TABLE : AUTEUR
-- =========================
CREATE TABLE AUTEUR (
    IdAut INT PRIMARY KEY,
    nom_auteur VARCHAR(100) NOT NULL
);

-- =========================
-- TABLE : EMPLOYE
-- =========================
CREATE TABLE EMPLOYE (
    IdEmp INT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    adresse VARCHAR(150),
    statut VARCHAR(50),
    Bibliotheque VARCHAR(50) NOT NULL
);

-- =========================
-- TABLE : ETUDIANT
-- =========================
CREATE TABLE ETUDIANT (
    IdEtud INT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    adresse VARCHAR(150),
    universite VARCHAR(10) NOT NULL CHECK (universite IN ('UAD', 'UGB')),
    specialite VARCHAR(100),
    nbreEmprunts INT DEFAULT 0 CHECK (nbreEmprunts >= 0)
);

-- =========================
-- TABLE : OUVRAGE
-- =========================
CREATE TABLE OUVRAGE (
    IdOuv INT PRIMARY KEY,
    titre VARCHAR(150) NOT NULL,
    Auteur INT NOT NULL,
    editeur VARCHAR(100),
    annee INT,
    domaine VARCHAR(50),
    stock INT DEFAULT 0 CHECK (stock >= 0),
    site VARCHAR(10) NOT NULL CHECK (site IN ('UAD', 'UGB')),
    CONSTRAINT fk_ouvrage_auteur
        FOREIGN KEY (Auteur)
        REFERENCES AUTEUR(IdAut)
);

-- =========================
-- TABLE : PRET
-- =========================
CREATE TABLE PRET (
    Ouvg INT NOT NULL,
    Etud INT NOT NULL,
    date_emprunt DATE NOT NULL,
    date_retour DATE,
    CONSTRAINT pk_pret PRIMARY KEY (Ouvg, Etud, date_emprunt),
    CONSTRAINT fk_pret_ouvrage
        FOREIGN KEY (Ouvg)
        REFERENCES OUVRAGE(IdOuv),
    CONSTRAINT fk_pret_etudiant
        FOREIGN KEY (Etud)
        REFERENCES ETUDIANT(IdEtud),
    CONSTRAINT chk_dates
        CHECK (date_retour IS NULL OR date_retour >= date_emprunt)
);

-------------------------------------------------------------------------------------------

------------------------------------schémas de placement----------------------------------------------- 

-- ------------------------------------ UGB--------------------------------------

--1 Base

CREATE DATABASE ugb_db;
USE ugb_db;

--2 Tables

--AUTEUR

CREATE TABLE AUTEUR (
  IdAut INT PRIMARY KEY,
  nom_auteur VARCHAR(100)
);

--EMPLOYE_ugb

CREATE TABLE EMPLOYE_ugb (
  num INT AUTO_INCREMENT,
  IdEmp VARCHAR(20) UNIQUE,
  nom VARCHAR(100),
  adresse VARCHAR(255),
  statut VARCHAR(50),
  Bibliotheque VARCHAR(10) DEFAULT 'UGB',
  PRIMARY KEY (IdEmp)
);


--ETUDIANT_ugb

CREATE TABLE ETUDIANT_ugb (
  num INT AUTO_INCREMENT,
  IdEtud VARCHAR(20) UNIQUE,
  nom VARCHAR(100),
  adresse VARCHAR(255),
  universite VARCHAR(10) DEFAULT 'UGB',
  specialite VARCHAR(100),
  nbreEmprunts INT DEFAULT 0,
  PRIMARY KEY (IdEtud)
);

--OUVRAGE_ugb

CREATE TABLE OUVRAGE_ugb (
  IdOuv INT PRIMARY KEY,
  titre VARCHAR(200),
  IdAut INT,
  editeur VARCHAR(100),
  annee INT,
  domaine VARCHAR(100),
  stock INT,
  site VARCHAR(10) DEFAULT 'UGB',
  FOREIGN KEY (IdAut) REFERENCES AUTEUR(IdAut)
);


--PRET_ugb

CREATE TABLE PRET_ugb (
  IdOuv INT,
  IdEtud VARCHAR(20),
  date_emprunt DATE,
  date_retour DATE,
  PRIMARY KEY (IdOuv, IdEtud, date_emprunt),
  FOREIGN KEY (IdOuv) REFERENCES OUVRAGE_ugb(IdOuv),
  FOREIGN KEY (IdEtud) REFERENCES ETUDIANT_ugb(IdEtud)
);




--Génération AUTOMATIQUE des IDs

--Étudiant (AFTER INSERT)

DELIMITER $$

CREATE TRIGGER gen_id_etud_ugb
AFTER INSERT ON ETUDIANT_ugb
FOR EACH ROW
BEGIN
  UPDATE ETUDIANT_ugb
  SET IdEtud = CONCAT('IDETUD_', LPAD(NEW.num, 3, '0'))
  WHERE num = NEW.num;
END$$

CREATE TRIGGER gen_id_emp_ugb
AFTER INSERT ON EMPLOYE_ugb
FOR EACH ROW
BEGIN
  UPDATE EMPLOYE_ugb
  SET IdEmp = CONCAT('IDEMP_', LPAD(NEW.num, 3, '0'))
  WHERE num = NEW.num;
END$$

DELIMITER ;



--Insertion SANS ID

INSERT INTO ETUDIANT_ugb (nom, adresse, universite, specialite)
VALUES
('Fatou Sow','Sanar','UGB','Informatique'),
('Ibrahima Fall','Sor','UGB','Mathématiques');

INSERT INTO EMPLOYE_ugb (nom, adresse, statut, Bibliotheque)
VALUES
('Mamadou Diallo','Saint-Louis','Bibliothécaire','UGB'),
('Awa Ndiaye','Sor','Archiviste','UGB');

--AVANT EMPRUNT

--Vérifications de gestion

DELIMITER $$

CREATE TRIGGER verif_emprunt_ugb
BEFORE INSERT ON PRET_ugb
FOR EACH ROW
BEGIN
  DECLARE stock_dispo INT;
  DECLARE nb INT;

  SELECT stock INTO stock_dispo FROM OUVRAGE_ugb WHERE IdOuv = NEW.IdOuv;
  SELECT nbreEmprunts INTO nb FROM ETUDIANT_ugb WHERE IdEtud = NEW.IdEtud;

  IF stock_dispo <= 0 THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Ouvrage indisponible à UGB';
  END IF;

  IF nb >= 5 THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Nombre maximum d’emprunts atteint';
  END IF;
END$$




--APRÈS EMPRUNT

--Mise à jour automatique


CREATE TRIGGER apres_emprunt_ugb
AFTER INSERT ON PRET_ugb
FOR EACH ROW
BEGIN
  UPDATE OUVRAGE_ugb SET stock = stock - 1 WHERE IdOuv = NEW.IdOuv;
  UPDATE ETUDIANT_ugb SET nbreEmprunts = nbreEmprunts + 1 WHERE IdEtud = NEW.IdEtud;
END$$



--APRÈS RETOUR
--Suppression d’un prêt

CREATE TRIGGER apres_retour_ugb
AFTER DELETE ON PRET_ugb
FOR EACH ROW
BEGIN
  UPDATE OUVRAGE_ugb SET stock = stock + 1 WHERE IdOuv = OLD.IdOuv;
  UPDATE ETUDIANT_ugb SET nbreEmprunts = nbreEmprunts - 1 WHERE IdEtud = OLD.IdEtud;
END$$

DELIMITER ;



-----------------------------------------UAD----------------------------------------------

CREATE DATABASE uad_db;
USE uad_db;


CREATE TABLE AUTEUR (
  IdAut INT PRIMARY KEY,
  nom_auteur VARCHAR(100)
);


CREATE TABLE EMPLOYE_uad (
  num INT AUTO_INCREMENT,
  IdEmp VARCHAR(20) UNIQUE,
  nom VARCHAR(100),
  adresse VARCHAR(255),
  statut VARCHAR(50),
  Bibliotheque VARCHAR(10) DEFAULT 'UAD',
  PRIMARY KEY (IdEmp)
);


CREATE TABLE ETUDIANT_uad (
  num INT AUTO_INCREMENT,
  IdEtud VARCHAR(20) UNIQUE,
  nom VARCHAR(100),
  adresse VARCHAR(255),
  universite VARCHAR(10) DEFAULT 'UAD',
  specialite VARCHAR(100),
  nbreEmprunts INT DEFAULT 0,
  PRIMARY KEY (IdEtud)
);


CREATE TABLE OUVRAGE_uad (
  IdOuv INT PRIMARY KEY,
  titre VARCHAR(200),
  IdAut INT,
  editeur VARCHAR(100),
  annee INT,
  domaine VARCHAR(100),
  stock INT,
  site VARCHAR(10) DEFAULT 'UAD',
  FOREIGN KEY (IdAut) REFERENCES AUTEUR(IdAut)
);


CREATE TABLE PRET_uad (
  IdOuv INT,
  IdEtud VARCHAR(20),
  date_emprunt DATE,
  date_retour DATE,
  PRIMARY KEY (IdOuv, IdEtud, date_emprunt),
  FOREIGN KEY (IdOuv) REFERENCES OUVRAGE_uad(IdOuv),
  FOREIGN KEY (IdEtud) REFERENCES ETUDIANT_uad(IdEtud)
);


------------------------------------------Génération AUTOMATIQUE des IDs---------------------------
DELIMITER $$

CREATE TRIGGER gen_id_etud_uad
AFTER INSERT ON ETUDIANT_uad
FOR EACH ROW
BEGIN
  UPDATE ETUDIANT_uad
  SET IdEtud = CONCAT('IDETUD_', LPAD(NEW.num, 3, '0'))
  WHERE num = NEW.num;
END$$

CREATE TRIGGER gen_id_emp_uad
AFTER INSERT ON EMPLOYE_uad
FOR EACH ROW
BEGIN
  UPDATE EMPLOYE_uad
  SET IdEmp = CONCAT('IDEMP_', LPAD(NEW.num, 3, '0'))
  WHERE num = NEW.num;
END$$

DELIMITER ;
--------------------------------Insertion SANS ID--------------------------

INSERT INTO ETUDIANT_uad (nom, adresse, universite, specialite)
VALUES
('Aminata Diop','Bambey','UAD','Gestion'),
('Cheikh Ndiaye','Diourbel','UAD','Informatique');

INSERT INTO EMPLOYE_uad (nom, adresse, statut, Bibliotheque)
VALUES
('Moussa Fall','Bambey','Bibliothécaire','UAD'),
('Khady Ba','Diourbel','Archiviste','UAD');



-------------------------------------Avant emprunt------------------------
DELIMITER $$

CREATE TRIGGER verif_emprunt_uad
BEFORE INSERT ON PRET_uad
FOR EACH ROW
BEGIN
  DECLARE stock_dispo INT;
  DECLARE nb INT;

  SELECT stock INTO stock_dispo FROM OUVRAGE_uad WHERE IdOuv = NEW.IdOuv;
  SELECT nbreEmprunts INTO nb FROM ETUDIANT_uad WHERE IdEtud = NEW.IdEtud;

  IF stock_dispo <= 0 THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Ouvrage indisponible à UAD';
  END IF;

  IF nb >= 5 THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Nombre maximum d’emprunts atteint';
  END IF;
END$$

----------------------------Après emprunt---------------------------------
CREATE TRIGGER apres_emprunt_uad
AFTER INSERT ON PRET_uad
FOR EACH ROW
BEGIN
  UPDATE OUVRAGE_uad SET stock = stock - 1 WHERE IdOuv = NEW.IdOuv;
  UPDATE ETUDIANT_uad SET nbreEmprunts = nbreEmprunts + 1 WHERE IdEtud = NEW.IdEtud;
END$$

------------------------------Après retour-----------------------
CREATE TRIGGER apres_retour_uad
AFTER DELETE ON PRET_uad
FOR EACH ROW
BEGIN
  UPDATE OUVRAGE_uad SET stock = stock + 1 WHERE IdOuv = OLD.IdOuv;
  UPDATE ETUDIANT_uad SET nbreEmprunts = nbreEmprunts - 1 WHERE IdEtud = OLD.IdEtud;
END$$

DELIMITER ;
