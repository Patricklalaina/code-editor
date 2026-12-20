# IPFS Pad

Éditeur de code web simple : on écrit du code, on choisit le langage, on clique sur **Run**, et le résultat est affiché puis **publié sur IPFS** (CID + lien de passerelle).

- **Frontend** : React 19 + Tailwind CSS 4 + Vite + CodeMirror
- **Backend** : FastAPI (Python)
- **IPFS** : nœud Kubo local (via Docker)

Le frontend et le backend sont deux projets indépendants qui communiquent uniquement par l'API HTTP (`/api`).

## Démarrage rapide

Prérequis : Python 3.11+, Node 20+, Docker (pour le nœud IPFS).

```bash
# 1. Nœud IPFS (optionnel : sans lui, Run fonctionne mais la publication échoue)
docker compose up -d

# 2. Backend  ->  http://localhost:8000  (docs : /docs)
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements-dev.txt
uvicorn app.main:app --reload

# 3. Frontend  ->  http://localhost:5173   (dans un autre terminal)
cd frontend
npm install
npm run dev
```

En développement, Vite redirige `/api` vers `localhost:8000` (voir `frontend/vite.config.js`) : aucune configuration CORS ni URL à écrire.

## Structure

```
ipfs-pad/
├── .github/
│   ├── workflows/ci.yml      # CI : lint, tests, build à chaque pull request
│   ├── rulesets/             # règles de protection de main (versionnées)
│   ├── dependabot.yml        # mises à jour automatiques des dépendances
│   └── pull_request_template.md
├── scripts/protect-main.sh   # applique les règles de protection sur GitHub
├── docker-compose.yml        # nœud IPFS (Kubo)
├── backend/
│   ├── app/
│   │   ├── main.py           # création de l'app, CORS, routeur
│   │   ├── core/config.py    # réglages (variables d'environnement)
│   │   ├── api/              # couche HTTP : routes fines, sans logique métier
│   │   ├── schemas/          # modèles Pydantic (entrées / sorties)
│   │   └── services/         # logique métier : runner, langages, IPFS
│   └── tests/                # pytest
└── frontend/
    ├── scripts/              # contrôle de taille des composants
    └── src/
        ├── components/       # UN composant = UN fichier (≤ 25 lignes)
        │   ├── layout/ ui/ editor/ output/ ipfs/
        ├── hooks/            # état et logique (useEditor, useRunner…)
        ├── api/              # appels HTTP, un module par domaine
        ├── editor/           # thème et langages CodeMirror
        ├── config/           # exemples de code par langage
        └── utils/            # fonctions pures (+ tests)
```

### Conventions

- **Un composant = un fichier, 25 lignes maximum** (commentaires et lignes vides compris). Contrôlé par `npm run check:size`.
- Les composants **affichent**, les **hooks** portent l'état et la logique, `api/` parle au serveur : un composant n'appelle jamais `fetch` directement.
- Côté backend, les **routes** ne font que traduire HTTP vers des appels de **services** ; toute la logique est testable sans serveur.
- Les commentaires de code sont en anglais ; l'interface est en français.

## API

| Méthode | Route               | Rôle                                                       |
| ------- | ------------------- | ---------------------------------------------------------- |
| GET     | `/api/health`       | Sonde de vie                                               |
| GET     | `/api/languages`    | Langages exécutables (détectés sur la machine) + version   |
| POST    | `/api/run`          | Exécute `{ language, code }` → stdout, stderr, code, durée |
| POST    | `/api/ipfs/publish` | Publie `{ language, code, output }` → `{ cid, gateway_url }` |

## Qualité

```bash
# Backend
cd backend && ruff check . && pytest

# Frontend
cd frontend
npm run lint          # ESLint
npm test              # Vitest
npm run check:size    # 25 lignes max par composant
npm run build         # build de production
```

## CI et workflow Git (GitHub Actions)

Tout est décrit dans le dépôt (Git = source de vérité) : le pipeline, les règles de la branche `main` et les mises à jour de dépendances.

**Le principe :** personne ne pousse sur `main`. On travaille sur une branche, on ouvre une pull request, le CI s'exécute, et seule une PR verte peut être fusionnée (squash).

```
branche ──► pull request ──► CI (backend + frontend) ──► « CI passed » ✅ ──► merge (squash) ──► main
```

### Ce que fait le CI (`.github/workflows/ci.yml`)

Il se déclenche à chaque **pull request**, à chaque push sur `main` et manuellement (onglet Actions).

| Job                  | Étapes                                                          |
| -------------------- | --------------------------------------------------------------- |
| Backend (3.11, 3.13) | `ruff check` → `pytest`                                         |
| Frontend (Node 22)   | `npm ci` → ESLint → taille des composants → Vitest → build      |
| **CI passed**        | Résume les jobs : c'est **le seul check exigé** pour fusionner  |

Les runs obsolètes d'une même PR sont annulés, les permissions sont réduites à la lecture, et les dépendances sont mises en cache. La version de Node vient de `frontend/.nvmrc`.

### Protéger `main` (une seule fois)

Les règles d'un dépôt vivent dans les réglages GitHub, pas dans l'arborescence Git : le fichier `.github/rulesets/protect-main.json` doit donc être appliqué une fois.

```bash
gh auth login                                # si ce n'est pas déjà fait
scripts/protect-main.sh OWNER/REPO           # seul : 0 relecture requise
scripts/protect-main.sh OWNER/REPO 1         # en équipe : 1 relecture requise
```

Le script est rejouable : il met à jour la règle si elle existe déjà. Autre option : importer le JSON dans *Settings → Rules → Rulesets → New ruleset → Import a ruleset*.

Règles appliquées sur `main` :

- pull request obligatoire (plus de push direct), merge en **squash** uniquement ;
- check **CI passed** obligatoire, branche à jour avant fusion ;
- conversations de relecture résolues, approbations périmées annulées à chaque nouveau commit ;
- pas de force-push, pas de suppression, historique linéaire.

> **Travail en solo :** gardez `0` relecture, car GitHub interdit d'approuver sa propre PR : avec `1`, vous ne pourriez plus rien fusionner. Les rulesets sur dépôt privé demandent un plan GitHub Pro/Team ou supérieur.

### Dépendances

Dependabot (`.github/dependabot.yml`) ouvre chaque semaine des PR pour les actions GitHub, `npm` et `pip` ; elles passent par le même CI que tout le reste.

## Ajouter un langage

1. **Backend** : ajouter une entrée `Language(...)` dans `backend/app/services/languages.py`. Il apparaît automatiquement si son interpréteur est installé.
2. **Frontend** : ajouter son extension CodeMirror dans `frontend/src/editor/languages.js` et un exemple dans `frontend/src/config/starters.js`.

## Configuration

Toutes les valeurs ont un défaut : voir `backend/.env.example` et `frontend/.env.example`.
Les principales : `RUN_TIMEOUT_SECONDS`, `MAX_CODE_CHARS`, `MAX_OUTPUT_CHARS`, `IPFS_API_URL`, `IPFS_GATEWAY_URL`, `CORS_ORIGINS` (backend) et `VITE_API_URL` (frontend, en production).

## ⚠️ Sécurité : à lire avant de déployer

Ce projet **exécute du code arbitraire** envoyé par les utilisateurs.

Le runner applique déjà : dossier temporaire jetable, environnement minimal (pas de secrets), timeout avec arrêt du groupe de processus, limites CPU et taille de fichier, sortie plafonnée, nombre d'exécutions simultanées limité.

Mais c'est de l'**isolation au niveau processus, pas un vrai bac à sable** : le code utilisateur garde accès au réseau et au système de fichiers lisible par l'utilisateur du serveur. Pour un usage public :

- exécutez le backend dans un conteneur **sans accès réseau**, avec limites mémoire/CPU, utilisateur non privilégié et système de fichiers en lecture seule (ou gVisor / Firecracker) ;
- ou déléguez l'exécution à un moteur dédié (par exemple Judge0 ou Piston) ;
- ajoutez une authentification et une limitation de débit (rate limiting) sur `/api/run` et `/api/ipfs/publish`.

Côté IPFS : l'API RPC (port 5001) ne doit **jamais** être exposée publiquement, et tout ce qui est publié sur IPFS est **public et durable** : ne publiez pas de secrets.
