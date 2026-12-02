# Modèle Prédictif d'Inondation — La Sienne (Cérences / Hyenville)

Système de prévision hydrologique à **7 jours** pour la station **La Sienne à Cérences (`I711101001`)** avec prise en compte du contexte estuarien pour **Hyenville** (marée du Havre de la Sienne, pression atmosphérique / surcote barométrique, vent d'ouest et niveau de la Soulles).

Conçu avec une **priorité sécurité (zéro faux négatif)** et une **interface web/mobile ultra-simple** pour des personnes non scientifiques.

> **Avertissement :** Outil personnel d'aide à la décision. Ne remplace jamais les vigilances officielles (Météo-France, Vigicrues, Préfecture de la Manche).

---

## Architecture en 2 étages (J+1 à J+7)

* **J+1 à J+4 — Prévision précise :** 3 modèles météo (**Météo-France AROME/ARPEGE**, **ECMWF IFS**, **NOAA GFS**) + **51 scénarios ECMWF Ensemble**.
* **J+5 à J+7 — Veille semaine :** **51 scénarios de l'Ensemble ECMWF** + ECMWF/GFS pour repérer les perturbations à risque plusieurs jours à l'avance.
* **Seuils à Cérences :** **2,50 m** (Vigilance) · **2,80 m** (Pré-alerte forte) · **3,00 m** (Inondation Hyenville), modulés automatiquement par le **coefficient de marée** (Havre de la Sienne) et la **surcote barométrique**.

---

## Utilisation locale (Mac / PC)

### 1. Mettre à jour la prévision à 7 jours
```bash
.venv/bin/python3 src/predict.py
```

### 2. Ouvrir le tableau de bord interactif
Double-cliquez simplement sur `web/index.html` (fonctionne directement sans serveur grâce au bundle généré automatiquement dans `web/data/forecast_bundle.js`).

---

## Déploiement Cloud gratuit (0 €/mois) + App iPhone + Notifications multi-utilisateurs

Le projet contient déjà le workflow GitHub Actions prêt à l'emploi : `.github/workflows/update_forecast.yml`.

### Étape 1 — Mettre le dossier sur GitHub
1. Créez un dépôt GitHub (public pour GitHub Pages gratuit, ou privé avec Cloudflare Pages).
2. Poussez ce dossier (incluez `models/sienne_models.joblib`, `src/`, `web/`, `requirements.txt` et `.github/`).

### Étape 2 — Publier l'application Web / iPhone (PWA)
* **GitHub Pages (le plus simple) :** dans *Settings → Pages*, choisissez *Deploy from a branch → main → /web* (ou utilisez Cloudflare Pages en pointant vers le dossier `web`).
* **Sur chaque iPhone (famille / voisins) :** ouvrez l'URL dans **Safari** → bouton **Partager** → **Sur l'écran d'accueil**. Une icône « Crue Sienne » s'installe comme une vraie app !

### Étape 3 — Activer les notifications push sur iPhone pour plusieurs personnes
Dans GitHub (*Settings → Secrets and variables → Actions*), ajoutez au choix :
* **Option A — `ntfy` (recommandé, gratuit, 2 min sur iPhone) :**
  1. Choisissez un nom de canal secret (ex. `sienne-hyenville-9482`).
  2. Ajoutez le secret GitHub `NTFY_TOPIC` = `sienne-hyenville-9482` (et `DASHBOARD_URL` = l'URL de votre tableau de bord).
  3. Chaque personne installe l'app gratuite **ntfy** (App Store / Google Play) et s'abonne au canal `sienne-hyenville-9482`.
* **Option B — Groupe Telegram (famille / voisins) :**
  1. Créez un bot via `@BotFather` et ajoutez-le dans un groupe Telegram.
  2. Ajoutez les secrets `TELEGRAM_BOT_TOKEN` et `TELEGRAM_CHAT_ID`.

GitHub Actions exécute automatiquement `python src/predict.py --notify` toutes les 4 heures, met à jour le tableau de bord et envoie une notification push dès qu'un jour passe en **JAUNE / ORANGE / ROUGE**.

---

## Ré-entraîner les modèles (ex. une fois par an)
```bash
.venv/bin/python3 src/fetch_data.py
.venv/bin/python3 src/train_models.py
```
