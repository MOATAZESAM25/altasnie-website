export type StoreCategory = {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
};

export type StoreProduct = {
  id: string;
  name: string;
  categoryId: string;
  unit: string;
  priceLabel: string;
  image: string;
  tags: string[];
};

export const storeCategories: StoreCategory[] = [
  {
    id: "cement",
    name: "Cement & Concrete",
    description: "Cement, concrete materials, repair mortars, and admixtures.",
    image: "/store/categories/cement-category.png",
    productCount: 6,
  },
  {
    id: "steel",
    name: "Steel & Reinforcement",
    description: "Rebar, steel mesh, binding wire, channels, and angles.",
    image: "/store/categories/steel-category.png",
    productCount: 6,
  },
  {
    id: "blocks",
    name: "Blocks & Bricks",
    description: "Concrete blocks, hollow blocks, solid blocks, and AAC blocks.",
    image: "/store/categories/blocks-category.png",
    productCount: 6,
  },
  {
    id: "sand",
    name: "Aggregates & Sand",
    description: "Washed sand, dune sand, crusher sand, aggregates, and road base.",
    image: "/store/categories/sand-category.png",
    productCount: 6,
  },
  {
    id: "tiles",
    name: "Tiles & Flooring",
    description: "Porcelain tiles, ceramic tiles, marble, granite, and pavers.",
    image: "/store/categories/tiles-category.png",
    productCount: 6,
  },
  {
    id: "waterproofing",
    name: "Waterproofing",
    description: "Bitumen membrane, liquid waterproofing, sealants, and coatings.",
    image: "/store/categories/waterproofing-category.png",
    productCount: 6,
  },
  {
    id: "paint",
    name: "Paint & Finishing",
    description: "Interior paint, exterior paint, primer, texture paint, and coatings.",
    image: "/store/categories/paint-category.png",
    productCount: 6,
  },
  {
    id: "gypsum",
    name: "Drywall & Ceiling",
    description: "Gypsum boards, metal studs, tracks, ceiling tiles, and access panels.",
    image: "/store/categories/gypsum-category.png",
    productCount: 6,
  },
  {
    id: "electrical",
    name: "Electrical",
    description: "Cables, conduits, switches, sockets, distribution boards, and lighting.",
    image: "/store/categories/electrical-category.png",
    productCount: 6,
  },
  {
    id: "plumbing",
    name: "Plumbing",
    description: "Pipes, fittings, valves, tanks, and plumbing accessories.",
    image: "/store/categories/plumbing-category.png",
    productCount: 6,
  },
  {
    id: "safety",
    name: "Safety Equipment",
    description: "Helmets, vests, shoes, gloves, goggles, and traffic safety items.",
    image: "/store/categories/safety-category.png",
    productCount: 6,
  },
  {
    id: "tools",
    name: "Tools & Equipment",
    description: "Power tools, site tools, ladders, cutters, wheelbarrows, and scaffolding.",
    image: "/store/categories/tools-category.png",
    productCount: 6,
  },
];

export const storeProducts: StoreProduct[] = [
  {
    id: "opc-cement-50kg",
    name: "Ordinary Portland Cement 50KG",
    categoryId: "cement",
    unit: "Bag",
    priceLabel: "Price on Request",
    image: "/store/categories/cement-category.png",
    tags: ["Cement", "Bulk Supply"],
  },
  {
    id: "steel-rebar-12mm",
    name: "Steel Rebar 12MM",
    categoryId: "steel",
    unit: "Ton",
    priceLabel: "Market Price",
    image: "/store/categories/steel-category.png",
    tags: ["Steel", "Reinforcement"],
  },
  {
    id: "hollow-block",
    name: "Hollow Concrete Blocks",
    categoryId: "blocks",
    unit: "Piece",
    priceLabel: "Price on Request",
    image: "/store/categories/blocks-category.png",
    tags: ["Blocks", "Masonry"],
  },
  {
    id: "washed-sand",
    name: "Washed Sand",
    categoryId: "sand",
    unit: "Ton",
    priceLabel: "Price on Request",
    image: "/store/categories/sand-category.png",
    tags: ["Sand", "Aggregate"],
  },
  {
    id: "porcelain-tiles",
    name: "Porcelain Tiles",
    categoryId: "tiles",
    unit: "SQM",
    priceLabel: "Price on Request",
    image: "/store/categories/tiles-category.png",
    tags: ["Tiles", "Flooring"],
  },
  {
    id: "bitumen-membrane",
    name: "Bitumen Waterproofing Membrane",
    categoryId: "waterproofing",
    unit: "Roll",
    priceLabel: "Price on Request",
    image: "/store/categories/waterproofing-category.png",
    tags: ["Waterproofing", "Roofing"],
  },
  {
    id: "interior-paint",
    name: "Interior Paint",
    categoryId: "paint",
    unit: "Bucket",
    priceLabel: "Price on Request",
    image: "/store/categories/paint-category.png",
    tags: ["Paint", "Finishing"],
  },
  {
    id: "gypsum-board",
    name: "Gypsum Board",
    categoryId: "gypsum",
    unit: "Sheet",
    priceLabel: "Price on Request",
    image: "/store/categories/gypsum-category.png",
    tags: ["Gypsum", "Ceiling"],
  },
  {
    id: "electrical-cable",
    name: "Electrical Cable",
    categoryId: "electrical",
    unit: "Roll",
    priceLabel: "Price on Request",
    image: "/store/categories/electrical-category.png",
    tags: ["Electrical", "Cable"],
  },
  {
    id: "ppr-pipe",
    name: "PPR Pipe",
    categoryId: "plumbing",
    unit: "Piece",
    priceLabel: "Price on Request",
    image: "/store/categories/plumbing-category.png",
    tags: ["Plumbing", "Pipe"],
  },
  {
    id: "safety-helmet",
    name: "Safety Helmet",
    categoryId: "safety",
    unit: "Piece",
    priceLabel: "Price on Request",
    image: "/store/categories/safety-category.png",
    tags: ["Safety", "PPE"],
  },
  {
    id: "power-drill",
    name: "Power Drill",
    categoryId: "tools",
    unit: "Piece",
    priceLabel: "Price on Request",
    image: "/store/categories/tools-category.png",
    tags: ["Tools", "Equipment"],
  },
];