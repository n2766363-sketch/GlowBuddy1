import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "1",
    name: "Hydrating Facial Cleanser",
    brand: "CeraVe",
    description: "A gentle, hydrating cleanser that removes dirt, oil, and makeup without disrupting the skin's natural protective barrier. Formulated with three essential ceramides and hyaluronic acid.",
    price: "$14.99",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    ingredients: ["Water", "Glycerin", "Cetearyl Alcohol", "Phenoxyethanol", "Stearyl Alcohol", "Cetyl Alcohol", "Ceramide Np", "Ceramide Ap", "Ceramide Eop"],
    keyIngredients: ["Ceramides", "Hyaluronic Acid", "Glycerin"],
    usage: "Apply to wet skin and massage gently. Rinse thoroughly with water.",
    tags: ["Fragrance-free", "Non-comedogenic", "Gentle"],
    compatibleSkinTypes: ["Dry", "Sensitive", "Normal", "Combination"],
    buyLink: "https://www.amazon.com/",
    reviews: [
      {
        id: "r1",
        userId: "u1",
        userName: "Sarah J.",
        rating: 5,
        comment: "This cleanser saved my dry skin! It's so gentle and doesn't strip my skin at all.",
        date: "2023-05-15"
      },
      {
        id: "r2",
        userId: "u2",
        userName: "Michael T.",
        rating: 4,
        comment: "Great for sensitive skin, doesn't cause any irritation.",
        date: "2023-04-22"
      }
    ]
  },
  {
    id: "2",
    name: "Vitamin C Serum",
    brand: "The Ordinary",
    description: "A highly-stable, water-free solution of 23% pure Vitamin C (L-Ascorbic Acid) that targets multiple signs of aging, including uneven skin tone and dullness.",
    price: "$5.80",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    ingredients: ["Ascorbic Acid", "Squalane", "Isodecyl Neopentanoate", "Isononyl Isononanoate", "Vitamin E", "Ethylated Ascorbic Acid"],
    keyIngredients: ["23% Pure Vitamin C", "Vitamin E", "Squalane"],
    usage: "Apply a small amount to face in the morning after cleansing and before moisturizing.",
    tags: ["Anti-aging", "Brightening", "Antioxidant"],
    compatibleSkinTypes: ["Normal", "Combination", "Oily"],
    buyLink: "https://www.amazon.com/",
    reviews: [
      {
        id: "r3",
        userId: "u3",
        userName: "Jessica L.",
        rating: 5,
        comment: "My skin looks so much brighter after using this for a month!",
        date: "2023-06-10"
      }
    ]
  },
  {
    id: "3",
    name: "Niacinamide 10% + Zinc 1%",
    brand: "The Ordinary",
    description: "A high-strength vitamin and mineral formula to reduce the appearance of blemishes and congestion. Niacinamide (Vitamin B3) reduces sebum production while zinc salt helps with inflammation.",
    price: "$5.90",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1576426863848-c21f53c60b19?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    ingredients: ["Aqua", "Niacinamide", "Zinc PCA", "Glycerin", "Tamarindus Indica Seed Gum", "Xanthan Gum"],
    keyIngredients: ["10% Niacinamide", "1% Zinc PCA"],
    usage: "Apply a few drops to face morning and evening before heavier creams.",
    tags: ["Oil-control", "Pore-reducing", "Blemish-reducing"],
    compatibleSkinTypes: ["Oily", "Combination", "Normal"],
    buyLink: "https://www.amazon.com/",
    reviews: [
      {
        id: "r4",
        userId: "u4",
        userName: "David K.",
        rating: 4,
        comment: "Really helped with my oily T-zone and reduced breakouts.",
        date: "2023-05-28"
      }
    ]
  },
  {
    id: "4",
    name: "Moisturizing Cream",
    brand: "CeraVe",
    description: "A rich, hydrating moisturizer that provides 24-hour hydration and helps restore the protective skin barrier with three essential ceramides and hyaluronic acid.",
    price: "$18.99",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1556228841-a3d3b069c2c8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    ingredients: ["Aqua", "Glycerin", "Cetearyl Alcohol", "Caprylic/Capric Triglyceride", "Cetyl Alcohol", "Ceramide Np", "Ceramide Ap", "Ceramide Eop"],
    keyIngredients: ["Ceramides", "Hyaluronic Acid", "MVE Technology"],
    usage: "Apply liberally as often as needed, or as directed by a physician.",
    tags: ["Fragrance-free", "Non-comedogenic", "24-hour hydration"],
    compatibleSkinTypes: ["Dry", "Sensitive", "Normal"],
    buyLink: "https://www.amazon.com/",
    reviews: [
      {
        id: "r5",
        userId: "u5",
        userName: "Emily R.",
        rating: 5,
        comment: "Best moisturizer I've ever used for my extremely dry skin.",
        date: "2023-06-15"
      }
    ]
  },
  {
    id: "5",
    name: "Salicylic Acid 2% Solution",
    brand: "The Ordinary",
    description: "A direct acid that exfoliates the skin and inside the walls of pores to fight acne and reduce sebum production.",
    price: "$5.30",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    ingredients: ["Aqua", "Hamamelis Virginiana Leaf Water", "Cocamidopropyl Dimethylamine", "Salicylic Acid", "Lactic Acid", "Triethanolamine"],
    keyIngredients: ["2% Salicylic Acid"],
    usage: "Apply once daily to face after cleansing and before moisturizing.",
    tags: ["Exfoliating", "Anti-acne", "Oil-control"],
    compatibleSkinTypes: ["Oily", "Combination"],
    buyLink: "https://www.amazon.com/",
    reviews: [
      {
        id: "r6",
        userId: "u6",
        userName: "Alex P.",
        rating: 4,
        comment: "Cleared my acne in just a few weeks. A bit drying but worth it.",
        date: "2023-04-30"
      }
    ]
  },
  {
    id: "6",
    name: "Ultra Facial Cream",
    brand: "Kiehl's",
    description: "A 24-hour daily facial cream that leaves skin softer, smoother, and visibly healthier. Formulated with Glacial Glycoprotein and olive-derived Squalane.",
    price: "$32.00",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    ingredients: ["Aqua", "Glycerin", "Squalane", "Glyceryl Stearate", "PEG-100 Stearate", "Glacial Glycoprotein Extract"],
    keyIngredients: ["Squalane", "Glacial Glycoprotein", "Pseudoalteromonas Ferment Extract"],
    usage: "Apply to clean facial skin day and night as a daily moisturizer.",
    tags: ["Lightweight", "24-hour hydration", "Non-greasy"],
    compatibleSkinTypes: ["Normal", "Dry", "Combination"],
    buyLink: "https://www.amazon.com/",
    reviews: [
      {
        id: "r7",
        userId: "u7",
        userName: "Sophia L.",
        rating: 5,
        comment: "Perfect everyday moisturizer that works well under makeup.",
        date: "2023-06-05"
      }
    ]
  }
];