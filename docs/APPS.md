# Applications Android (APK) et Windows (.exe)

À chaque release publiée (`bash tools/release.sh vX.XX`), le workflow **Apps (APK + EXE)** (`.github/workflows/build-apps.yml`) compile et ajoute à la release :

- `The-Infected-Grounds-Setup-X.XX.exe` : installateur Windows (Electron, jeu embarqué, hors ligne). Windows peut afficher « SmartScreen » car l'installateur n'est pas signé : *Informations complémentaires › Exécuter quand même*.
- `The-Infected-Grounds-X.XX.apk` : application Android (Capacitor, jeu embarqué, hors ligne). À installer en autorisant « sources inconnues ».

Relancer à la main : GitHub › Actions › *Apps (APK + EXE)* › *Run workflow*, avec le tag (ex. `v0.94`).

## Mises à jour de l'APK
Sans clé de signature enregistrée, chaque APK est signé avec une clé temporaire : Android refuse de l'installer *par-dessus* l'ancienne version (il faut la désinstaller, la sauvegarde du jeu est alors perdue : exporte-la d'abord). Pour des mises à jour propres, crée une clé une fois :

```bash
keytool -genkeypair -keystore c02.jks -alias c02 -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=By C02, OU=C02 Team, O=By C02"
base64 -w0 c02.jks   # (macOS : base64 -i c02.jks)
```

Puis dans GitHub › Settings › Secrets and variables › Actions, ajoute `ANDROID_KEYSTORE_B64` (le texte base64), `ANDROID_KEYSTORE_PASSWORD` et `ANDROID_KEY_ALIAS` (`c02`). Garde `c02.jks` précieusement : sans lui, plus de mise à jour possible.

## Signature « By C02 »
L'éditeur affiché est **By C02** : champ éditeur de l'installateur Windows (propriétés du fichier) et certificat de l'APK (`CN=By C02`). Ce nom est une identité déclarée : Windows SmartScreen et Android ne la reconnaissent comme « de confiance » qu'avec un certificat payant délivré par une autorité (certificat de signature de code Windows, ~100-400 €/an ; compte Google Play pour Android).
