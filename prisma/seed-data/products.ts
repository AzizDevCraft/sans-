type CategorySeed = {
  name: "snacks" | "meals" | "shots"
  label: string
  tagline: string 
  order: number 
  imageName: string 
  slug: "snacks" | "meals" | "shots"
}

type ProductSeed = {
  name: string
  title: string
  description: string
  categorie: string
  calories: number | null
  proteins: number
  priceInCount: number
  /** Prix au kilo — `null` quand non commercialisé au poids. */
  secondPriceInKg: number | null
  unitCount: number
  slug: string
}

export const category: CategorySeed[] = [
  {
    name: "snacks",
    label: "Snacks protéinés",
    tagline: "Energy balls, barres, cookies équilibrés",
    order: 1,
    imageName: "echequier-v2.jpg",
    slug: "snacks",
  },
  {
    name: "meals",
    label: "Bowls équilibrés",
    tagline: "Repas complets pour le déjeuner",
    order: 2,
    imageName: "bowls-2.jpg",
    slug: "meals",
  },
  {
    name: "shots",
    label: "Shot énergisant",
    tagline: "L'énergie naturelle qui vous réveille",
    order: 3,
    imageName: "healthyShot.jpg",
    slug: "shots",
  },
]

export const products: ProductSeed[] = [
  {
    name: "power pops",
    title: "Power pops - Brownies Balls Protéinées",
    description:
      "Bouchées brownie protéinées, prêtes à grignoter partout. Préparé chaque jour à Tunis avec de vrais ingrédients, sans additifs ni sucres ajoutés.",
    categorie: "snacks",
    calories: 40,
    proteins: 4,
    priceInCount: 6,
    secondPriceInKg: 95,
    unitCount: 3,
    slug: "power-pops",
  },
  {
    name: "doughies",
    title: "Doughies - Cookie Dough Balls",
    description:
      "Bouchées façon pâte à cookie, protéinées et fondantes, parfaites avant ou après le sport. Préparées chaque jour à Tunis, sans additifs ni sucres ajoutés.",
    categorie: "snacks",
    calories: 40,
    proteins: 3,
    priceInCount: 6,
    secondPriceInKg: 95,
    unitCount: 3,
    slug: "doughies",
  },
  {
    name: "good mousse",
    title: "Good Mousse - mousse au chocholat protéiné",
    description:
      "Mousse au chocolat noir protéinée, légère et onctueuse, pour un dessert gourmand sans excès. Préparée chaque jour à Tunis, sans additifs ni sucres ajoutés.",
    categorie: "snacks",
    calories: 150,
    proteins: 12,
    priceInCount: 11,
    secondPriceInKg: null,
    unitCount: 1,
    slug: "good-mousse",
  },
  {
    name: "crunchies",
    title: "Crunchies - Protéine Bar",
    description:
      "Barre croquante aux graines et au miel bio, idéale pour tenir jusqu'au prochain repas. Préparée chaque jour à Tunis avec de vrais ingrédients, sans additifs.",
    categorie: "snacks",
    calories: 50,
    proteins: 3,
    priceInCount: 15,
    secondPriceInKg: null,
    unitCount: 1,
    slug: "crunchies",
  },
  {
    name: "fudgy",
    title: "Fudgy - Brownies Protéiné",
    description:
      "Brownie protéiné au chocolat noir, fondant à cœur, pour se faire plaisir sans culpabiliser. Préparé chaque jour à Tunis avec de vrais ingrédients, sans additifs.",
    categorie: "snacks",
    calories: 160,
    proteins: 7,
    priceInCount: 6,
    secondPriceInKg: null,
    unitCount: 1,
    slug: "fudgy",
  },
  {
    name: "chickly",
    title: "Chickly - Bowl Poulet & Boulgour",
    description:
      "Bowl complet au poulet grillé, boulgour et légumes croquants, pensé pour le déjeuner. Préparé chaque jour à Tunis avec des produits frais, sans additifs.",
    categorie: "meals",
    calories: 560,
    proteins: 50,
    priceInCount: 20,
    secondPriceInKg: null,
    unitCount: 1,
    slug: "chickly",
  },
  {
    name: "shrimpy",
    title: "Shrimpy - Bowl Crevette & Quinoa",
    description:
      "Bowl léger aux crevettes, quinoa et légumes frais, complet sans être lourd. Préparé chaque jour à Tunis avec des produits frais, sans additifs.",
    categorie: "meals",
    calories: 400,
    proteins: 30,
    priceInCount: 28,
    secondPriceInKg: null,
    unitCount: 1,
    slug: "shrimpy",
  },
  {
    name: "tunny",
    title: "Tunny - Sandwich au thon",
    description:
      "Sandwich au thon et fromage frais dans un pain brioché complet maison, à emporter partout. Préparé chaque jour à Tunis avec de vrais ingrédients, sans additifs.",
    categorie: "meals",
    calories: 540,
    proteins: 40,
    priceInCount: 10,
    secondPriceInKg: null,
    unitCount: 1,
    slug: "tunny",
  },
  {
    name: "gingy shot carotte",
    title: "Gingy Shot - Sunny carotte orange twist",
    description:
      "Shot vitaminé carotte, orange et gingembre, pour un coup de boost instantané. Pressé chaque jour à Tunis avec de vrais fruits, sans additifs ni sucres ajoutés.",
    categorie: "shots",
    calories: null,
    proteins: 0,
    priceInCount: 5,
    secondPriceInKg: null,
    unitCount: 1,
    slug: "gingy-shot-carotte",
  },
  {
    name: "gingy shot lemon",
    title: "Gingy Shot - apple lemon & ginger",
    description:
      "Shot pomme, citron et gingembre, vif et piquant pour réveiller l'organisme. Pressé chaque jour à Tunis avec de vrais fruits, sans additifs ni sucres ajoutés.",
    categorie: "shots",
    calories: null,
    proteins: 0,
    priceInCount: 5,
    secondPriceInKg: null,
    unitCount: 1,
    slug: "gingy-shot-lemon",
  },
]