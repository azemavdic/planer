# Planer

Kućne aktivnosti (Kuća, Mama, Posao) i praćenje računa. Next.js, MongoDB, next-auth.

## Pokretanje

```bash
cp .env.example .env.local   # pa popuniti vrijednosti
npm install
npm run dev
```

## Objava (Netlify)

U Environment variables upisati `MONGODB`, `SECRET`, `NEXTAUTH_URL` i
`REGISTRACIJA_OTVORENA` (`true` samo dok se pravi novi nalog). Node 22 (`.nvmrc`).

## Migracija postojećih podataka

Podaci iz starih kolekcija moraju se jednom kopirati u nove, **prije** objave ove verzije.

1. Napraviti backup baze.
2. `npm run migracija` (probni prolaz).
3. `npm run migracija -- --primijeni`

Stare kolekcije ostaju netaknute.

## Provjere

```bash
npm run lint
npm run build
```
