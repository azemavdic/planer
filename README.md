# Planer

Kućne aktivnosti (Kuća, Mama, Posao) i praćenje računa. Next.js, MySQL, next-auth.

## Pokretanje lokalno

```bash
cp .env.example .env.local   # pa popuniti vrijednosti
npm install
npm run dev
```

Tabele se prave same pri prvom spajanju na bazu (`lib/shema.js`).

## Objava na Coolify

1. **Baza:** New Resource → Database → MySQL. Uključiti planirani backup.
2. **Aplikacija:** New Resource → repozitorij, build pack Nixpacks, port `3000`.
3. **Environment variables** aplikacije:

| Varijabla | Vrijednost |
|---|---|
| `DATABASE_URL` | interni "MySQL URL" iz baze (`mysql://korisnik:sifra@host:3306/baza`) |
| `SECRET` | dugačak slučajan niz (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | javna adresa aplikacije, s `https://` |
| `REGISTRACIJA_OTVORENA` | `true` samo dok se pravi nalog, zatim `false` |
| `NIXPACKS_NODE_VERSION` | `22` |

Interna adresa baze radi samo ako su aplikacija i baza na istom Coolify serveru.
Bazu ne treba javno otvarati.

## Provjere

```bash
npm run lint
npm run build
```
