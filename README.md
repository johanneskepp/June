# June

Movement for people who live with pain. En app för Google Play och App Store, byggd med [Capacitor](https://capacitorjs.com) från samma kod som webbversionen. Uppsättningen är densamma som för Unthink 1000.

All data stannar på användarens telefon. Det finns ingen server, inget konto och ingen analys, och appen fungerar helt offline.

## Var saker ligger

| Sökväg | Vad |
|---|---|
| `www/index.html` | Hela appen: logik, design och tre språk (sv, en, es) |
| `www/` | Typsnitt, PDF-bibliotek, introfilm, ikoner och integritetspolicy, allt inbyggt i appen |
| `android/`, `ios/` | De inbyggda projekten (Capacitor 8, iOS med Swift Package Manager) |
| `assets/` | Källbilder för ikon och startskärm. Kör `npm run assets` efter ändring |
| `docs/` | Integritetspolicyn som webbsida (GitHub Pages), länkas från butikerna |
| `.github/workflows/android.yml` | Bygger vid varje push och laddar upp till intern testning på Play |
| `.github/workflows/ios.yml` | Körs för hand och laddar upp till TestFlight |

App-id: `com.junemovement.app`. Det går att ändra i `capacitor.config.json` och `android/app/build.gradle` fram till första uppladdningen, men aldrig efter det.

## Integritetspolicy på webben

Butikerna kräver en länk till policyn.

1. Gå till Settings, Pages, välj *Deploy from a branch*, sedan `main` och `/docs`.
2. Länken blir `https://johanneskepp.github.io/June/privacy.html`.
3. Fyll i de markerade fälten (datum, namn och kontakt) i både `docs/privacy.html` och `www/privacy.html`.

## Google Play

1. **Lägg in hemligheter** i GitHub (Settings, Secrets and variables, Actions): `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD` (från nyckelfilen) och `PLAY_SERVICE_ACCOUNT_JSON` (samma tjänstekonto som Unthink).
2. **Skapa appen** i Play Console med namnet June och standardspråk Svenska eller Engelska.
3. **Ge tjänstekontot behörighet** till June under Users and permissions.
4. **Första paketet laddas upp för hand.** Kör *Android build* under Actions, ladda ner artefakten `june-play-bundle` och ladda upp `app-release.aab` under Internal testing. Därefter sköts uppladdningen automatiskt.
5. **Store-sidan:**
   - **Datasäkerhet:** ingen data samlas in, ingen data delas.
   - **Hälsoappar:** deklarera fitness eller välbefinnande, inte medicinsk.
   - **Målgrupp:** 16 år och äldre.
   - **Integritetspolicy:** länka till `docs`-länken ovan.
6. **Testning:** personliga konton måste köra slutet test (12 testare i 14 dagar) innan produktion.

Vill du testa på din egen Android-telefon finns `june-apk` under Artifacts efter varje bygge.

## App Store

1. **Skapa appen** i App Store Connect med bundle-id `com.junemovement.app` (registrera det först under Certificates, Identifiers & Profiles).
2. **Lägg in hemligheter:** `ASC_KEY_P8`, `ASC_KEY_ID`, `ASC_ISSUER_ID` och `APPLE_TEAM_ID`. Samma API-nyckel som för Unthink fungerar.
3. **Bygg:** kör *iOS build* under Actions. Bygget hamnar i TestFlight efter några minuter.
4. **App Privacy:** data samlas inte in. **Kategori:** Health & Fitness.
5. **Granskningsanteckning:** beskriv att June fungerar offline, bygger egna pass efter dagsformen och exporterar PDF-rapporter (Apple granskar appar som liknar webbsidor hårdare, riktlinje 4.2).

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

Skärmbilder i 1080×1920 finns i `www/icons/shot-*.png`.

## Ändra appen

Ändra i `www/` och pusha. Android byggs automatiskt, och iOS byggs när du kör flödet för hand.
