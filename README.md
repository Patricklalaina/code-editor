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
cd backend && pytest

# Frontend
cd frontend
npm run lint          # ESLint
npm test              # Vitest
npm run check:size    # 25 lignes max par composant
npm run build         # build de production
```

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
