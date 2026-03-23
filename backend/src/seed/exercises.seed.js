const exercisesData = [
  // =============== MATHÉMATIQUES (6 QCM) ===============
  {
    subject: "maths",
    type: "qcm",
    difficulty: "facile",
    serie: "D",
    question:
      "La suite (Uₙ) définie par Uₙ = 3n + 1 est :",
    options: [
      { label: "A", text: "Arithmétique de raison 3" },
      { label: "B", text: "Géométrique de raison 3" },
      { label: "C", text: "Ni arithmétique ni géométrique" },
      { label: "D", text: "Constante" },
    ],
    correctAnswer: "A",
    explanation:
      "C'est une suite arithmétique de raison 3 car Uₙ₊₁ - Uₙ = 3(n+1) + 1 - (3n + 1) = 3, qui est une constante. La raison r = 3.",
    points: 1,
  },
  {
    subject: "maths",
    type: "qcm",
    difficulty: "moyen",
    serie: "D",
    question:
      "La dérivée de f(x) = ln(2x + 1) est :",
    options: [
      { label: "A", text: "f'(x) = 1/(2x + 1)" },
      { label: "B", text: "f'(x) = 2/(2x + 1)" },
      { label: "C", text: "f'(x) = 2x/(2x + 1)" },
      { label: "D", text: "f'(x) = 1/(2x)" },
    ],
    correctAnswer: "B",
    explanation:
      "On utilise la formule (ln u)' = u'/u. Ici u = 2x + 1 donc u' = 2. Ainsi f'(x) = 2/(2x + 1).",
    points: 1,
  },
  {
    subject: "maths",
    type: "qcm",
    difficulty: "moyen",
    serie: "D",
    question:
      "Quelle est la limite de la suite (Uₙ) = (1/2)ⁿ quand n tend vers +∞ ?",
    options: [
      { label: "A", text: "+∞" },
      { label: "B", text: "1" },
      { label: "C", text: "0" },
      { label: "D", text: "-∞" },
    ],
    correctAnswer: "C",
    explanation:
      "C'est une suite géométrique de raison q = 1/2. Comme |q| = 1/2 < 1, la suite converge vers 0. En effet, lim(n→+∞) qⁿ = 0 quand |q| < 1.",
    points: 1,
  },
  {
    subject: "maths",
    type: "qcm",
    difficulty: "difficile",
    serie: "C",
    question:
      "On lance un dé équilibré 4 fois. La probabilité d'obtenir exactement 2 fois le chiffre 6 est :",
    options: [
      { label: "A", text: "C(4,2) × (1/6)² × (5/6)²" },
      { label: "B", text: "(1/6)² × (5/6)²" },
      { label: "C", text: "C(4,2) × (1/6)⁴" },
      { label: "D", text: "4 × (1/6)² × (5/6)²" },
    ],
    correctAnswer: "A",
    explanation:
      "C'est une loi binomiale B(4, 1/6). P(X = 2) = C(4,2) × (1/6)² × (5/6)² = 6 × (1/36) × (25/36) = 150/1296 ≈ 0,1157. Le coefficient binomial C(4,2) = 6 représente le nombre de façons de choisir 2 lancers parmi 4 pour obtenir un 6.",
    points: 2,
  },
  {
    subject: "maths",
    type: "qcm",
    difficulty: "facile",
    serie: "D",
    question: "La valeur de e^(ln 5) est :",
    options: [
      { label: "A", text: "5" },
      { label: "B", text: "ln 5" },
      { label: "C", text: "e⁵" },
      { label: "D", text: "5e" },
    ],
    correctAnswer: "A",
    explanation:
      "Les fonctions exponentielle et logarithme népérien sont réciproques l'une de l'autre. Donc pour tout x > 0 : e^(ln x) = x. Ainsi e^(ln 5) = 5.",
    points: 1,
  },
  {
    subject: "maths",
    type: "qcm",
    difficulty: "moyen",
    serie: "C",
    question:
      "Dans un repère orthonormé de l'espace, le plan passant par A(1, 0, 2) de vecteur normal n⃗(2, -1, 3) a pour équation :",
    options: [
      { label: "A", text: "2x - y + 3z - 8 = 0" },
      { label: "B", text: "2x - y + 3z + 8 = 0" },
      { label: "C", text: "x - y + 2z - 5 = 0" },
      { label: "D", text: "2x - y + 3z = 0" },
    ],
    correctAnswer: "A",
    explanation:
      "L'équation du plan est : 2(x-1) - 1(y-0) + 3(z-2) = 0, soit 2x - 2 - y + 3z - 6 = 0, donc 2x - y + 3z - 8 = 0.",
    points: 2,
  },

  // =============== PHYSIQUE (5 QCM) ===============
  {
    subject: "physique",
    type: "qcm",
    difficulty: "facile",
    serie: "D",
    question:
      "Un corps de masse m = 2 kg est soumis à une force résultante de 10 N. Son accélération est :",
    options: [
      { label: "A", text: "20 m/s²" },
      { label: "B", text: "5 m/s²" },
      { label: "C", text: "10 m/s²" },
      { label: "D", text: "0,2 m/s²" },
    ],
    correctAnswer: "B",
    explanation:
      "D'après le PFD (2ème loi de Newton) : F = ma, donc a = F/m = 10/2 = 5 m/s². L'accélération est directement proportionnelle à la force et inversement proportionnelle à la masse.",
    points: 1,
  },
  {
    subject: "physique",
    type: "qcm",
    difficulty: "moyen",
    serie: "D",
    question:
      "La fréquence de résonance d'un circuit RLC série avec L = 0,1 H et C = 10 μF est environ :",
    options: [
      { label: "A", text: "159 Hz" },
      { label: "B", text: "1000 Hz" },
      { label: "C", text: "50 Hz" },
      { label: "D", text: "500 Hz" },
    ],
    correctAnswer: "A",
    explanation:
      "f₀ = 1/(2π√(LC)) = 1/(2π√(0,1 × 10×10⁻⁶)) = 1/(2π√(10⁻⁶)) = 1/(2π × 10⁻³) = 1000/(2π) ≈ 159 Hz.",
    points: 2,
  },
  {
    subject: "physique",
    type: "qcm",
    difficulty: "facile",
    serie: "D",
    question:
      "Une onde sonore de fréquence f = 680 Hz se propage dans l'air à v = 340 m/s. Sa longueur d'onde est :",
    options: [
      { label: "A", text: "0,25 m" },
      { label: "B", text: "0,5 m" },
      { label: "C", text: "2 m" },
      { label: "D", text: "1 m" },
    ],
    correctAnswer: "B",
    explanation:
      "On utilise la relation λ = v/f = 340/680 = 0,5 m. La longueur d'onde est la distance parcourue par l'onde pendant une période.",
    points: 1,
  },
  {
    subject: "physique",
    type: "qcm",
    difficulty: "moyen",
    serie: "C",
    question:
      "La demi-vie d'un élément radioactif est t₁/₂ = 8 jours. Après 24 jours, la fraction restante de noyaux est :",
    options: [
      { label: "A", text: "1/2" },
      { label: "B", text: "1/4" },
      { label: "C", text: "1/8" },
      { label: "D", text: "1/16" },
    ],
    correctAnswer: "C",
    explanation:
      "Après 24 jours, il s'est écoulé 24/8 = 3 demi-vies. La fraction restante est (1/2)³ = 1/8. À chaque demi-vie, la moitié des noyaux se désintègrent.",
    points: 2,
  },
  {
    subject: "physique",
    type: "qcm",
    difficulty: "difficile",
    serie: "C",
    question:
      "Un corps de masse 0,5 kg tombe en chute libre sans vitesse initiale. Sa vitesse après 3 secondes est (g = 10 m/s²) :",
    options: [
      { label: "A", text: "15 m/s" },
      { label: "B", text: "30 m/s" },
      { label: "C", text: "45 m/s" },
      { label: "D", text: "5 m/s" },
    ],
    correctAnswer: "B",
    explanation:
      "En chute libre sans vitesse initiale : v = g × t = 10 × 3 = 30 m/s. La masse n'intervient pas dans la vitesse de chute libre (en l'absence de frottements). Tous les corps tombent à la même vitesse dans le vide.",
    points: 1,
  },

  // =============== SCIENCES NATURELLES (5 QCM) ===============
  {
    subject: "sciences-naturelles",
    type: "qcm",
    difficulty: "facile",
    serie: "D",
    question:
      "On croise deux plants hétérozygotes Aa. La proportion attendue de phénotypes récessifs en F2 est :",
    options: [
      { label: "A", text: "1/2" },
      { label: "B", text: "1/4" },
      { label: "C", text: "3/4" },
      { label: "D", text: "1/3" },
    ],
    correctAnswer: "B",
    explanation:
      "Le croisement Aa × Aa donne : 1/4 AA, 2/4 Aa, 1/4 aa. Le phénotype récessif correspond au génotype aa, soit 1/4 = 25% des descendants. C'est la deuxième loi de Mendel.",
    points: 1,
  },
  {
    subject: "sciences-naturelles",
    type: "qcm",
    difficulty: "moyen",
    serie: "D",
    question:
      "Les anticorps sont produits par :",
    options: [
      { label: "A", text: "Les lymphocytes T cytotoxiques" },
      { label: "B", text: "Les macrophages" },
      { label: "C", text: "Les plasmocytes (lymphocytes B différenciés)" },
      { label: "D", text: "Les granulocytes" },
    ],
    correctAnswer: "C",
    explanation:
      "Les anticorps (immunoglobulines) sont des protéines sécrétées par les plasmocytes, qui sont des lymphocytes B activés et différenciés. C'est la réponse immunitaire humorale (ou à médiation humorale).",
    points: 1,
  },
  {
    subject: "sciences-naturelles",
    type: "qcm",
    difficulty: "moyen",
    serie: "D",
    question:
      "La dorsale médio-atlantique est une limite de plaques de type :",
    options: [
      { label: "A", text: "Convergente (subduction)" },
      { label: "B", text: "Divergente" },
      { label: "C", text: "Transformante" },
      { label: "D", text: "Collision" },
    ],
    correctAnswer: "B",
    explanation:
      "La dorsale médio-atlantique est une limite divergente où les plaques s'éloignent l'une de l'autre. Du magma remonte et crée de la nouvelle croûte océanique. C'est le phénomène d'expansion des fonds océaniques.",
    points: 1,
  },
  {
    subject: "sciences-naturelles",
    type: "qcm",
    difficulty: "facile",
    serie: "D",
    question:
      "Dans une chaîne alimentaire, les producteurs sont des organismes :",
    options: [
      { label: "A", text: "Hétérotrophes" },
      { label: "B", text: "Autotrophes" },
      { label: "C", text: "Décomposeurs" },
      { label: "D", text: "Parasites" },
    ],
    correctAnswer: "B",
    explanation:
      "Les producteurs sont des organismes autotrophes : ils produisent leur propre matière organique à partir de matière minérale grâce à la photosynthèse (végétaux, algues, phytoplancton). Ils constituent le premier maillon de toute chaîne alimentaire.",
    points: 1,
  },
  {
    subject: "sciences-naturelles",
    type: "qcm",
    difficulty: "difficile",
    serie: "C",
    question:
      "Un homme daltonien (X^d Y) et une femme porteuse (X^D X^d) ont un fils. La probabilité qu'il soit daltonien est :",
    options: [
      { label: "A", text: "0" },
      { label: "B", text: "1/4" },
      { label: "C", text: "1/2" },
      { label: "D", text: "1" },
    ],
    correctAnswer: "C",
    explanation:
      "La mère (X^D X^d) produit deux types de gamètes : X^D et X^d. Le père (X^d Y) transmet Y à ses fils. Un fils reçoit son X de sa mère : il a 1/2 chance de recevoir X^d (daltonien) et 1/2 chance de recevoir X^D (normal). La probabilité est donc 1/2.",
    points: 2,
  },
];

module.exports = exercisesData;
