# June

Movement for people who live with pain. En webbapp (PWA) som går att installera på hemskärmen och paketera för Google Play och App Store.

All data sparas lokalt på användarens telefon. Det finns ingen server, inget konto och ingen analys.

## Innehåll

| Fil | Vad |
|---|---|
| `index.html` | Hela appen: logik, design och alla tre språk (sv, en, es) |
| `privacy.html` | Integritetspolicy på tre språk |
| `manifest.webmanifest` | Gör appen installerbar |
| `sw.js` | Offlinestöd. Höj `VERSION` vid varje uppdatering |
| `fonts/`, `vendor/` | Typsnitt och PDF-bibliotek, lokalt (inga anrop till Google eller CDN) |
| `icons/` | Appikoner, maskerbar ikon, delningsbild och tre butiksskärmbilder (1080×1920) |
| `intro.mp4`, `poster.jpg` | Introfilmen som visas under Inställningar |

## Fyll i innan lansering

I `privacy.html` finns markerade fält som måste fyllas i på alla tre språken:

- datum då policyn gäller från
- namn eller företag som tillhandahåller June
- kontaktadress (e-post)

## Lägga upp på webben (GitHub Pages)

1. Skapa ett **tomt, publikt** repo på GitHub, till exempel `johanneskepp/june`.
2. Lägg upp filerna i repots rot (Claude kan pusha när repot finns).
3. Gå till Settings, Pages och välj *Deploy from a branch*, `main` och `/ (root)`.
4. Appen hamnar på `https://johanneskepp.github.io/june/`.

### Egen domän (rekommenderas)

För Google Play-paketet måste filen `/.well-known/assetlinks.json` ligga i **domänens rot**. Det går inte på adressen `github.io/june/`. Köp därför en domän (till exempel `juneapp.se`), lägg den under Settings och Pages och lägg till en fil som heter `CNAME` med domännamnet.

## Google Play

1. Öppna https://www.pwabuilder.com och ange appens adress.
2. Välj **Android**, sedan *Google Play*. Paketnamn till exempel `se.juneapp.app`.
3. Du får en `.aab`-fil, en signeringsnyckel och en `assetlinks.json`.
4. Lägg `assetlinks.json` i `/.well-known/` på din domän. **Spara nyckeln säkert**: utan den kan appen aldrig uppdateras.
5. I Play Console:
   - **Datasäkerhet:** "Ingen data samlas in, ingen data delas".
   - **Hälsoappar:** fyll i deklarationen och välj fitness eller välbefinnande, inte medicinsk.
   - **Integritetspolicy:** länka till `.../privacy.html`.
   - **Testning:** nya personliga utvecklarkonton måste först köra ett slutet test med minst 12 testare i 14 dagar.

## App Store

1. På PWABuilder väljer du **iOS** och laddar ner Xcode-projektet.
2. Det kräver en Mac med Xcode och Apple Developer Program (99 USD per år).
3. I App Store Connect:
   - **Integritet:** "Data samlas inte in".
   - **Kategori:** Hälsa och fitness.
   - **Granskning:** Apple nekar ibland appar som bara är en inslagen webbsida (riktlinje 4.2). June har offlinestöd, egna pass och PDF-export, vilket talar för den. Beskriv det tydligt i granskningsanteckningen.

## Butikstexter

**English**

- *Short:* Gentle movement for people who live with pain, built for how you feel today.
- *Long:* Check in with today's pain and get your day score, a number from 0 to 100 measured against your own normal. June builds a gentle workout for exactly today: choose the time, the place (bed, chair, floor or standing) and what your body needs. It learns what helps you, shows your month in colour and creates a clear report to bring to your doctor. Everything stays on your phone.

**Svenska**

- *Kort:* Skonsam träning för dig som lever med värk, byggd efter hur du mår idag.
- *Lång:* Checka in med dagens värk och få din dagsform, ett tal från 0 till 100 jämfört med din egen vardag. June bygger ett skonsamt pass för just idag: välj tid, plats (säng, stol, golv eller stående) och vad kroppen behöver. June lär sig vad som hjälper dig, visar din månad i färger och tar fram en tydlig rapport till vården. Allt stannar på din telefon.

**Español**

- *Corta:* Ejercicio suave para personas que viven con dolor, pensado para cómo estás hoy.
- *Larga:* Registra tu dolor de hoy y obtén tu forma del día, un número de 0 a 100 comparado con tu propia normalidad. June crea una sesión suave para hoy: elige el tiempo, el lugar (cama, silla, suelo o de pie) y lo que necesita tu cuerpo. Aprende qué te ayuda, muestra tu mes en colores y crea un informe claro para tu médico. Todo se queda en tu teléfono.

## Uppdatera appen

Ändra filerna och höj `VERSION` i `sw.js`, till exempel till `june-v2`. Pusha sedan. Installerade appar hämtar den nya versionen nästa gång de öppnas med nätverk.
