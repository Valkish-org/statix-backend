# STATIX BACKEND - GUIDE D'INSTALLATION

## ÉTAPE 1 : TROUVER LE CHEMIN DE YT-DLP

Ouvrez CMD et tapez :
```
where yt-dlp
```

Exemple de résultat :
```
C:\Users\VotreNom\AppData\Local\Programs\Python\Python312\Scripts\yt-dlp.exe
```

COPIEZ ce chemin complet !

## ÉTAPE 2 : MODIFIER SERVER.JS

1. Ouvrez le fichier `server.js` avec Bloc-notes
2. Trouvez la LIGNE 10 :
   ```javascript
   const YT_DLP_PATH = 'C:\\Python312\\Scripts\\yt-dlp.exe';
   ```
3. Remplacez par VOTRE chemin (avec des doubles backslash \\)

Exemple :
```javascript
const YT_DLP_PATH = 'C:\\Users\\VotreNom\\AppData\\Local\\Programs\\Python\\Python312\\Scripts\\yt-dlp.exe';
```

⚠️ IMPORTANT : Doublez tous les \ en \\

## ÉTAPE 3 : INSTALLER LES DÉPENDANCES

1. Ouvrez CMD dans ce dossier (statix-backend)
2. Tapez :
   ```
   npm install
   ```
3. Attendez (1-2 minutes)

## ÉTAPE 4 : DÉMARRER LE SERVEUR

Dans CMD, tapez :
```
npm start
```

Vous devriez voir :
```
========================================
    STATIX API SERVER
========================================

Serveur: http://localhost:3001
Dossier temp: ...
yt-dlp: OK
```

✅ LE BACKEND EST PRÊT !

NE FERMEZ PAS la fenêtre CMD tant que vous utilisez le site.

## UTILISATION

1. Laissez le backend tourner (CMD ouvert)
2. Ouvrez statix.html dans votre navigateur
3. Collez une URL YouTube
4. Cliquez sur MP3 ou MP4
5. Attendez la conversion
6. Téléchargez !

## PROBLÈMES COURANTS

### Erreur "yt-dlp: NON TROUVE"
→ Le chemin ligne 10 de server.js est incorrect
→ Vérifiez avec : where yt-dlp

### Erreur "Cannot find module"
→ Lancez : npm install

### Erreur "EADDRINUSE"
→ Le port 3001 est déjà utilisé
→ Changez PORT = 3001 en PORT = 3002 dans server.js

## AIDE

Si vous avez un problème, envoyez-moi :
1. Le message d'erreur complet
2. Le résultat de : where yt-dlp
3. Le contenu de la ligne 10 de server.js
