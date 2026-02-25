# 🎧 Icecast Stream Title Watcher To TXT

Node.js script that monitors an Icecast server and automatically writes the current stream title (mountpoint) into a text file.

Script Node.js permettant de surveiller un serveur Icecast et d’écrire automatiquement le titre du flux (mountpoint) dans un fichier texte.

---

## 🎯 Ideal for / Idéal pour

* OBS overlays
* Streaming overlays
* Radio websites / Sites web radio
* Automation systems / Intégrations automatiques
* Local monitoring / Monitoring local

---

## ⚙️ How It Works / Fonctionnement

The script:

1. Calls the Icecast API (`status-json.xsl`)
2. Searches for a specific mountpoint
3. Retrieves the current stream title
4. Writes the title into a text file
5. Repeats the process every X seconds
6. Keeps running even if an error occurs

Le script :

1. Interroge l’API Icecast (`status-json.xsl`)
2. Recherche un mountpoint spécifique
3. Récupère le titre du flux
4. Écrit le titre dans un fichier texte
5. Répète l’opération toutes les X secondes
6. Continue à fonctionner même en cas d’erreur

---

## 📦 Installation

### 1️⃣ Install Node.js / Installer Node.js

Download / Télécharger :
[https://nodejs.org/](https://nodejs.org/)

---

### 2️⃣ Install dependencies / Installer les dépendances

```bash
npm install axios
```

---

## ▶️ Run the script / Lancer le script

```bash
node index.js
```

The file `meta.txt` will be automatically created and updated.
Le fichier `meta.txt` sera automatiquement créé et mis à jour.

---
