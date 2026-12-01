# FlashLearn

Mobilní aplikace na učení pomocí kartiček. Vytvoříš si balíček (slovíčka, pojmy do školy, cokoliv), procvičuješ ho otáčením kartiček a aplikace si pamatuje, jak ti to jde. Všechno se ukládá jen do telefonu, takže funguje offline a nepotřebuje registraci.

<p align="center">
  <img src="docs/screenshots/balicky.jpg" width="200" alt="Seznam balíčků kartiček">
  <img src="docs/screenshots/uceni.jpg" width="200" alt="Procvičování: otočená kartička s odpovědí a tlačítky Znám a Neznám">
  <img src="docs/screenshots/statistiky.jpg" width="200" alt="Statistiky: počet kartiček, úspěšnost a poslední aktivita">
  <img src="docs/screenshots/novy-balicek.jpg" width="200" alt="Vytvoření nového balíčku">
</p>

## Co umí

- **Balíčky kartiček**: vytvoření, úprava a smazání balíčku i jednotlivých kartiček.
- **Procvičování**: klepnutím otočíš kartičku a označíš „Znám“ nebo „Neznám“. Na konci uvidíš úspěšnost a můžeš kolo zopakovat.
- **Statistiky**: celkový počet kartiček, průměrná úspěšnost a poslední procvičené balíčky.
- **Připomínka**: když se den neučíš, aplikace ti pošle notifikaci (jen iOS a Android).
- **Offline**: data jsou uložená v zařízení přes AsyncStorage, nic se neposílá na server.

## Technologie

| Oblast | Použito |
|---|---|
| Framework | React Native 0.81, Expo SDK 54 |
| Navigace | Expo Router (souborový routing, taby) |
| Jazyk | TypeScript |
| Úložiště | AsyncStorage |
| Notifikace | expo-notifications |

## Struktura

```
app/
├── (tabs)/
│   ├── index.tsx      # seznam balíčků
│   └── stats.tsx      # statistiky
├── new-deck.tsx       # nový balíček
├── edit-deck.tsx      # úprava balíčku
└── study.tsx          # procvičování
storage/
├── decks.ts           # balíčky a výsledky (AsyncStorage)
└── notifications.ts   # denní připomínka
```

## Spuštění

Potřebuješ Node.js 20 nebo novější a v telefonu aplikaci [Expo Go](https://expo.dev/go).

```bash
npm install
npx expo start
```

Pak naskenuj QR kód v Expo Go, nebo zmáčkni `i` (iOS simulátor), `a` (Android emulátor) či `w` (prohlížeč).

## Autor

Tomáš Kubíček · [GitHub](https://github.com/tesacek) · [LinkedIn](https://www.linkedin.com/in/tom%C3%A1%C5%A1-kub%C3%AD%C4%8Dek-bb9385278)

Aplikaci jsem stavěl s pomocí AI nástrojů. Návrh, rozhodnutí a testování jsou moje.

## Licence

[MIT](LICENSE)
