const coursesData = [
  // =============== MATHÉMATIQUES ===============
  {
    subject: "maths",
    title: "Suites numériques",
    chapter: 1,
    serie: ["C", "D"],
    summary:
      "Étude des suites arithmétiques et géométriques, convergence et limites. Ce chapitre couvre les définitions fondamentales, les propriétés essentielles et les méthodes de calcul des termes et des sommes.",
    content: `# Suites numériques

## 1. Définitions générales

Une **suite numérique** est une application de ℕ (ou une partie de ℕ) dans ℝ. On note (Uₙ) la suite et Uₙ le terme général de rang n.

Une suite peut être définie :
- **Explicitement** : Uₙ = f(n), par exemple Uₙ = 3n + 1
- **Par récurrence** : U₀ donné et Uₙ₊₁ = f(Uₙ), par exemple U₀ = 2, Uₙ₊₁ = 2Uₙ + 3

## 2. Suites arithmétiques

Une suite (Uₙ) est **arithmétique** de raison r si pour tout n : Uₙ₊₁ = Uₙ + r

**Terme général** : Uₙ = U₀ + nr = Up + (n - p)r

**Somme des n+1 premiers termes** :
S = U₀ + U₁ + ... + Uₙ = (n + 1)(U₀ + Uₙ) / 2

Autrement dit : S = (nombre de termes) × (premier terme + dernier terme) / 2

## 3. Suites géométriques

Une suite (Uₙ) est **géométrique** de raison q (q ≠ 0) si pour tout n : Uₙ₊₁ = q × Uₙ

**Terme général** : Uₙ = U₀ × qⁿ = Up × q^(n-p)

**Somme des n+1 premiers termes** (si q ≠ 1) :
S = U₀ × (1 - q^(n+1)) / (1 - q)

## 4. Convergence des suites

- Une suite arithmétique de raison r > 0 tend vers +∞
- Une suite arithmétique de raison r < 0 tend vers -∞
- Une suite géométrique de raison |q| < 1 converge vers 0
- Une suite géométrique de raison q > 1 tend vers +∞
- Une suite géométrique de raison q < -1 diverge

### Théorèmes fondamentaux :
- **Théorème de convergence monotone** : Toute suite croissante majorée converge. Toute suite décroissante minorée converge.
- **Théorème des gendarmes** : Si Vₙ ≤ Uₙ ≤ Wₙ et si lim Vₙ = lim Wₙ = L, alors lim Uₙ = L.

## 5. Suites adjacentes

Deux suites (Uₙ) et (Vₙ) sont adjacentes si l'une est croissante, l'autre est décroissante, et si lim(Uₙ - Vₙ) = 0. Dans ce cas, elles convergent vers la même limite.`,
    keyFormulas: [
      "Uₙ = U₀ + nr (suite arithmétique)",
      "Sₙ = (n+1)(U₀ + Uₙ)/2 (somme arithmétique)",
      "Uₙ = U₀ × qⁿ (suite géométrique)",
      "Sₙ = U₀ × (1 - q^(n+1))/(1 - q) (somme géométrique, q ≠ 1)",
      "Suite convergente : |q| < 1 → lim qⁿ = 0",
    ],
  },
  {
    subject: "maths",
    title: "Fonctions logarithmiques",
    chapter: 2,
    serie: ["C", "D"],
    summary:
      "Étude complète de la fonction logarithme népérien : définition, propriétés algébriques, dérivée, variations et applications à la résolution d'équations et d'inéquations.",
    content: `# Fonctions logarithmiques

## 1. Le logarithme népérien

La fonction **logarithme népérien**, notée ln, est définie sur ]0, +∞[ comme la primitive de x ↦ 1/x qui s'annule en 1.

**Définition équivalente** : y = ln(x) ⟺ x = eʸ

Le logarithme népérien est la fonction réciproque de la fonction exponentielle.

## 2. Propriétés algébriques

Pour tous réels a > 0 et b > 0 :
- ln(ab) = ln(a) + ln(b)
- ln(a/b) = ln(a) - ln(b)
- ln(aⁿ) = n × ln(a)  pour tout n entier
- ln(√a) = ln(a)/2
- ln(1) = 0
- ln(e) = 1

## 3. Dérivée et variations

La fonction ln est dérivable sur ]0, +∞[ et : **(ln x)' = 1/x**

Plus généralement, si u est une fonction dérivable et strictement positive :
**(ln u)' = u'/u**

La fonction ln est **strictement croissante** sur ]0, +∞[ car sa dérivée 1/x > 0 pour tout x > 0.

## 4. Limites fondamentales

- lim(x → +∞) ln(x) = +∞
- lim(x → 0⁺) ln(x) = -∞
- lim(x → +∞) ln(x)/x = 0  (la croissance de ln est plus lente que celle de x)
- lim(x → 0⁺) x × ln(x) = 0
- lim(x → 0) ln(1 + x)/x = 1

## 5. Étude de fonctions

Pour étudier une fonction contenant ln :
1. Déterminer le domaine de définition (argument de ln > 0)
2. Calculer la dérivée
3. Étudier le signe de la dérivée
4. Dresser le tableau de variations
5. Déterminer les limites aux bornes
6. Tracer la courbe

### Exemple : f(x) = x - ln(x)
- Domaine : ]0, +∞[
- f'(x) = 1 - 1/x = (x - 1)/x
- f'(x) > 0 si x > 1, f'(x) < 0 si 0 < x < 1
- Minimum en x = 1 : f(1) = 1`,
    keyFormulas: [
      "(ln x)' = 1/x",
      "(ln u)' = u'/u",
      "ln(ab) = ln(a) + ln(b)",
      "ln(a/b) = ln(a) - ln(b)",
      "ln(aⁿ) = n·ln(a)",
      "lim(x→+∞) ln(x)/x = 0",
      "lim(x→0) ln(1+x)/x = 1",
    ],
  },
  {
    subject: "maths",
    title: "Fonctions exponentielles",
    chapter: 3,
    serie: ["C", "D"],
    summary:
      "Étude de la fonction exponentielle : définition, propriétés, dérivée, limites et applications. Étude des fonctions du type x ↦ e^(f(x)).",
    content: `# Fonctions exponentielles

## 1. Définition

La fonction **exponentielle**, notée exp ou e^x, est l'unique fonction f dérivable sur ℝ telle que f' = f et f(0) = 1.

**Propriété fondamentale** : Pour tout réel x, exp(x) > 0

La fonction exponentielle est la réciproque du logarithme népérien :
y = eˣ ⟺ x = ln(y)

## 2. Propriétés algébriques

Pour tous réels a et b :
- eᵃ × eᵇ = e^(a+b)
- eᵃ / eᵇ = e^(a-b)
- (eᵃ)ⁿ = e^(na)
- e⁰ = 1
- e¹ = e ≈ 2,718

## 3. Dérivée

**(eˣ)' = eˣ**

Plus généralement, si u est une fonction dérivable :
**(e^u)' = u' × e^u**

La fonction exponentielle est **strictement croissante** sur ℝ car eˣ > 0 pour tout x.

## 4. Limites fondamentales

- lim(x → +∞) eˣ = +∞
- lim(x → -∞) eˣ = 0
- lim(x → +∞) eˣ/x = +∞ (l'exponentielle croît plus vite que tout polynôme)
- lim(x → +∞) eˣ/xⁿ = +∞ pour tout n entier
- lim(x → -∞) x × eˣ = 0
- lim(x → 0) (eˣ - 1)/x = 1

## 5. Étude de fonctions avec exponentielle

### Exemple : f(x) = x × e^(-x)
- Domaine : ℝ
- f'(x) = e^(-x) + x × (-e^(-x)) = (1 - x) × e^(-x)
- Comme e^(-x) > 0, le signe de f'(x) est celui de (1 - x)
- f'(x) > 0 si x < 1, f'(x) < 0 si x > 1
- Maximum en x = 1 : f(1) = e⁻¹ = 1/e
- lim(x → +∞) f(x) = 0 (croissance comparée)
- lim(x → -∞) f(x) = -∞

## 6. Équations différentielles

L'équation y' = ky (avec k constante) a pour solutions les fonctions y = C × e^(kx) où C est une constante réelle.`,
    keyFormulas: [
      "(eˣ)' = eˣ",
      "(e^u)' = u' × e^u",
      "eᵃ × eᵇ = e^(a+b)",
      "lim(x→+∞) eˣ/xⁿ = +∞",
      "lim(x→0) (eˣ-1)/x = 1",
      "y' = ky ⟹ y = Ce^(kx)",
    ],
  },
  {
    subject: "maths",
    title: "Probabilités",
    chapter: 4,
    serie: ["C", "D"],
    summary:
      "Probabilités conditionnelles, événements indépendants, variable aléatoire, loi binomiale. Arbres de probabilités et formule des probabilités totales.",
    content: `# Probabilités

## 1. Rappels fondamentaux

- L'**univers** Ω est l'ensemble de tous les résultats possibles d'une expérience aléatoire.
- Un **événement** est une partie de Ω.
- La **probabilité** d'un événement A, notée P(A), vérifie : 0 ≤ P(A) ≤ 1, P(Ω) = 1, P(∅) = 0.

## 2. Probabilités conditionnelles

La probabilité de A sachant B (avec P(B) > 0) est :
**P(A|B) = P(A ∩ B) / P(B)**

Cela mesure la probabilité que A se réalise sachant que B est réalisé.

**Formule de multiplication** : P(A ∩ B) = P(B) × P(A|B) = P(A) × P(B|A)

## 3. Événements indépendants

Deux événements A et B sont **indépendants** si et seulement si :
P(A ∩ B) = P(A) × P(B)

Ce qui équivaut à : P(A|B) = P(A) ou P(B|A) = P(B)

## 4. Formule des probabilités totales

Si B₁, B₂, ..., Bₙ forment une **partition** de Ω (événements incompatibles dont la réunion est Ω), alors pour tout événement A :
**P(A) = P(A|B₁)P(B₁) + P(A|B₂)P(B₂) + ... + P(A|Bₙ)P(Bₙ)**

## 5. Variable aléatoire

Une **variable aléatoire** X est une application de Ω dans ℝ.
- **Espérance** : E(X) = Σ xᵢ × P(X = xᵢ) — c'est la valeur moyenne attendue.
- **Variance** : V(X) = E(X²) - [E(X)]² = Σ (xᵢ - E(X))² × P(X = xᵢ)
- **Écart-type** : σ(X) = √V(X)

## 6. Loi binomiale

Si on répète **n** fois de manière indépendante une épreuve de Bernoulli de paramètre p, alors X (nombre de succès) suit la **loi binomiale** B(n, p).

**P(X = k) = C(n,k) × pᵏ × (1-p)^(n-k)**

où C(n,k) = n! / (k! × (n-k)!)

- E(X) = np
- V(X) = np(1-p)`,
    keyFormulas: [
      "P(A|B) = P(A∩B) / P(B)",
      "P(A∩B) = P(A) × P(B) si A et B indépendants",
      "P(A) = Σ P(A|Bᵢ)P(Bᵢ) (probabilités totales)",
      "P(X=k) = C(n,k) × pᵏ × (1-p)^(n-k) (loi binomiale)",
      "E(X) = np, V(X) = np(1-p) (loi binomiale)",
    ],
  },
  {
    subject: "maths",
    title: "Géométrie dans l'espace",
    chapter: 5,
    serie: ["C", "D"],
    summary:
      "Vecteurs de l'espace, droites et plans, positions relatives, produit scalaire, équations de plans et distances. Calculs de volumes et sections.",
    content: `# Géométrie dans l'espace

## 1. Vecteurs de l'espace

Un **vecteur** de l'espace est défini par ses trois composantes dans un repère orthonormé (O, i⃗, j⃗, k⃗) :
u⃗ = (x, y, z)

**Opérations sur les vecteurs** :
- Somme : (x₁, y₁, z₁) + (x₂, y₂, z₂) = (x₁+x₂, y₁+y₂, z₁+z₂)
- Produit par un scalaire : λ(x, y, z) = (λx, λy, λz)
- **Norme** : ‖u⃗‖ = √(x² + y² + z²)

## 2. Produit scalaire

Le **produit scalaire** de u⃗(x₁, y₁, z₁) et v⃗(x₂, y₂, z₂) est :
u⃗ · v⃗ = x₁x₂ + y₁y₂ + z₁z₂ = ‖u⃗‖ × ‖v⃗‖ × cos(θ)

Deux vecteurs sont **orthogonaux** si et seulement si u⃗ · v⃗ = 0.

## 3. Équation de plan

Un plan de vecteur normal n⃗(a, b, c) passant par A(x₀, y₀, z₀) a pour équation :
**a(x - x₀) + b(y - y₀) + c(z - z₀) = 0**

Forme générale : **ax + by + cz + d = 0** où n⃗(a, b, c) est le vecteur normal.

## 4. Positions relatives

**Droite et plan** :
- La droite est **parallèle** au plan si le vecteur directeur est orthogonal au vecteur normal
- La droite est **sécante** au plan sinon
- La droite est **contenue** dans le plan si elle est parallèle et un de ses points appartient au plan

**Deux plans** :
- **Parallèles** si leurs vecteurs normaux sont colinéaires
- **Sécants** sinon (intersection = une droite)

## 5. Distances

**Distance d'un point M₀(x₀, y₀, z₀) à un plan ax + by + cz + d = 0** :
**d = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)**

**Distance entre deux points** A(x₁, y₁, z₁) et B(x₂, y₂, z₂) :
AB = √((x₂-x₁)² + (y₂-y₁)² + (z₂-z₁)²)

## 6. Sections de solides

Pour trouver la section d'un solide par un plan, on détermine les points d'intersection du plan avec chaque arête du solide, puis on relie ces points.`,
    keyFormulas: [
      "u⃗·v⃗ = x₁x₂ + y₁y₂ + z₁z₂",
      "‖u⃗‖ = √(x² + y² + z²)",
      "Plan : ax + by + cz + d = 0",
      "d(M₀, plan) = |ax₀+by₀+cz₀+d| / √(a²+b²+c²)",
      "u⃗ ⊥ v⃗ ⟺ u⃗·v⃗ = 0",
    ],
  },

  // =============== PHYSIQUE ===============
  {
    subject: "physique",
    title: "Mécanique : Lois de Newton",
    chapter: 1,
    serie: ["C", "D"],
    summary:
      "Les trois lois de Newton, le principe fondamental de la dynamique, applications aux mouvements rectilignes et circulaires, forces de frottement et travail d'une force.",
    content: `# Mécanique : Lois de Newton

## 1. Les trois lois de Newton

### Première loi (Principe d'inertie)
Dans un référentiel galiléen, un corps isolé ou pseudo-isolé est soit au repos, soit en mouvement rectiligne uniforme. Autrement dit, si la somme des forces extérieures est nulle, le vecteur vitesse est constant : Σ F⃗ = 0⃗ ⟹ v⃗ = constante.

### Deuxième loi (Principe fondamental de la dynamique - PFD)
Dans un référentiel galiléen, la somme des forces extérieures appliquées à un corps est égale au produit de sa masse par son accélération :
**Σ F⃗ = m × a⃗**

### Troisième loi (Principe des actions réciproques)
Si un corps A exerce une force F⃗(A/B) sur un corps B, alors B exerce sur A une force F⃗(B/A) telle que : F⃗(A/B) = -F⃗(B/A). Ces deux forces ont même direction, même intensité, mais des sens opposés.

## 2. Applications

### Chute libre
Un corps en chute libre (sans frottement) n'est soumis qu'à son poids P⃗ = m × g⃗.
D'après le PFD : a⃗ = g⃗ (accélération constante vers le bas, g ≈ 9,8 m/s²).
- Vitesse : v(t) = v₀ + gt (si chute verticale vers le bas)
- Position : y(t) = y₀ + v₀t + ½gt²

### Plan incliné
Sur un plan incliné d'angle α, en projetant le PFD :
- Selon l'axe du plan : ma = mg sin(α) - f (avec f = force de frottement)
- Selon l'axe perpendiculaire : N = mg cos(α)

### Mouvement circulaire
Pour un mouvement circulaire uniforme de rayon R et vitesse v :
L'accélération centripète est : **a = v²/R = ω²R**
La force centripète nécessaire : F = mv²/R

## 3. Travail d'une force

Le travail d'une force constante F⃗ lors d'un déplacement AB⃗ est :
**W(F⃗) = F⃗ · AB⃗ = F × AB × cos(α)**

- W > 0 : travail moteur
- W < 0 : travail résistant
- W = 0 : force perpendiculaire au déplacement

Travail du poids : W(P⃗) = mgh (où h est la différence d'altitude)`,
    keyFormulas: [
      "Σ F⃗ = m × a⃗ (PFD)",
      "P = mg (poids)",
      "v(t) = v₀ + gt (chute libre)",
      "y(t) = y₀ + v₀t + ½gt² (chute libre)",
      "a = v²/R (accélération centripète)",
      "W = F × d × cos(α) (travail d'une force)",
    ],
  },
  {
    subject: "physique",
    title: "Électricité : Circuits RLC",
    chapter: 2,
    serie: ["C", "D"],
    summary:
      "Étude des circuits RLC en régime sinusoïdal forcé : impédance, résonance, déphasage, puissance. Oscillations libres amorties et non amorties.",
    content: `# Électricité : Circuits RLC

## 1. Composants

### Résistance (R)
- Unité : Ohm (Ω)
- Loi d'Ohm : U_R = R × I
- La tension est en phase avec le courant

### Bobine (Inductance L)
- Unité : Henry (H)
- U_L = L × dI/dt
- En régime sinusoïdal : U_L = L × ω × I
- La tension est en avance de π/2 sur le courant

### Condensateur (Capacité C)
- Unité : Farad (F)
- q = C × U_C et I = dq/dt = C × dU_C/dt
- En régime sinusoïdal : U_C = I / (C × ω)
- La tension est en retard de π/2 sur le courant

## 2. Circuit RLC série en régime sinusoïdal

L'**impédance** du circuit est :
**Z = √(R² + (Lω - 1/(Cω))²)**

L'intensité maximale est : I_max = U_max / Z

Le **déphasage** φ entre la tension et le courant :
**tan(φ) = (Lω - 1/(Cω)) / R**

## 3. Résonance

La **résonance** se produit quand l'impédance est minimale (Z = R), c'est-à-dire quand :
**Lω₀ = 1/(Cω₀)** soit **ω₀ = 1/√(LC)**

À la résonance :
- L'intensité est maximale : I_max = U_max / R
- Le déphasage est nul : φ = 0
- La fréquence de résonance : **f₀ = 1/(2π√(LC))**

## 4. Oscillations libres

### Sans amortissement (circuit LC)
L'équation différentielle est : L × d²q/dt² + q/C = 0
Solution : q(t) = Q_max × cos(ω₀t + φ) avec ω₀ = 1/√(LC)

### Avec amortissement (circuit RLC)
L'équation différentielle est : L × d²q/dt² + R × dq/dt + q/C = 0
Selon la valeur de R, le régime est :
- **Pseudo-périodique** si R < 2√(L/C)
- **Critique** si R = 2√(L/C)
- **Apériodique** si R > 2√(L/C)

## 5. Puissance en régime sinusoïdal

- Puissance moyenne : **P = U_eff × I_eff × cos(φ)**
- cos(φ) est le **facteur de puissance**
- À la résonance, cos(φ) = 1 et la puissance est maximale`,
    keyFormulas: [
      "Z = √(R² + (Lω - 1/(Cω))²) (impédance)",
      "ω₀ = 1/√(LC) (pulsation de résonance)",
      "f₀ = 1/(2π√(LC)) (fréquence de résonance)",
      "tan(φ) = (Lω - 1/(Cω))/R (déphasage)",
      "P = U_eff × I_eff × cos(φ) (puissance moyenne)",
    ],
  },
  {
    subject: "physique",
    title: "Ondes mécaniques",
    chapter: 3,
    serie: ["C", "D"],
    summary:
      "Propagation des ondes mécaniques, ondes transversales et longitudinales, caractéristiques des ondes périodiques, diffraction et interférences.",
    content: `# Ondes mécaniques

## 1. Définition et classification

Une **onde mécanique** est la propagation d'une perturbation dans un milieu matériel sans transport de matière, mais avec transport d'énergie.

### Types d'ondes
- **Onde transversale** : la perturbation est perpendiculaire à la direction de propagation (ex : onde sur une corde)
- **Onde longitudinale** : la perturbation est parallèle à la direction de propagation (ex : onde sonore)

## 2. Caractéristiques d'une onde périodique

- **Période T** : durée d'un motif élémentaire (en secondes)
- **Fréquence f** : nombre de motifs par seconde, f = 1/T (en Hertz)
- **Longueur d'onde λ** : distance parcourue pendant une période
- **Célérité v** : vitesse de propagation de l'onde

**Relation fondamentale** : **λ = v × T = v / f**

## 3. Onde progressive sinusoïdale

L'élongation d'un point M situé à la distance x de la source est :
**y(x, t) = A × sin(2π(t/T - x/λ) + φ)**

ou de manière équivalente : y(x, t) = A × sin(ωt - kx + φ)

avec :
- A : amplitude
- ω = 2π/T : pulsation
- k = 2π/λ : nombre d'onde

## 4. Diffraction

Quand une onde rencontre un obstacle ou une ouverture de dimension comparable à sa longueur d'onde, elle se **diffracte** : elle change de direction de propagation.

La diffraction est d'autant plus marquée que l'ouverture (de largeur a) est petite devant λ.
**Angle de diffraction** : θ ≈ λ / a (en radians)

## 5. Interférences

Quand deux ondes de même fréquence se superposent, elles **interfèrent** :
- **Interférences constructives** : les ondes s'ajoutent (différence de marche δ = nλ)
- **Interférences destructives** : les ondes s'annulent (δ = (n + ½)λ)

La **différence de marche** entre deux sources S₁ et S₂ en un point M est :
δ = d₂ - d₁ = S₂M - S₁M

## 6. Ondes sonores

Le son est une onde longitudinale qui se propage dans les milieux matériels.
- Vitesse dans l'air (20°C) : v ≈ 340 m/s
- Fréquences audibles : 20 Hz à 20 000 Hz
- Niveau sonore : L = 10 × log(I/I₀) en dB, avec I₀ = 10⁻¹² W/m²`,
    keyFormulas: [
      "λ = v × T = v/f",
      "y(x,t) = A sin(ωt - kx + φ)",
      "ω = 2π/T, k = 2π/λ",
      "θ ≈ λ/a (diffraction)",
      "Interférences constructives : δ = nλ",
      "L = 10 log(I/I₀) (niveau sonore en dB)",
    ],
  },
  {
    subject: "physique",
    title: "Physique nucléaire",
    chapter: 4,
    serie: ["C", "D"],
    summary:
      "Structure du noyau atomique, radioactivité α, β et γ, loi de décroissance radioactive, énergie de liaison et réactions nucléaires (fission et fusion).",
    content: `# Physique nucléaire

## 1. Structure du noyau

Le noyau atomique est constitué de **nucléons** :
- **Protons** (charge +e, masse mₚ ≈ 1,673 × 10⁻²⁷ kg)
- **Neutrons** (charge nulle, masse mₙ ≈ 1,675 × 10⁻²⁷ kg)

Notation : ᴬ_Z X où Z = nombre de protons (numéro atomique), A = nombre de nucléons (nombre de masse), N = A - Z = nombre de neutrons.

Des **isotopes** sont des noyaux ayant le même Z mais des A différents (ex : ¹²C et ¹⁴C).

## 2. Radioactivité

Un noyau **instable** se transforme spontanément en émettant des particules. C'est la **radioactivité**.

### Radioactivité α
Le noyau émet un noyau d'hélium ⁴₂He :
ᴬ_Z X → ᴬ⁻⁴_(Z-2) Y + ⁴₂He

### Radioactivité β⁻
Un neutron se transforme en proton avec émission d'un électron :
ᴬ_Z X → ᴬ_(Z+1) Y + ⁰₋₁e + ν̄ₑ

### Radioactivité β⁺
Un proton se transforme en neutron avec émission d'un positron :
ᴬ_Z X → ᴬ_(Z-1) Y + ⁰₊₁e + νₑ

### Rayonnement γ
Le noyau excité libère son énergie excédentaire sous forme de photon γ (pas de changement de A ni Z).

## 3. Loi de décroissance radioactive

Le nombre de noyaux radioactifs suit une loi exponentielle :
**N(t) = N₀ × e^(-λt)**

L'**activité** (nombre de désintégrations par seconde) : **A(t) = λ × N(t) = A₀ × e^(-λt)** (en Becquerels, Bq)

La **demi-vie** (ou période) t₁/₂ : temps au bout duquel la moitié des noyaux se sont désintégrés :
**t₁/₂ = ln(2) / λ ≈ 0,693 / λ**

## 4. Énergie de liaison

La masse du noyau est inférieure à la somme des masses de ses nucléons. Cette différence est le **défaut de masse** :
Δm = Z × mₚ + N × mₙ - m(noyau)

L'**énergie de liaison** : **E_l = Δm × c²**

L'énergie de liaison par nucléon E_l/A permet de comparer la stabilité des noyaux. Les noyaux les plus stables (fer, nickel) ont E_l/A ≈ 8,8 MeV.

## 5. Réactions nucléaires

### Fission
Un noyau lourd se scinde en deux noyaux plus légers : ²³⁵U + ¹n → ⁹⁴Sr + ¹³⁹Xe + 3¹n + énergie.
C'est le principe des centrales nucléaires.

### Fusion
Deux noyaux légers fusionnent en un noyau plus lourd : ²H + ³H → ⁴He + ¹n + énergie.
C'est la réaction qui a lieu dans les étoiles.

L'énergie libérée : **E = |Δm| × c²** (équivalence masse-énergie d'Einstein)`,
    keyFormulas: [
      "N(t) = N₀ × e^(-λt)",
      "t₁/₂ = ln(2)/λ (demi-vie)",
      "A(t) = λN(t) (activité en Bq)",
      "E = Δm × c² (énergie de liaison)",
      "1 u = 931,5 MeV/c²",
    ],
  },

  // =============== SCIENCES NATURELLES ===============
  {
    subject: "sciences-naturelles",
    title: "Génétique",
    chapter: 1,
    serie: ["C", "D"],
    summary:
      "Transmission des caractères héréditaires, croisements monohybrides et dihybrides, dominance complète et incomplète, codominance, hérédité liée au sexe.",
    content: `# Génétique

## 1. Notions fondamentales

- **Gène** : portion d'ADN codant pour un caractère héréditaire
- **Allèle** : version d'un gène (ex : allèle A et allèle a)
- **Génotype** : ensemble des allèles d'un individu (AA, Aa, aa)
- **Phénotype** : expression observable du génotype
- **Homozygote** : deux allèles identiques (AA ou aa)
- **Hétérozygote** : deux allèles différents (Aa)
- **Dominant** : allèle qui s'exprime chez l'hétérozygote (noté en majuscule)
- **Récessif** : allèle masqué chez l'hétérozygote (noté en minuscule)

## 2. Lois de Mendel

### Première loi : Uniformité des hybrides de première génération
Le croisement de deux lignées pures (homozygotes) donne une génération F1 uniforme.
Exemple : AA × aa → tous Aa (phénotype dominant)

### Deuxième loi : Ségrégation des caractères
Lors de la formation des gamètes, les deux allèles d'un gène se séparent. Chaque gamète reçoit un seul allèle.
F1 × F1 : Aa × Aa → ¼ AA, ½ Aa, ¼ aa → 3/4 phénotype dominant, 1/4 récessif

### Troisième loi : Assortiment indépendant
Des gènes situés sur des chromosomes différents se transmettent indépendamment.

## 3. Croisement dihybride

Croisement portant sur deux caractères (deux gènes).
Si les gènes sont indépendants : F2 donne un rapport 9:3:3:1

Exemple : AaBb × AaBb → 9 A_B_ : 3 A_bb : 3 aaB_ : 1 aabb

## 4. Dominance incomplète et codominance

### Dominance incomplète
L'hétérozygote a un phénotype intermédiaire.
Exemple : fleur rouge (RR) × fleur blanche (BB) → fleur rose (RB)

### Codominance
Les deux allèles s'expriment simultanément chez l'hétérozygote.
Exemple : groupes sanguins AB (allèle A et allèle B codominants)

## 5. Hérédité liée au sexe

Les gènes portés par le chromosome X se transmettent différemment chez les garçons et les filles.

Exemple du daltonisme (gène récessif porté par X) :
- Femme porteuse : X^D X^d (vision normale)
- Homme daltonien : X^d Y
- Un père daltonien ne transmet jamais le daltonisme à ses fils (il transmet Y)

## 6. Le test-cross (croisement test)

Pour déterminer le génotype d'un individu de phénotype dominant, on le croise avec un homozygote récessif :
- Si tous les descendants ont le phénotype dominant → parent homozygote (AA)
- Si 50% dominant et 50% récessif → parent hétérozygote (Aa)`,
    keyFormulas: [
      "F2 monohybride : 3/4 dominant, 1/4 récessif",
      "F2 dihybride (gènes indépendants) : 9:3:3:1",
      "Test-cross : AA × aa → 100% dominant, Aa × aa → 50:50",
      "Hérédité liée au sexe : X^D X^d × X^D Y",
    ],
  },
  {
    subject: "sciences-naturelles",
    title: "Géologie : Tectonique des plaques",
    chapter: 2,
    serie: ["C", "D"],
    summary:
      "Structure interne de la Terre, dérive des continents, plaques lithosphériques, types de limites de plaques, phénomènes associés (volcans, séismes, formation de montagnes).",
    content: `# Géologie : Tectonique des plaques

## 1. Structure interne de la Terre

La Terre est composée de couches concentriques :
- **Croûte** (ou écorce) : continentale (30-70 km, granit) ou océanique (5-10 km, basalte)
- **Manteau supérieur** : de 30 à 670 km, péridotite
- **Manteau inférieur** : de 670 à 2900 km
- **Noyau externe** : liquide, de 2900 à 5100 km (fer et nickel)
- **Noyau interne** (graine) : solide, de 5100 à 6371 km

La **lithosphère** (croûte + partie supérieure rigide du manteau, ~100 km) repose sur l'**asthénosphère** (zone ductile, partiellement fondue).

## 2. La dérive des continents

En 1912, Alfred Wegener propose la théorie de la dérive des continents. Ses arguments :
- **Complémentarité des côtes** (Amérique du Sud et Afrique)
- **Fossiles identiques** sur des continents séparés
- **Structures géologiques** qui se prolongent d'un continent à l'autre
- **Traces de glaciations** anciennes dans des zones aujourd'hui tropicales

## 3. Les plaques lithosphériques

La lithosphère est découpée en une douzaine de **plaques tectoniques** qui se déplacent les unes par rapport aux autres sur l'asthénosphère, entraînées par les **courants de convection** du manteau.

Les principales plaques : Pacifique, Nord-Américaine, Sud-Américaine, Eurasiatique, Africaine, Indo-Australienne, Antarctique.

## 4. Les limites de plaques

### Limites divergentes (dorsales)
Les plaques s'éloignent l'une de l'autre. Du magma remonte et crée de la nouvelle croûte océanique. C'est l'**expansion océanique**.
Exemple : dorsale médio-atlantique.

### Limites convergentes
- **Subduction** : une plaque océanique plonge sous une autre plaque (fosse océanique, volcans, séismes profonds). Exemple : fosse des Mariannes.
- **Collision** : deux plaques continentales se rencontrent, formant des chaînes de montagnes. Exemple : Himalaya (plaque indienne et eurasiatique).

### Limites transformantes (failles)
Les plaques coulissent horizontalement l'une contre l'autre. Exemple : faille de San Andreas.

## 5. Phénomènes associés

- **Séismes** : libération brutale d'énergie aux limites de plaques
- **Volcanisme** : éruptions aux dorsales (effusif) et aux zones de subduction (explosif)
- **Formation des montagnes** (orogenèse) : aux zones de convergence`,
    keyFormulas: [
      "Vitesse de déplacement des plaques : 1 à 15 cm/an",
      "Lithosphère = croûte + manteau supérieur rigide (~100 km)",
      "Divergence → dorsale → croûte océanique nouvelle",
      "Convergence → subduction ou collision",
    ],
  },
  {
    subject: "sciences-naturelles",
    title: "Immunologie",
    chapter: 3,
    serie: ["C", "D"],
    summary:
      "Le système immunitaire, réponse immunitaire innée et adaptative, lymphocytes B et T, anticorps, vaccination et immunodéficience.",
    content: `# Immunologie

## 1. Le système immunitaire

Le **système immunitaire** protège l'organisme contre les agents pathogènes (bactéries, virus, parasites) et les cellules anormales.

### Les acteurs principaux
- **Barrières naturelles** : peau, muqueuses, sécrétions (larmes, sueur, acide gastrique)
- **Cellules immunitaires** : leucocytes (globules blancs) dans le sang et les organes lymphoïdes
- **Molécules** : anticorps, complément, cytokines

## 2. L'immunité innée (non spécifique)

C'est la première ligne de défense, rapide mais non spécifique :

### La réaction inflammatoire
1. Rougeur, chaleur, gonflement, douleur
2. Les **macrophages** et **granulocytes** phagocytent les pathogènes
3. Libération de médiateurs chimiques (histamine, prostaglandines)

### La phagocytose
Les phagocytes (macrophages, neutrophiles) englobent et digèrent les agents pathogènes :
1. Reconnaissance et adhésion
2. Ingestion (endocytose)
3. Digestion (par les enzymes lysosomales)
4. Rejet des déchets

## 3. L'immunité adaptative (spécifique)

Plus lente mais spécifique et dotée d'une **mémoire immunologique**.

### Réponse humorale (lymphocytes B)
- Les **lymphocytes B** reconnaissent les antigènes grâce à leurs récepteurs
- Après activation, ils se différencient en **plasmocytes** qui sécrètent des **anticorps** (immunoglobulines)
- Les anticorps se fixent spécifiquement sur les antigènes : **complexe antigène-anticorps**
- Neutralisation, opsonisation, activation du complément

### Réponse cellulaire (lymphocytes T)
- Les **lymphocytes T cytotoxiques (T8 ou CD8+)** détruisent les cellules infectées par contact direct (libération de perforine et granzymes)
- Les **lymphocytes T auxiliaires (T4 ou CD4+)** coordonnent la réponse immunitaire en sécrétant des cytokines

## 4. Mémoire immunitaire

Après une première rencontre avec un antigène, des **cellules mémoire** (B et T) persistent dans l'organisme. Lors d'un second contact, la réponse est plus rapide, plus intense et plus durable : c'est la **réponse secondaire**.

## 5. Vaccination

Le vaccin contient des antigènes atténués ou inactivés qui stimulent le système immunitaire sans provoquer la maladie. Il crée une **mémoire immunitaire** protectrice.

## 6. Immunodéficience

Le **VIH** (Virus de l'Immunodéficience Humaine) infecte les lymphocytes T4, entraînant une chute de leur nombre et une immunodéficience sévère (**SIDA**).`,
    keyFormulas: [
      "Immunité innée : réaction inflammatoire + phagocytose",
      "Immunité adaptative : humorale (anticorps) + cellulaire (LT cytotoxiques)",
      "Anticorps + Antigène → Complexe immun",
      "Vaccination → Mémoire immunitaire → Réponse secondaire rapide",
    ],
  },
  {
    subject: "sciences-naturelles",
    title: "Écologie : Les écosystèmes",
    chapter: 4,
    serie: ["C", "D"],
    summary:
      "Structure et fonctionnement des écosystèmes, chaînes et réseaux alimentaires, cycles biogéochimiques, flux d'énergie et impact de l'homme sur l'environnement.",
    content: `# Écologie : Les écosystèmes

## 1. Définitions

- **Écosystème** : ensemble formé par un milieu de vie (biotope) et les êtres vivants qui l'occupent (biocénose), ainsi que les interactions entre eux.
- **Biotope** : milieu physico-chimique (sol, eau, air, lumière, température)
- **Biocénose** : ensemble des êtres vivants d'un écosystème
- **Écosystème = Biotope + Biocénose + Interactions**

## 2. Les relations trophiques

### Chaîne alimentaire
Séquence linéaire d'êtres vivants où chacun mange le précédent :
Producteur → Consommateur primaire → Consommateur secondaire → Consommateur tertiaire

Exemple d'un écosystème sahélien mauritanien :
Acacia → Criquet → Lézard → Serpent → Aigle

### Réseau trophique
Ensemble interconnecté de chaînes alimentaires dans un écosystème.

### Niveaux trophiques
- **Producteurs** (autotrophes) : végétaux, phytoplancton (photosynthèse)
- **Consommateurs primaires** (herbivores) : criquets, gazelles
- **Consommateurs secondaires** (carnivores) : lézards, petits prédateurs
- **Décomposeurs** : bactéries, champignons (recyclage de la matière organique)

## 3. Flux d'énergie

L'énergie circule dans l'écosystème de manière **unidirectionnelle** :
Soleil → Producteurs → Consommateurs → Décomposeurs

À chaque niveau trophique, environ **90%** de l'énergie est perdue (respiration, chaleur). Seuls **10%** sont transférés au niveau suivant.

**Productivité primaire** : quantité de matière organique produite par les producteurs par unité de temps.

## 4. Cycles biogéochimiques

La matière circule de manière **cyclique** dans les écosystèmes.

### Cycle du carbone
CO₂ atmosphérique → Photosynthèse → Matière organique → Respiration/Décomposition → CO₂
Les combustibles fossiles (charbon, pétrole) sont du carbone stocké depuis des millions d'années.

### Cycle de l'azote
N₂ atmosphérique → Fixation (bactéries) → NH₄⁺ → Nitrification → NO₃⁻ → Absorption par les plantes → Dénitrification → N₂

## 5. Impact de l'homme

- **Déforestation** : destruction des habitats, érosion des sols (problème majeur en Mauritanie avec l'avancée du désert)
- **Pollution** : contamination de l'eau, de l'air et des sols
- **Surpêche** : épuisement des ressources halieutiques (côtes mauritaniennes)
- **Effet de serre** : augmentation du CO₂ → réchauffement climatique
- **Désertification** : dégradation des terres en zones arides, particulièrement préoccupante en Afrique de l'Ouest

## 6. Protection de l'environnement

- Création d'aires protégées (Parc National du Banc d'Arguin en Mauritanie)
- Reboisement et lutte contre la désertification
- Gestion durable des ressources naturelles
- Réduction des émissions de gaz à effet de serre`,
    keyFormulas: [
      "Écosystème = Biotope + Biocénose + Interactions",
      "Rendement écologique ≈ 10% entre niveaux trophiques",
      "Photosynthèse : 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
      "Chaîne alimentaire : Producteur → C1 → C2 → C3",
    ],
  },
];

module.exports = coursesData;
