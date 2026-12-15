# HRnet

Application interne de gestion des dossiers d'employés : création d'un employé via un formulaire et consultation de la liste des employés. Projet de formation OpenClassrooms (projet 14), dont l'objet est la conversion d'une application jQuery vers React.

## Contenu du dépôt

Le dépôt comporte deux branches :

| Branche | Contenu |
|---|---|
| `main` | Application d'origine en HTML / JavaScript / jQuery (décrite ci-dessous) |
| `react-conversion` | Les mêmes fichiers, plus un dossier `hrnet/` contenant la réécriture en React (voir [Branche react-conversion](#branche-react-conversion)) |

## Branche `main` : application jQuery

### Fonctionnalités

- **Création d'un employé** (`index.html`) : prénom, nom, date de naissance, date d'entrée, adresse (rue, ville, État, code postal) et département. L'enregistrement ajoute l'employé dans le `localStorage` du navigateur (clé `employees`) et affiche une fenêtre modale de confirmation.
- **Liste des employés** (`employee-list.html`) : tableau alimenté par le `localStorage`, avec tri, recherche et pagination fournis par DataTables.

Les données restent dans le navigateur, sans serveur ni base de données.

### Stack

Bibliothèques chargées par CDN dans les pages HTML :

| Bibliothèque | Version | Usage |
|---|---|---|
| jQuery | 3.5.1 | Manipulation du DOM |
| jQuery UI | 1.12.1 | Menus déroulants (`selectmenu`) |
| jquery-modal | 0.9.1 | Fenêtre modale de confirmation |
| DataTables | 1.10.21 | Tableau des employés |

Le sélecteur de date `jquery.datetimepicker` est fourni en local (fichiers `jquery.datetimepicker.full.min.js` et `.css`).

### Architecture

```
.
├── index.html                          # Formulaire de création
├── app.js                              # Initialisation des plugins, liste des États, enregistrement
├── employee-list.html                  # Page de liste
├── employee-list.js                    # Initialisation du tableau DataTables
├── app.css                             # Styles
├── jquery.datetimepicker.full.min.js   # Plugin de sélection de date
└── jquery.datetimepicker.css
```

### Prérequis, installation et lancement

Aucune dépendance à installer et aucune étape de build. Un navigateur et un accès à Internet (bibliothèques chargées par CDN) suffisent.

```bash
git clone https://github.com/Oualid-coder/P14-HrNet.git
cd P14-HrNet
```

Ouvrir ensuite `index.html` dans un navigateur.

## Branche `react-conversion`

Cette branche ajoute le dossier `hrnet/`, une application React construite avec Vite.

| Élément | Version (`hrnet/package.json`) |
|---|---|
| React / React DOM | ^18.3.1 |
| Vite | ^6.0.5 |
| React Router DOM | ^7.1.1 |
| react-data-table-component | ^7.6.2 |
| react-datepicker | ^7.6.0 |
| sass-embedded | ^1.83.4 |

- Deux routes : `/` (création d'un employé) et `/employees` (liste).
- Composants dans `hrnet/src/components/` : `DatePicker` (basé sur `react-datepicker`), `Dropdown`, `Input`, `Modal`.
- État partagé par un contexte React (`EmployeeContext`), avec persistance dans le `localStorage`.
- Rapports Lighthouse au format HTML dans `hrnet/docs/`.

```bash
git switch react-conversion
cd hrnet
npm install
npm run dev       # serveur de développement Vite
npm run build     # build de production
npm run lint      # ESLint
```
