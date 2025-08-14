# 🚗 Simulation Détaillée : Entrée d'une Voiture

## 📊 État Initial du Système

Supposons que le parking a cette configuration au début :

```
🔵 cars_waiting: 0 jetons           (aucune voiture en attente)
🟢 entry_barrier_closed: 1 jeton    (barrière fermée - sécurisé)
🔵 entry_barrier_open: 0 jeton      (barrière pas ouverte)
🟢 parking_spaces: 15 jetons        (15 places disponibles)
🟡 occupied_spaces: 5 jetons         (5 places occupées)
🔵 cars_exiting: 0 jeton            (aucune voiture sortante)
🟢 exit_barrier_closed: 1 jeton     (barrière sortie fermée)
🔵 exit_barrier_open: 0 jeton       (barrière sortie pas ouverte)
🟣 ticket_system: 1 jeton           (système de tickets disponible)
```

---

## 🎬 Déroulement Étape par Étape

### **ÉTAPE 1 : Arrivée de la voiture**
**Transition `car_arrives` se déclenche**

#### Conditions vérifiées :
- ✅ **Aucune condition** (cette transition est toujours activée)

#### Action :
- **Produit** : +1 jeton dans `cars_waiting`

#### État après l'étape 1 :
```
🔴 cars_waiting: 1 jeton             (NEW: une voiture arrive!)
🟢 entry_barrier_closed: 1 jeton    (inchangé)
🔵 entry_barrier_open: 0 jeton      (inchangé)
🟢 parking_spaces: 15 jetons        (inchangé)
🟡 occupied_spaces: 5 jetons         (inchangé)
🟣 ticket_system: 1 jeton           (inchangé)
```

#### Transitions maintenant activées :
- ✅ `car_arrives` (toujours activée)
- ✅ `open_entry_barrier` (NOUVELLE : maintenant activée!)

---

### **ÉTAPE 2 : Ouverture de la barrière d'entrée**
**Transition `open_entry_barrier` se déclenche**

#### Conditions vérifiées :
- ✅ `cars_waiting >= 1` (on a 1 voiture)
- ✅ `entry_barrier_closed = 1` (barrière fermée)
- ✅ `parking_spaces >= 1` (on a 15 places)

#### Actions :
- **Consomme** : -1 jeton de `cars_waiting`
- **Consomme** : -1 jeton de `entry_barrier_closed`
- **Consomme** : -1 jeton de `parking_spaces` (réservation temporaire)
- **Produit** : +1 jeton dans `entry_barrier_open`

#### État après l'étape 2 :
```
🔵 cars_waiting: 0 jeton             (voiture partie de la file)
🔴 entry_barrier_closed: 0 jeton    (barrière plus fermée)
🟦 entry_barrier_open: 1 jeton      (NEW: barrière ouverte!)
🟡 parking_spaces: 14 jetons        (place réservée temporairement)
🟡 occupied_spaces: 5 jetons         (inchangé)
🟣 ticket_system: 1 jeton           (inchangé)
```

#### Transitions maintenant activées :
- ✅ `car_arrives` (toujours activée)
- ✅ `car_enters` (NOUVELLE : barrière ouverte!)
- ❌ `open_entry_barrier` (plus de conditions)

---

### **ÉTAPE 3 : Passage de la voiture**
**Transition `car_enters` se déclenche**

#### Conditions vérifiées :
- ✅ `entry_barrier_open = 1` (barrière ouverte)

#### Actions :
- **Consomme** : -1 jeton de `entry_barrier_open`
- **Déclenche automatiquement** : `close_entry_barrier`

#### État après l'étape 3 :
```
🔵 cars_waiting: 0 jeton             (inchangé)
🔴 entry_barrier_closed: 0 jeton    (inchangé)
🔴 entry_barrier_open: 0 jeton      (barrière plus ouverte)
🟡 parking_spaces: 14 jetons        (inchangé)
🟡 occupied_spaces: 5 jetons         (inchangé)
🟣 ticket_system: 1 jeton           (inchangé)
```

#### Transitions maintenant activées :
- ✅ `car_arrives` (toujours activée)
- ✅ `close_entry_barrier` (NOUVELLE : déclenchée automatiquement!)

---

### **ÉTAPE 4 : Fermeture automatique de la barrière**
**Transition `close_entry_barrier` se déclenche**

#### Conditions vérifiées :
- ✅ **Déclenchement automatique** après `car_enters`

#### Actions :
- **Produit** : +1 jeton dans `entry_barrier_closed`
- **Déclenche automatiquement** : `car_parks`

#### État après l'étape 4 :
```
🔵 cars_waiting: 0 jeton             (inchangé)
🟢 entry_barrier_closed: 1 jeton    (NEW: barrière refermée - sécurisé)
🔴 entry_barrier_open: 0 jeton      (inchangé)
🟡 parking_spaces: 14 jetons        (inchangé)
🟡 occupied_spaces: 5 jetons         (inchangé)
🟣 ticket_system: 1 jeton           (inchangé)
```

#### Transitions maintenant activées :
- ✅ `car_arrives` (toujours activée)
- ✅ `car_parks` (NOUVELLE : voiture prête à se garer!)

---

### **ÉTAPE 5 : Stationnement et prise de ticket**
**Transition `car_parks` se déclenche**

#### Conditions vérifiées :
- ✅ **Voiture entrée** (déclenchée par `car_enters`)
- ✅ `ticket_system = 1` (système disponible)

#### Actions :
- **Consomme temporairement** : -1 jeton de `ticket_system`
- **Produit** : +1 jeton dans `occupied_spaces`
- **Restitue** : +1 jeton dans `ticket_system` (après usage)

#### État final après l'étape 5 :
```
🔵 cars_waiting: 0 jeton             (inchangé)
🟢 entry_barrier_closed: 1 jeton    (inchangé)
🔴 entry_barrier_open: 0 jeton      (inchangé)
🟡 parking_spaces: 14 jetons        (place définitivement occupée)
🟡 occupied_spaces: 6 jetons         (NEW: +1 voiture garée!)
🟣 ticket_system: 1 jeton           (redevenu disponible)
```

---

## 📈 Résumé des Changements

### Avant l'arrivée :
- Places disponibles : **15**
- Places occupées : **5**
- Voitures en attente : **0**

### Après le processus complet :
- Places disponibles : **14** (-1)
- Places occupées : **6** (+1)
- Voitures en attente : **0**
- **✅ Une voiture de plus dans le parking !**

---

## ⏱️ Temporisation et Animations

Dans l'interface, vous verrez :

1. **Animation de tir** : Chaque transition clignote en rouge pendant 500ms quand elle se déclenche
2. **Mise à jour des jetons** : Les cercles changent de taille selon le nombre de jetons
3. **Changement de couleur** : Les transitions passent du gris (désactivées) au vert (activées)
4. **Événements** : Chaque étape est logguée avec timestamp

---

## 🔄 Cas Particuliers

### Si le parking était plein :
```
parking_spaces: 0 jetons
```
➡️ `open_entry_barrier` resterait **désactivée**
➡️ Les voitures s'accumuleraient dans `cars_waiting`
➡️ Aucune entrée possible jusqu'à qu'une place se libère

### Si le système de tickets était occupé :
```
ticket_system: 0 jeton
```
➡️ `car_parks` resterait **désactivée**
➡️ La voiture resterait "bloquée" dans le processus d'entrée
➡️ Attente jusqu'à libération du système

### Si plusieurs voitures arrivent en même temps :
➡️ Elles s'accumulent dans `cars_waiting`
➡️ Elles sont traitées **une par une** (exclusion mutuelle)
➡️ Chaque cycle complet prend ~2-3 secondes selon la vitesse

---

## 🎮 Pour Voir Cela en Action

1. **Réinitialisez** la simulation
2. **Cliquez sur "Ajouter voiture"**
3. **Regardez l'onglet "Logique"** → Transitions
4. **Observez** les changements d'état en temps réel
5. **Vérifiez les invariants** pour confirmer la cohérence

Le processus est **atomique** et **déterministe** : chaque étape suit logiquement la précédente selon les règles des Réseaux de Petri !