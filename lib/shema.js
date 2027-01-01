// Tabele se prave same pri prvom spajanju (postojeće se ne diraju).
const OPCIJE = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci'

export const SHEMA = [
  `CREATE TABLE IF NOT EXISTS korisnici (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    ime VARCHAR(100) NOT NULL,
    email VARCHAR(191) NOT NULL UNIQUE,
    sifra VARCHAR(100) NOT NULL,
    created_at DATETIME(3) NOT NULL
  ) ${OPCIJE}`,
  `CREATE TABLE IF NOT EXISTS aktivnosti (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    tip VARCHAR(20) NOT NULL,
    naziv VARCHAR(200) NOT NULL,
    opis TEXT NOT NULL,
    zavrsen BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME(3) NOT NULL,
    INDEX (user_id, tip, created_at),
    FOREIGN KEY (user_id) REFERENCES korisnici (id) ON DELETE CASCADE
  ) ${OPCIJE}`,
  `CREATE TABLE IF NOT EXISTS troskovi (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    tip VARCHAR(20) NOT NULL,
    iznos DECIMAL(10,2) NOT NULL,
    mjesec VARCHAR(10) NOT NULL,
    godina SMALLINT UNSIGNED NOT NULL,
    placeno BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME(3) NOT NULL,
    INDEX (user_id, tip),
    FOREIGN KEY (user_id) REFERENCES korisnici (id) ON DELETE CASCADE
  ) ${OPCIJE}`,
]
