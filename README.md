# Planer

Kućne aktivnosti (Kuća, Mama, Posao) i praćenje računa. Next.js, MySQL, Prisma, next-auth.

## Pokretanje lokalno

```bash
cp .env.example .env.local   # pa popuniti vrijednosti
npm install
npm run dev
```

Bazu i korisnika napraviti ručno; tabele prave migracije.

## Baza i migracije (Prisma)

Modeli su u `prisma/schema.prisma`, a migracije u `prisma/migrations/`.

```bash
npm run migrate                            # primijeni postojeće migracije
npm run migrate:new -- --name add_note     # nakon izmjene modela: nova migracija
npm run studio                             # pregled podataka u pregledniku
```

`npm run migrate` se pokreće sam prije `npm run dev` i `npm start`.
`migrate:new` koristi samo lokalno: Prisma pri tome pravi privremenu bazu, pa
korisnik mora imati i pravo `CREATE`/`DROP` na serveru:

```sql
GRANT CREATE, ALTER, DROP, REFERENCES ON *.* TO 'planer'@'localhost';
```

## Objava na Coolify

1. **Baza:** New Resource → Database → MySQL 8. Uključiti planirani backup.
2. **Aplikacija:** New Resource → repozitorij, build pack Railpack, port `3000`.
3. **Environment variables** aplikacije:

| Varijabla | Vrijednost |
|---|---|
| `DATABASE_URL` | interni "MySQL URL" iz baze (`mysql://korisnik:sifra@host:3306/baza`) |
| `SECRET` | dugačak slučajan niz |
| `NEXTAUTH_URL` | javna adresa aplikacije, s `https://` |
| `REGISTRATION_OPEN` | `true` samo dok se pravi nalog, zatim `false` |
| `RAILPACK_NODE_VERSION` | `22` |

Interna adresa radi samo ako su aplikacija i baza na istom Coolify serveru.
Bazu ne treba javno otvarati.

## Pravila za kod

Nazivi, komentari, fajlovi i tabele pišu se na engleskom. Tekst koji vidi korisnik je na bosanskom.

## Provjere

```bash
npm run lint
npm run build
```
