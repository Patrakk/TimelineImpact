# Exercice Technique - Timeline d'Événements

## Contexte

Vous devez créer une application React + TypeScript qui simule une **timeline d'événements temporels**. Les événements commencent dans le futur et se déclenchent progressivement au fil des cycles, chacun affectant un score global.

**Analogie :** Imaginez un système de notifications temporelles où vous visualisez :
- Des événements qui **approchent** → "Livraison prévue dans 5 minutes"
- Des événements qui **se déclenchent maintenant** → "La livraison arrive !"
- Des événements **déjà passés** → "Livraison effectuée il y a 3 minutes"

Le défi est de gérer ces états temporels dynamiques et de les représenter visuellement de manière claire.

## Objectifs

Cet exercice évalue :
- Votre **approche de résolution** de problème et votre capacité à expliquer votre raisonnement
- Votre maîtrise de **React** et **TypeScript** (hooks, state management, typage)
- Votre niveau en **TailwindCSS** (design, responsive)
- Votre **logique algorithmique** pour gérer des états temporels dynamiques

### 3. Timeline Visuelle

Les événements transitent entre 3 zones au fil du temps. Voici un exemple au **Cycle 5** :

```
═══════════════════════════════════════════════════════════════════════════
                         SCORE: 25 | CYCLE: 5
═══════════════════════════════════════════════════════════════════════════

┌────────────────────┬────────────────────┬────────────────────┐
│       PASSÉ        │      PRÉSENT       │       FUTUR        │
├────────────────────┼────────────────────┼────────────────────┤
│                    │                    │                    │
│  Bonus quotidien   │ Prime productivité │ Maintenance système│
│  Cycle 2           │ Cycle 5            │ Dans 2 cycles      │
│  +10               │ +20                │ -5                 │
│                    │                    │                    │
│  Livraison         │                    │ Inspection qualité │
│  Cycle 3           │                    │ Dans 5 cycles      │
│  +15               │                    │ -8                 │
│                    │                    │                    │
└────────────────────┴────────────────────┴────────────────────┘
```

**Comment lire cet exemple :**
- **Zone PASSÉ** : Événements déjà déclenchés
- **Zone PRÉSENT** : Événement en train de se déclencher
- **Zone FUTUR** : Événements à venir

## Spécifications Techniques

### Technologies Obligatoires
- **React 19**
- **TypeScript** avec typage strict activé
- **TailwindCSS** pour tout le styling
