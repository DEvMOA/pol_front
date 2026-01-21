# Système d'Apprentissage Multi-Rôles

## 📋 Vue d'ensemble

Système complet d'apprentissage en ligne avec 3 rôles : **Student**, **Instructor** et **Admin**.

## 🎯 Fonctionnalités

### 🔐 Authentification

#### Inscription (`/signup`)

- Nom, email, password
- Validation des champs
- L'utilisateur devient **Student** par défaut
- Redirection vers le dashboard après inscription

#### Connexion (`/login`)

- Email et password
- Token JWT stocké dans localStorage
- Redirection automatique vers dashboard

### 👨‍🎓 Student (Rôle par défaut)

**Pages accessibles :**

- `/dashboard` - Dashboard principal
- `/courses` - Tous les cours disponibles
- `/my-courses` - Mes cours inscrits
- `/cart` - Panier
- `/wishlist` - Liste de souhaits

**Fonctionnalités :**

- ✅ Consulter tous les cours disponibles
- ✅ S'inscrire aux cours
- ✅ Ajouter des cours au panier
- ✅ Ajouter des cours à la wishlist
- ✅ Voir ses cours inscrits
- ✅ Demander à devenir Instructor

**Demande Instructor :**

- Bouton "Devenir Instructeur" visible si aucune demande n'a été faite
- Statut `pending` : message "Demande en attente d'approbation"
- Statut `approved` : accès aux fonctionnalités instructeur
- Statut `rejected` : peut refaire une demande

### 👨‍🏫 Instructor

**Hérite de toutes les fonctionnalités Student +**

**Pages supplémentaires :**

- `/instructor/courses` - Gérer mes cours
- `/instructor/courses/manage/[id]` - Éditer un cours
- `/instructor/courses/manage/new` - Créer un nouveau cours

**Fonctionnalités :**

- ✅ Créer de nouveaux cours (si `instructorStatus === 'approved'`)
- ✅ Modifier ses propres cours
- ✅ Voir les statistiques de ses cours
- ✅ Gérer le curriculum de ses cours

**Conditions :**

- Doit avoir le rôle `Instructor` dans `user.role`
- Doit avoir `instructorStatus === 'approved'`

### 🛡️ Admin

**Hérite de toutes les fonctionnalités +**

**Page principale :**

- `/admin` - Panel administrateur

**Fonctionnalités :**

- ✅ Voir toutes les demandes d'instructor en attente
- ✅ Approuver ou rejeter les demandes
- ✅ Voir tous les utilisateurs (students, instructors, admins)
- ✅ Promouvoir un utilisateur en Admin
- ✅ Rétrograder un Admin
- ✅ Supprimer des utilisateurs
- ✅ Voir les statistiques du système

## 🏗️ Structure des Fichiers

### Utilitaires

```
src/
├── utils/
│   ├── api.js          # Client API avec intercepteurs
│   └── auth.js         # Helpers d'authentification et rôles
└── hooks/
    └── useAuth.js      # Hook personnalisé pour l'auth
```

### Composants

```
src/components/
├── Alert/              # Messages d'alerte
├── Badge/              # Badges de statut
├── Card/               # Cartes réutilisables
├── LoadingSpinner/     # Spinner de chargement
├── Modal/              # Modales
├── CourseCardFull/     # Carte de cours complète
└── ...
```

### Pages

```
pages/
├── index.js            # Page d'accueil
├── login/index.js      # Connexion
├── signup/index.js     # Inscription
├── dashboard/index.js  # Dashboard multi-rôles
├── admin/index.js      # Panel admin
└── ...
```

## 🔧 Configuration

### Variables d'environnement

Créer un fichier `.env.local` :

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Lancer le projet

```bash
# Installer les dépendances
npm install

# Lancer en dev
npm run dev
```

## 🌐 API Integration

Tous les appels API incluent automatiquement le token JWT dans l'en-tête :

```javascript
Authorization: Bearer <token>
```

### Endpoints utilisés

#### Auth

- `POST /auth/register` - Inscription
- `POST /auth/login` - Connexion
- `GET /auth/profile` - Profil utilisateur

#### Instructor

- `POST /instructor/request` - Demander à devenir instructeur
- `GET /instructor/status` - Statut de la demande
- `GET /instructor/pending` - Demandes en attente (Admin)
- `POST /instructor/approve/:id` - Approuver (Admin)
- `POST /instructor/reject/:id` - Rejeter (Admin)
- `GET /instructor/courses` - Cours de l'instructeur

#### Users (Admin)

- `GET /users` - Tous les utilisateurs
- `PUT /users/:id/role` - Mettre à jour le rôle
- `DELETE /users/:id` - Supprimer un utilisateur

#### Courses

- `GET /courses` - Tous les cours
- `GET /courses/:id` - Un cours
- `POST /courses` - Créer un cours
- `PUT /courses/:id` - Modifier un cours
- `DELETE /courses/:id` - Supprimer un cours
- `POST /courses/:id/enroll` - S'inscrire à un cours
- `GET /courses/my-courses` - Mes cours

#### Cart & Wishlist

- `GET /cart` - Mon panier
- `POST /cart` - Ajouter au panier
- `DELETE /cart/:id` - Retirer du panier
- `GET /wishlist` - Ma wishlist
- `POST /wishlist` - Ajouter à la wishlist
- `DELETE /wishlist/:id` - Retirer de la wishlist

## 🎨 Design

- **Framework UI** : Tailwind CSS
- **Icônes** : Lucide React
- **Composants** : Material-UI (en partie)
- **Couleur principale** : Purple (#9333ea)

## 📱 Responsive

- ✅ Mobile first
- ✅ Tablette optimisé
- ✅ Desktop complet

## 🔒 Sécurité

- Token JWT stocké dans localStorage
- Redirection automatique si non authentifié
- Redirection si token expiré (401)
- Vérification des rôles côté client
- Protection des routes selon les rôles

## 🚀 Fonctionnalités à venir

- [ ] Notifications en temps réel
- [ ] Chat instructeur-étudiant
- [ ] Système de notes et examens
- [ ] Certificats de complétion
- [ ] Paiement en ligne
- [ ] Évaluations et commentaires
- [ ] Recherche avancée de cours
- [ ] Filtres par catégorie/prix/niveau

## 📝 Notes importantes

1. **Rôles multiples** : Un utilisateur peut avoir plusieurs rôles (ex: `['Student', 'Instructor']`)
2. **Statut Instructor** : Distinct du rôle. Peut être `'none'`, `'pending'`, `'approved'`, `'rejected'`
3. **Admin** : Peut effectuer toutes les actions sans restrictions
4. **Token JWT** : Géré automatiquement par l'intercepteur axios

## 🤝 Contribution

Pour contribuer au projet :

1. Fork le repository
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit (`git commit -m 'Add some AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 License

Ce projet est sous license MIT.
