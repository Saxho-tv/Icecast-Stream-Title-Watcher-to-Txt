# 🎧 Icecast Stream Title Watcher To TXT

Script Node.js permettant de surveiller un serveur Icecast et d’écrire automatiquement le titre du flux (mountpoint) dans un fichier texte.

Idéal pour :
- OBS
- Overlays streaming
- Sites web radio
- Intégrations automatiques
- Monitoring local

---

## ⚙️ Fonctionnement

Le script :

1. Interroge l’API Icecast (`status-json.xsl`)
2. Recherche un mountpoint spécifique
3. Récupère le titre du flux
4. Écrit le titre dans un fichier texte
5. Répète l’opération toutes les X secondes
6. Continue à fonctionner même en cas d’erreur

---

## 📦 Installation

### 1️⃣ Installer Node.js

Télécharger : https://nodejs.org/

### 2️⃣ Installer les dépendances

```bash
npm install axios
