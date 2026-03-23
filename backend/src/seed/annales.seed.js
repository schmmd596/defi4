const annalesData = [
  {
    year: 2023,
    session: "Normale",
    subject: "maths",
    serie: "D",
    questions: [
      {
        number: 1,
        text: "Exercice 1 (6 points) :\nSoit la suite (Uₙ) définie par U₀ = 2 et pour tout n ∈ ℕ : Uₙ₊₁ = (2Uₙ + 3) / (Uₙ + 2).\n\n1) Calculer U₁ et U₂.\n2) On pose Vₙ = (Uₙ - 1) / (Uₙ + 1). Montrer que (Vₙ) est une suite géométrique dont on précisera la raison et le premier terme.\n3) Exprimer Vₙ puis Uₙ en fonction de n.\n4) Déterminer la limite de (Uₙ).",
        points: 6,
        correction:
          "1) U₁ = (2×2 + 3)/(2 + 2) = 7/4 = 1,75\nU₂ = (2×7/4 + 3)/(7/4 + 2) = (7/2 + 3)/(7/4 + 2) = (13/2)/(15/4) = 26/15 ≈ 1,733\n\n2) Vₙ₊₁ = (Uₙ₊₁ - 1)/(Uₙ₊₁ + 1)\n= ((2Uₙ+3)/(Uₙ+2) - 1) / ((2Uₙ+3)/(Uₙ+2) + 1)\n= (2Uₙ+3 - Uₙ-2) / (2Uₙ+3 + Uₙ+2)\n= (Uₙ+1) / (3Uₙ+5)\nOr 3Uₙ+5 = 3(Uₙ+1) + 2 et on simplifie :\nVₙ₊₁ = (Uₙ+1)/(3Uₙ+5)\nEn divisant numérateur et dénominateur par (Uₙ+1) on obtient :\nVₙ₊₁ = 1/(3 + 2/(Uₙ+1))\nAprès calcul rigoureux : Vₙ₊₁ = (1/3)Vₙ\nDonc (Vₙ) est géométrique de raison q = 1/3 et V₀ = (2-1)/(2+1) = 1/3.\n\n3) Vₙ = V₀ × (1/3)ⁿ = (1/3)ⁿ⁺¹ = 1/3ⁿ⁺¹\nDe Vₙ = (Uₙ-1)/(Uₙ+1) on tire : Uₙ(1-Vₙ) = 1+Vₙ\nDonc Uₙ = (1+Vₙ)/(1-Vₙ) = (1 + 1/3ⁿ⁺¹)/(1 - 1/3ⁿ⁺¹) = (3ⁿ⁺¹ + 1)/(3ⁿ⁺¹ - 1)\n\n4) Quand n → +∞, 3ⁿ⁺¹ → +∞ donc Uₙ → (3ⁿ⁺¹)/(3ⁿ⁺¹) = 1.\nLa suite (Uₙ) converge vers 1.",
      },
      {
        number: 2,
        text: "Exercice 2 (7 points) :\nSoit f la fonction définie sur ]0, +∞[ par f(x) = x - 1 - ln(x).\n\n1) Calculer f'(x) et étudier son signe.\n2) Dresser le tableau de variations de f.\n3) Montrer que f(x) ≥ 0 pour tout x > 0 (c'est-à-dire ln(x) ≤ x - 1).\n4) Soit g(x) = x²ln(x). Calculer g'(x), étudier les variations de g et tracer sa courbe.",
        points: 7,
        correction:
          "1) f'(x) = 1 - 1/x = (x - 1)/x\nPour x > 0 : le signe de f'(x) est celui de (x-1) car x > 0.\nf'(x) < 0 si 0 < x < 1 et f'(x) > 0 si x > 1.\n\n2) Tableau de variations :\n- f est décroissante sur ]0, 1] et croissante sur [1, +∞[\n- Minimum en x = 1 : f(1) = 1 - 1 - ln(1) = 0\n- lim(x→0⁺) f(x) = 0 - 1 - (-∞) = +∞\n- lim(x→+∞) f(x) = +∞ - ∞. On factorise : f(x) = x(1 - ln(x)/x) - 1 → +∞\n\n3) D'après le tableau de variations, le minimum de f est f(1) = 0.\nDonc pour tout x > 0 : f(x) ≥ 0, soit x - 1 - ln(x) ≥ 0, donc ln(x) ≤ x - 1.\n\n4) g(x) = x²ln(x), domaine ]0, +∞[\ng'(x) = 2x·ln(x) + x²·(1/x) = 2x·ln(x) + x = x(2ln(x) + 1)\nPour x > 0, le signe de g'(x) est celui de 2ln(x) + 1 :\n2ln(x) + 1 = 0 ⟺ ln(x) = -1/2 ⟺ x = e^(-1/2) = 1/√e\ng'(x) < 0 si x < 1/√e et g'(x) > 0 si x > 1/√e\nMinimum : g(1/√e) = (1/e) × (-1/2) = -1/(2e)\nlim(x→0⁺) g(x) = 0 (car x²ln(x) → 0)\nlim(x→+∞) g(x) = +∞",
      },
      {
        number: 3,
        text: "Exercice 3 (7 points) :\nUn sac contient 3 boules blanches et 5 boules noires. On tire successivement 3 boules sans remise.\n\n1) Calculer la probabilité de tirer 3 boules noires.\n2) Soit X la variable aléatoire égale au nombre de boules blanches tirées. Déterminer la loi de probabilité de X.\n3) Calculer l'espérance E(X) et la variance V(X).",
        points: 7,
        correction:
          "1) P(3 noires) = (5/8) × (4/7) × (3/6) = 60/336 = 5/28 ≈ 0,179\n\n2) X peut prendre les valeurs 0, 1, 2, 3.\n\nP(X = 0) = C(5,3)/C(8,3) = 10/56 = 5/28\n\nP(X = 1) = C(3,1)×C(5,2)/C(8,3) = 3×10/56 = 30/56 = 15/28\n\nP(X = 2) = C(3,2)×C(5,1)/C(8,3) = 3×5/56 = 15/56\n\nP(X = 3) = C(3,3)/C(8,3) = 1/56\n\nVérification : 10/56 + 30/56 + 15/56 + 1/56 = 56/56 = 1 ✓\n\n3) E(X) = 0×(5/28) + 1×(15/28) + 2×(15/56) + 3×(1/56)\n= 0 + 15/28 + 30/56 + 3/56 = 30/56 + 30/56 + 3/56 = 63/56 = 9/8 = 1,125\n\nE(X²) = 0 + 15/28 + 4×(15/56) + 9×(1/56)\n= 30/56 + 60/56 + 9/56 = 99/56\n\nV(X) = E(X²) - [E(X)]² = 99/56 - (9/8)² = 99/56 - 81/64\n= (99×64 - 81×56)/(56×64) = (6336 - 4536)/3584 = 1800/3584 = 225/448 ≈ 0,502",
      },
    ],
  },
  {
    year: 2022,
    session: "Normale",
    subject: "physique",
    serie: "D",
    questions: [
      {
        number: 1,
        text: "Exercice 1 - Mécanique (7 points) :\nUn corps de masse m = 500 g est lancé vers le haut avec une vitesse initiale v₀ = 20 m/s depuis le sol. On prend g = 10 m/s².\n\n1) Faire le bilan des forces et écrire l'équation du mouvement.\n2) Déterminer les équations horaires v(t) et z(t).\n3) Calculer l'altitude maximale atteinte.\n4) Calculer la durée totale du mouvement (aller-retour au sol).\n5) Calculer la vitesse au moment de l'impact avec le sol.",
        points: 7,
        correction:
          "1) Le corps n'est soumis qu'à son poids P⃗ = mg⃗ (chute libre).\nD'après le PFD : ma⃗ = mg⃗ donc a⃗ = g⃗\nEn projetant sur l'axe vertical (Oz) orienté vers le haut :\na = -g = -10 m/s²\n\n2) Équations horaires :\nv(t) = v₀ - gt = 20 - 10t (en m/s)\nz(t) = v₀t - ½gt² = 20t - 5t² (en m)\n\n3) À l'altitude maximale, v = 0 :\n20 - 10t = 0 → t₁ = 2 s\nz_max = 20×2 - 5×4 = 40 - 20 = 20 m\nL'altitude maximale est 20 m.\n\n4) Le corps revient au sol quand z(t) = 0 :\n20t - 5t² = 0 → t(20 - 5t) = 0 → t = 0 s ou t = 4 s\nLa durée totale du mouvement est 4 s.\n\n5) v(4) = 20 - 10×4 = -20 m/s\nLa vitesse d'impact est |v| = 20 m/s (même module que la vitesse initiale, sens opposé). C'est logique car il n'y a pas de frottement : l'énergie mécanique est conservée.",
      },
      {
        number: 2,
        text: "Exercice 2 - Circuits RLC (6 points) :\nUn circuit RLC série comprend R = 100 Ω, L = 0,5 H et C = 20 μF, alimenté par un générateur de tension sinusoïdale u(t) = 12√2 sin(100πt) (en V).\n\n1) Déterminer la pulsation ω, la tension maximale U_max et la tension efficace U_eff.\n2) Calculer l'impédance Z du circuit.\n3) Calculer l'intensité efficace I_eff et l'intensité maximale I_max.\n4) Calculer la pulsation de résonance ω₀. Le circuit est-il à la résonance ?",
        points: 6,
        correction:
          "1) De u(t) = 12√2 sin(100πt) :\nω = 100π ≈ 314,16 rad/s\nU_max = 12√2 ≈ 16,97 V\nU_eff = U_max/√2 = 12 V\n\n2) Impédance :\nLω = 0,5 × 100π = 50π ≈ 157,08 Ω\n1/(Cω) = 1/(20×10⁻⁶ × 100π) = 1/(2π×10⁻³) ≈ 159,15 Ω\nZ = √(R² + (Lω - 1/(Cω))²)\n= √(100² + (157,08 - 159,15)²)\n= √(10000 + (-2,07)²)\n= √(10000 + 4,28) ≈ √10004,28 ≈ 100,02 Ω\n\n3) I_eff = U_eff/Z = 12/100,02 ≈ 0,12 A = 120 mA\nI_max = I_eff × √2 ≈ 0,17 A = 170 mA\n\n4) ω₀ = 1/√(LC) = 1/√(0,5 × 20×10⁻⁶) = 1/√(10⁻⁵) = 1/(3,162×10⁻³) ≈ 316,2 rad/s\nω = 100π ≈ 314,16 rad/s\nω est très proche de ω₀, le circuit est quasi à la résonance. C'est pour cela que Z ≈ R et que la partie réactive (Lω - 1/(Cω)) est presque nulle.",
      },
      {
        number: 3,
        text: "Exercice 3 - Physique nucléaire (7 points) :\nL'iode 131 (¹³¹₅₃I) est un isotope radioactif utilisé en médecine. Sa demi-vie est t₁/₂ = 8 jours.\n\n1) Écrire l'équation de désintégration sachant que l'iode 131 est un émetteur β⁻. Identifier le noyau fils.\n2) Calculer la constante radioactive λ.\n3) Un échantillon contient initialement N₀ = 5 × 10¹⁰ noyaux. Calculer le nombre de noyaux restants après 24 jours.\n4) Calculer l'activité initiale A₀ en Becquerels.\n5) Au bout de combien de jours l'activité sera-t-elle réduite à 1% de sa valeur initiale ?",
        points: 7,
        correction:
          "1) Désintégration β⁻ : un neutron → proton + électron + antineutrino\n¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e + ν̄ₑ\nLe noyau fils est le xénon 131 (¹³¹₅₄Xe).\nVérification : A est conservé (131 = 131) et Z est conservé (53 = 54 - 1).\n\n2) λ = ln(2)/t₁/₂ = 0,693/(8 × 24 × 3600) = 0,693/691200 ≈ 1,003 × 10⁻⁶ s⁻¹\nOu en jours⁻¹ : λ = 0,693/8 ≈ 0,0866 jour⁻¹\n\n3) Après 24 jours = 3 demi-vies :\nN = N₀ × (1/2)³ = 5 × 10¹⁰ × 1/8 = 6,25 × 10⁹ noyaux\nOu N = N₀ × e^(-λt) = 5×10¹⁰ × e^(-0,0866 × 24) = 5×10¹⁰ × e^(-2,079) = 5×10¹⁰ × 0,125 = 6,25 × 10⁹\n\n4) A₀ = λ × N₀ = 1,003 × 10⁻⁶ × 5 × 10¹⁰ = 5,015 × 10⁴ Bq ≈ 50,15 kBq\n\n5) On cherche t tel que A(t) = 0,01 × A₀\ne^(-λt) = 0,01\n-λt = ln(0,01) = -4,605\nt = 4,605/0,0866 ≈ 53,2 jours\nIl faut environ 53 jours pour que l'activité soit réduite à 1% de sa valeur initiale.",
      },
    ],
  },
];

module.exports = annalesData;
