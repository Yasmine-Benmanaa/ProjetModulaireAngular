# 🧩 ProjetModulaire

Application web développée avec **Angular 18**, construite sur une architecture modulaire. [Décris en une phrase ce que fait l'application : gestion de..., plateforme de..., etc.]

## 🎯 Objectif

[Quel problème l'application résout-elle ? Pour quels utilisateurs ?]

## ✨ Fonctionnalités

- [Authentification / gestion des utilisateurs]
- [Fonctionnalité principale 1]
- [Fonctionnalité principale 2]
- Architecture modulaire (modules fonctionnels, lazy loading, composants réutilisables)
- [Interface responsive]

## 🛠️ Technologies

| Catégorie | Outils |
|---|---|
| Framework | Angular 18.2 (Angular CLI 18.2.21) |
| Langage | TypeScript |
| Style | [CSS / SCSS / Angular Material / Bootstrap / Tailwind] |
| Backend / API | [API REST, Firebase, Node.js, Spring Boot...] |
| Tests | Karma, Jasmine |

## 📁 Structure du projet

```
src/
├── app/
│   ├── core/        # Services globaux, guards, interceptors
│   ├── shared/      # Composants, pipes et directives réutilisables
│   ├── modules/     # Modules fonctionnels [à adapter]
│   └── app.module.ts
├── assets/
└── environments/
```

## 🚀 Installation

### Prérequis
- [Node.js](https://nodejs.org/) (version 18 ou supérieure)
- Angular CLI
  ```bash
  npm install -g @angular/cli
  ```

### Lancer le projet
```bash
git clone https://github.com/Yasmine-Benmanaa/ProjetModulaireAngular.git
cd ProjetModulaireAngular
npm install
ng serve
```
Ouvre ensuite `http://localhost:4200/`. L'application se recharge automatiquement à chaque modification.

## 📜 Commandes utiles

| Commande | Description |
|---|---|
| `ng serve` | Lance le serveur de développement |
| `ng build` | Compile le projet dans le dossier `dist/` |
| `ng test` | Exécute les tests unitaires (Karma) |
| `ng generate component nom` | Génère un composant (aussi : directive, pipe, service, guard, module...) |


## 📄 Licence

Ce projet est distribué sous licence MIT.
