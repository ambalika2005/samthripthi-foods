import chilliImage from "../assets/products/chilli-powder.jpeg";
import corianderImage from "../assets/products/coriander-powder.jpeg";
import riceFlourImage from "../assets/products/rice-flour.jpeg";
import turmericImage from "../assets/products/turmeric-powder.jpeg";
import ravaImage from "../assets/products/rava.jpeg";
import avaloseImage from "../assets/products/avalose-podi.jpeg";
const products = [
  {
    id: 1,
    slug: "chilli-powder",
    name: "Chilli Powder",
    category: "Spices",
    description:
      "Bring rich colour, aroma and flavour to your everyday cooking with Samthripthi Chilli Powder.",
    ingredients: "Dried red chillies",
    image: chilliImage,
    sizes: [
      { weight: "100g", price: null },
      { weight: "250g", price: null },
      { weight: "500g", price: null },
      { weight: "1kg", price: null },
    ],
  },

  {
    id: 2,
    slug: "turmeric-powder",
    name: "Turmeric Powder",
    category: "Spices",
    description:
      "Quality turmeric powder for adding natural colour and flavour to your dishes.",
    ingredients: "Turmeric",
    image: turmericImage,
    sizes: [
      { weight: "100g", price: null },
      { weight: "250g", price: null },
      { weight: "500g", price: null },
      { weight: "1kg", price: null },
    ],
  },

  {
    id: 3,
    slug: "coriander-powder",
    name: "Coriander Powder",
    category: "Spices",
    description:
      "Aromatic coriander powder for traditional Kerala cooking.",
    ingredients: "Coriander seeds",
    image: corianderImage,
    sizes: [
      { weight: "100g", price: null },
      { weight: "250g", price: null },
      { weight: "500g", price: null },
      { weight: "1kg", price: null },
    ],
  },

  {
    id: 4,
    slug: "rava",
    name: "Rava",
    category: "Grocery",
    description:
      "Versatile rava, perfect for preparing upma, kesari and other delicious dishes.",
    ingredients: "Wheat semolina",
    image: ravaImage,
    sizes: [
      { weight: "500g", price: null },
      { weight: "1kg", price: null },
    ],
  },

  {
    id: 5,
    slug: "rice-flour",
    name: "Rice Flour",
    category: "Grocery",
    description:
      "Rice flour suitable for traditional Kerala snacks and everyday cooking.",
    ingredients: "Rice",
    image: riceFlourImage,
    sizes: [
      { weight: "500g", price: null },
      { weight: "1kg", price: null },
    ],
  },

  {
    id: 6,
    slug: "avalose-powder",
    name: "Avalose Powder",
    category: "Traditional Foods",
    description:
      "Traditional Kerala avalose powder prepared using roasted rice and coconut.",
    ingredients: "Roasted rice and coconut",
    image: avaloseImage,
    sizes: [
      { weight: "250g", price: null },
      { weight: "500g", price: null },
      { weight: "1kg", price: null },
    ],
  },
];

export default products;