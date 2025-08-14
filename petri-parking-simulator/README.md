# 🚗 Simulateur de Parking Intelligent - Réseaux de Petri

> **Modélisation interactive d'un système de parking automatisé utilisant les Réseaux de Petri**

[![Demo Live](https://img.shields.io/badge/Demo-Live-green)](https://petri-parking-simulator-4b83b34f.scout.site)
[![Documentation](https://img.shields.io/badge/Doc-Complete-blue)](./DOCUMENTATION_COMPLETE.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-React-blue)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](./LICENSE)

## 🎯 Aperçu

Ce simulateur web interactif démontre l'application pratique des **Réseaux de Petri** dans la modélisation d'un système de parking intelligent. Conçu à des fins pédagogiques, il permet de visualiser et comprendre les concepts fondamentaux des systèmes concurrents.

### ✨ Fonctionnalités Principales

- 🎨 **Visualisation temps réel** du réseau de Petri
- ⚡ **Simulation interactive** avec contrôles de vitesse
- 📊 **Statistiques en direct** (occupation, débit, revenus)
- 🧠 **Explication détaillée** de la logique de fonctionnement
- 📚 **Mode pas-à-pas** pédagogique
- 🔍 **Vérification des invariants** mathématiques
- 📱 **Interface responsive** (desktop, tablette, mobile)

## 🚀 Démo en Ligne

**[🌐 Essayer le Simulateur](https://petri-parking-simulator-4b83b34f.scout.site)**

## 📚 Documentation

### 📖 Documents Disponibles

- **[📋 Documentation Complète](./DOCUMENTATION_COMPLETE.md)** - Guide exhaustif (100+ pages)
- **[🧠 Logique Détaillée](./LOGIQUE_DETAILLEE.md)** - Fonctionnement interne
- **[🎬 Simulation Détaillée](./SIMULATION_DETAILLEE.md)** - Déroulement pas-à-pas
- **[🤔 Concepts de Modélisation](./MODELISATION_CONCEPTS.md)** - États vs Événements

### 🎓 Pour Débuter

1. **[Concepts de base](./MODELISATION_CONCEPTS.md)** - Comprendre Places vs Transitions
2. **[Logique du système](./LOGIQUE_DETAILLEE.md)** - Architecture et algorithmes  
3. **[Simulation pratique](./SIMULATION_DETAILLEE.md)** - Exemple concret d'entrée de voiture
4. **[Documentation complète](./DOCUMENTATION_COMPLETE.md)** - Référence technique exhaustive

## 🏗️ Architecture Technique

### Stack Technologique
- **Frontend** : React 19 + TypeScript
- **Styling** : Tailwind CSS V4 + ShadCN UI
- **Build** : Vite 6 + Bun
- **Visualisation** : Canvas HTML5
- **Déploiement** : Vercel/Netlify

### Structure du Projet
```
src/
├── components/          # Composants React
│   ├── ui/             # Components ShadCN
│   ├── PetriNetCanvas.tsx        # Visualisation réseau
│   ├── SimulationControls.tsx    # Contrôles simulation
│   ├── LogicExplanation.tsx      # Explication logique
│   ├── StepByStepSimulation.tsx  # Mode pas-à-pas
│   └── ConceptExplanation.tsx    # Concepts théoriques
├── hooks/              # Custom React Hooks
│   └── useParkingSimulation.ts   # Logique principale
└── shared/             # Types partagés
    └── types.ts
```

## 🎮 Guide d'Utilisation Rapide

### 🚀 Première Simulation
1. **Ouvrir** le simulateur en ligne
2. **Comprendre** les concepts dans l'onglet "Concepts"
3. **Ajouter une voiture** avec le bouton "Ajouter voiture"
4. **Démarrer** la simulation avec "Démarrer"
5. **Observer** le processus d'entrée dans le réseau

### 📊 Fonctionnalités Avancées
- **Mode Pas-à-Pas** : Onglet "Pas-à-Pas" pour simulation guidée
- **Analyse Logique** : Onglet "Logique" pour comprendre les règles
- **Contrôle Vitesse** : Slider de 0.5x à 5x
- **Statistiques** : Monitoring temps réel des performances

## 🧠 Concepts Théoriques

### Modélisation du Parking

#### 🔵 Places (États)
- **`cars_waiting`** : Voitures en file d'attente
- **`parking_spaces`** : Places de stationnement disponibles  
- **`occupied_spaces`** : Places de stationnement occupées
- **`entry_barrier_closed/open`** : État des barrières
- **`ticket_system`** : Disponibilité du système de billetterie

#### ⚡ Transitions (Événements)
- **`car_arrives`** : Arrivée d'une nouvelle voiture
- **`open_entry_barrier`** : Ouverture de la barrière d'entrée
- **`car_parks`** : Processus de stationnement
- **`car_leaves_space`** : Libération d'une place
- **`car_exits`** : Sortie effective du parking

### Propriétés Mathématiques
- ✅ **Conservation** : `parking_spaces + occupied_spaces = 20`
- ✅ **Exclusion mutuelle** : Barrières jamais ouvertes simultanément
- ✅ **Vivacité** : Système sans blocage permanent
- ✅ **Sûreté** : Pas de sur-occupation du parking

## 🎯 Cas d'Usage Pédagogiques

### 👨‍🎓 Pour les Étudiants
- **Visualisation** des concepts abstraits des Réseaux de Petri
- **Expérimentation** avec différents scénarios  
- **Compréhension** des systèmes concurrents
- **Analyse** des propriétés mathématiques

### 👨‍🏫 Pour les Enseignants
- **Support de cours** interactif et engageant
- **Exemples concrets** pour illustrer la théorie
- **Exercices pratiques** avec le mode pas-à-pas
- **Évaluation** de la compréhension des étudiants

### 🏭 Pour les Professionnels
- **Prototype** pour systèmes similaires
- **Validation** de concepts avant implémentation
- **Formation** des équipes aux méthodes formelles
- **Communication** avec les parties prenantes

## 📈 Métriques et Analyse

Le simulateur fournit des métriques temps réel :

- 📊 **Taux d'occupation** : Pourcentage d'utilisation du parking
- 🚗 **File d'attente** : Nombre de voitures en attente
- 💰 **Revenus simulés** : Calcul théorique des bénéfices  
- ⏱️ **Temps de cycle** : Durée moyenne entrée-sortie
- 🎯 **Efficacité système** : Utilisation optimale des ressources

## 🔮 Extensions Possibles

### 🚀 Fonctionnalités Futures
- **Multi-niveaux** : Parking à étages avec ascenseurs
- **Types de véhicules** : Voitures, motos, véhicules électriques
- **Tarification dynamique** : Prix selon la demande
- **Réservation** : Système de booking anticipé
- **IoT & Capteurs** : Intégration données réelles
- **Intelligence Artificielle** : Optimisation automatique

### 🎨 Interface
- **Visualisation 3D** : Rendu tridimensionnel du parking
- **Mode VR/AR** : Immersion réalité virtuelle
- **Édition interactive** : Création de réseaux personnalisés
- **Multi-utilisateurs** : Collaboration temps réel

## 🤝 Contribution

### 🛠️ Développement Local
```bash
# Cloner le repository
git clone https://github.com/petri-parking-simulator
cd petri-parking-simulator

# Installer les dépendances
bun install

# Démarrer en développement
bun run dev

# Build pour production
bun run build
```

### 📝 Types de Contributions
- 🐛 **Bug reports** via les Issues GitHub
- ✨ **Nouvelles fonctionnalités** via Pull Requests
- 📚 **Amélioration documentation** 
- 🌍 **Traductions** (anglais, espagnol, etc.)
- 🎨 **Améliorations UI/UX**
- 🧪 **Tests et validation**

## 📜 Licence

Ce projet est sous licence **MIT** - voir le fichier [LICENSE](./LICENSE) pour plus de détails.

## 🙏 Remerciements

- **Carl Adam Petri** pour l'invention des Réseaux de Petri
- **Communauté React** pour l'écosystème technologique
- **ShadCN** pour les composants UI élégants
- **Tailwind CSS** pour le système de design
- **Vercel** pour l'hébergement et le déploiement

---

## 📞 Contact et Support

- **🌐 Demo Live** : [petri-parking-simulator-4b83b34f.scout.site](https://petri-parking-simulator-4b83b34f.scout.site)
- **📚 Documentation** : [DOCUMENTATION_COMPLETE.md](./DOCUMENTATION_COMPLETE.md)
- **🐛 Issues** : GitHub Issues
- **💡 Suggestions** : GitHub Discussions

---

*Créé avec ❤️ pour l'enseignement des Réseaux de Petri*

**Version 1.0** - Août 2025