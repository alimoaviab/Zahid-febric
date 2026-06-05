export interface Product {
  id: string;
  name: string;
  category: string;
  originalPrice: number;
  discountPrice: number;
  description: string;
  details: string[];
  sizes: string[];
  image: string;
  gallery: string[];
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  isNew?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "premium-lawn-suit",
    name: "Premium Lawn Suit",
    category: "Lawn Collection",
    originalPrice: 4500,
    discountPrice: 3500,
    description: "Premium quality unstitched lawn suit featuring intricate floral embroidery on the neckline, printed chiffon dupatta, and dyed cotton trousers. Perfect for summer gatherings.",
    details: [
      "Fabric: Premium Lawn (100% Cotton)",
      "Dupatta: Digital Printed Chiffon (2.5 meters)",
      "Shirt: Embroidered Lawn Front & Back (3 meters)",
      "Trouser: Plain Dyed Cotton (2.5 meters)",
      "Care Instructions: Dry clean or hand wash in cold water"
    ],
    sizes: ["Unstitched", "Small", "Medium", "Large"],
    image: "/images/lawn_suit.png",
    gallery: ["/images/lawn_suit.png", "/images/cotton_suit.png", "/images/linen_suit.png"],
    stockStatus: "In Stock",
    isNew: true
  },
  {
    id: "cotton-embroidered-suit",
    name: "Cotton Embroidered Suit",
    category: "Cotton Collection",
    originalPrice: 5000,
    discountPrice: 4200,
    description: "Soft breathable premium cotton suit with delicate hand-thread embroidery on the front panels and borders. Includes a matching block-printed cotton dupatta.",
    details: [
      "Fabric: Breathable Premium Cotton",
      "Dupatta: Block Printed Soft Cotton (2.5 meters)",
      "Shirt: Neckline Embroidered Cotton Shirt (3 meters)",
      "Trouser: Dyed Cotton Pants (2.5 meters)",
      "Care Instructions: Wash with like colors, iron at medium heat"
    ],
    sizes: ["Unstitched", "Small", "Medium", "Large", "X-Large"],
    image: "/images/cotton_suit.png",
    gallery: ["/images/cotton_suit.png", "/images/lawn_suit.png", "/images/linen_suit.png"],
    stockStatus: "In Stock"
  },
  {
    id: "linen-winter-collection",
    name: "Linen Winter Collection",
    category: "Winter Collection",
    originalPrice: 7000,
    discountPrice: 5800,
    description: "Cozy and rich unstitched linen suit paired with a heavy digitally printed wool blend shawl. Ideal for keeping warm during chilly winter days with unmatched grace.",
    details: [
      "Fabric: Heavy Linen & Wool Blend",
      "Shawl: Digital Printed Warm Woolen Shawl (2.5 meters)",
      "Shirt: Printed Linen Shirt (3 meters)",
      "Trouser: Plain Linen Trousser (2.5 meters)",
      "Care Instructions: Dry clean recommended, do not bleach"
    ],
    sizes: ["Unstitched", "Medium", "Large"],
    image: "/images/linen_suit.png",
    gallery: ["/images/linen_suit.png", "/images/lawn_suit.png", "/images/cotton_suit.png"],
    stockStatus: "In Stock",
    isNew: true
  },
  {
    id: "boutique-fancy-dress",
    name: "Boutique Fancy Dress",
    category: "Boutique Dresses",
    originalPrice: 9500,
    discountPrice: 7500,
    description: "A gorgeous ready-to-wear luxury boutique dress featuring intricate sequence work, zari embroidery, and hand-embellished pearl details. Designed for festive occasions.",
    details: [
      "Fabric: Pure Organza Outer with Silk Lining",
      "Work: Gold Zari, Sequence, and Pearl Hand Embellishment",
      "Style: Stitched 3-Piece Suit (Kameez, Dupatta, and Trousers)",
      "Dupatta: Embroidered Net Dupatta with Kiran Lace borders",
      "Care Instructions: Dry clean only"
    ],
    sizes: ["Small", "Medium", "Large"],
    image: "/images/fancy_dress.png",
    gallery: ["/images/fancy_dress.png", "/images/linen_suit.png", "/images/lawn_suit.png"],
    stockStatus: "In Stock"
  },
  {
    id: "luxury-unstitched-suit",
    name: "Luxury Unstitched Suit",
    category: "Unstitched Suits",
    originalPrice: 8000,
    discountPrice: 6000,
    description: "High-end pure silk lawn unstitched suit with heavy sequence embroidery panels, digital silk dupatta, and raw silk trousers. A statement of pure luxury.",
    details: [
      "Fabric: Pure Silk Lawn",
      "Dupatta: Pure Digital Silk Dupatta (2.5 meters)",
      "Shirt: Heavy Embroidered Silk Front & Sleeves (3 meters)",
      "Trouser: Raw Silk Dyed Trouser (2.5 meters)",
      "Care Instructions: Dry clean only, store in a cool dry place"
    ],
    sizes: ["Unstitched"],
    image: "/images/lawn_suit.png",
    gallery: ["/images/lawn_suit.png", "/images/fancy_dress.png", "/images/cotton_suit.png"],
    stockStatus: "Low Stock"
  },
  {
    id: "designer-stitched-dress",
    name: "Designer Stitched Dress",
    category: "Stitched Suits",
    originalPrice: 10500,
    discountPrice: 8500,
    description: "Elegant ready-to-wear designer wear featuring custom block print patterns and premium lace detailing on sleeves and hemline. Comfort meets style.",
    details: [
      "Fabric: Premium Cotton Satin",
      "Style: Stitched A-line Shirt and Trouser Set",
      "Dupatta: Cotton Net Dupatta with Lace Trim",
      "Care Instructions: Gentle hand wash, iron inside out"
    ],
    sizes: ["Small", "Medium", "Large"],
    image: "/images/fancy_dress.png",
    gallery: ["/images/fancy_dress.png", "/images/cotton_suit.png", "/images/linen_suit.png"],
    stockStatus: "In Stock"
  },
  {
    id: "casual-cotton-collection",
    name: "Casual Cotton Collection",
    category: "Cotton Collection",
    originalPrice: 3800,
    discountPrice: 2900,
    description: "Simple, elegant, and highly durable unstitched cotton printed suit for everyday wear. Highly breathable fabric that stands multiple washes without fading.",
    details: [
      "Fabric: 100% Pure Soft Cotton",
      "Dupatta: Printed Voile Dupatta (2.5 meters)",
      "Shirt: Floral Printed Cotton Shirt (3 meters)",
      "Trouser: Plain Cotton Pants (2.5 meters)",
      "Care Instructions: Machine washable, wash dark colors separately"
    ],
    sizes: ["Unstitched", "Small", "Medium", "Large"],
    image: "/images/cotton_suit.png",
    gallery: ["/images/cotton_suit.png", "/images/lawn_suit.png", "/images/linen_suit.png"],
    stockStatus: "In Stock"
  },
  {
    id: "premium-wedding-collection",
    name: "Premium Wedding Collection",
    category: "Boutique Dresses",
    originalPrice: 15000,
    discountPrice: 12000,
    description: "Exquisite heavy-wedding wear chiffon front-open maxi dress. Handcrafted zardozi, kora, and tilla embroidery with raw silk inner lining. Perfect choice for brides and family weddings.",
    details: [
      "Fabric: Premium Chiffon Outer with Raw Silk Lining",
      "Work: Handcrafted Zardozi, Kora, Dabka, Tilla, and Beadwork",
      "Set: Stitched 3-Piece Bridal/Wedding Wear (Maxi, Dupatta, Pajama)",
      "Dupatta: Heavily Bordered Chiffon Dupatta",
      "Care Instructions: Dry clean only, handle with care"
    ],
    sizes: ["Small", "Medium", "Large", "Custom Size"],
    image: "/images/fancy_dress.png",
    gallery: ["/images/fancy_dress.png", "/images/lawn_suit.png", "/images/linen_suit.png"],
    stockStatus: "Low Stock",
    isNew: true
  }
];

export const CATEGORIES = [
  "All",
  "Lawn Collection",
  "Cotton Collection",
  "Linen Collection",
  "Winter Collection",
  "Boutique Dresses",
  "Unstitched Suits",
  "Stitched Suits"
];
