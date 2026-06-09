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
  { id: "cement", name: "Cement & Concrete", description: "Cement, concrete materials, repair mortars, and admixtures.", image: "/store/categories/cement-category.png", productCount: 4 },
  { id: "steel", name: "Steel & Reinforcement", description: "Rebar, steel mesh, binding wire, channels, and angles.", image: "/store/categories/steel-category.png", productCount: 4 },
  { id: "blocks", name: "Blocks & Bricks", description: "Concrete blocks, hollow blocks, solid blocks, and AAC blocks.", image: "/store/categories/blocks-category.png", productCount: 4 },
  { id: "sand", name: "Aggregates & Sand", description: "Washed sand, dune sand, crusher sand, aggregates, and road base.", image: "/store/categories/sand-category.png", productCount: 4 },
  { id: "tiles", name: "Tiles & Flooring", description: "Porcelain tiles, ceramic tiles, marble, granite, and pavers.", image: "/store/categories/tiles-category.png", productCount: 4 },
  { id: "waterproofing", name: "Waterproofing", description: "Bitumen membrane, liquid waterproofing, sealants, and coatings.", image: "/store/categories/waterproofing-category.png", productCount: 4 },
  { id: "paint", name: "Paint & Finishing", description: "Interior paint, exterior paint, primer, texture paint, and coatings.", image: "/store/categories/paint-category.png", productCount: 4 },
  { id: "gypsum", name: "Drywall & Ceiling", description: "Gypsum boards, metal studs, tracks, ceiling tiles, and access panels.", image: "/store/categories/gypsum-category.png", productCount: 4 },
  { id: "electrical", name: "Electrical", description: "Cables, conduits, switches, sockets, distribution boards, and lighting.", image: "/store/categories/electrical-category.png", productCount: 4 },
  { id: "plumbing", name: "Plumbing", description: "Pipes, fittings, valves, tanks, and plumbing accessories.", image: "/store/categories/plumbing-category.png", productCount: 4 },
  { id: "safety", name: "Safety Equipment", description: "Helmets, vests, shoes, gloves, goggles, and traffic safety items.", image: "/store/categories/safety-category.png", productCount: 4 },
  { id: "tools", name: "Tools & Equipment", description: "Power tools, site tools, ladders, cutters, wheelbarrows, and scaffolding.", image: "/store/categories/tools-category.png", productCount: 4 },
];

export const storeProducts: StoreProduct[] = [
  { id: "opc-cement-50kg", name: "Ordinary Portland Cement 50KG", categoryId: "cement", unit: "Bag", priceLabel: "AED 14.50 / Bag", image: "/store/categories/cement-category.png", tags: ["Cement", "Bulk Supply"] },
  { id: "src-cement-50kg", name: "Sulphate Resistant Cement 50KG", categoryId: "cement", unit: "Bag", priceLabel: "AED 16.50 / Bag", image: "/store/categories/cement-category.png", tags: ["Cement", "SRC"] },
  { id: "white-cement-50kg", name: "White Cement 50KG", categoryId: "cement", unit: "Bag", priceLabel: "AED 28.00 / Bag", image: "/store/categories/cement-category.png", tags: ["Cement", "Finishing"] },
  { id: "ready-mix-concrete", name: "Ready Mix Concrete", categoryId: "cement", unit: "CBM", priceLabel: "From AED 260 / CBM", image: "/store/categories/cement-category.png", tags: ["Concrete", "Project Supply"] },

  { id: "steel-rebar-10mm", name: "Steel Rebar 10MM", categoryId: "steel", unit: "Ton", priceLabel: "From AED 2,350 / Ton", image: "/store/categories/steel-category.png", tags: ["Steel", "Rebar"] },
  { id: "steel-rebar-12mm", name: "Steel Rebar 12MM", categoryId: "steel", unit: "Ton", priceLabel: "From AED 2,350 / Ton", image: "/store/categories/steel-category.png", tags: ["Steel", "Reinforcement"] },
  { id: "steel-rebar-16mm", name: "Steel Rebar 16MM", categoryId: "steel", unit: "Ton", priceLabel: "From AED 2,350 / Ton", image: "/store/categories/steel-category.png", tags: ["Steel", "Structural"] },
  { id: "binding-wire", name: "Binding Wire", categoryId: "steel", unit: "Roll", priceLabel: "AED 42 / Roll", image: "/store/categories/steel-category.png", tags: ["Steel", "Wire"] },

  { id: "hollow-block-8inch", name: "Hollow Concrete Block 8 Inch", categoryId: "blocks", unit: "Piece", priceLabel: "AED 2.25 / Piece", image: "/store/categories/blocks-category.png", tags: ["Blocks", "Masonry"] },
  { id: "solid-block", name: "Solid Concrete Block", categoryId: "blocks", unit: "Piece", priceLabel: "AED 2.75 / Piece", image: "/store/categories/blocks-category.png", tags: ["Blocks", "Solid"] },
  { id: "aac-block", name: "AAC Block", categoryId: "blocks", unit: "Piece", priceLabel: "AED 6.50 / Piece", image: "/store/categories/blocks-category.png", tags: ["Blocks", "AAC"] },
  { id: "interlock-block", name: "Interlock Paver Block", categoryId: "blocks", unit: "SQM", priceLabel: "AED 38 / SQM", image: "/store/categories/blocks-category.png", tags: ["Pavers", "Outdoor"] },

  { id: "washed-sand", name: "Washed Sand", categoryId: "sand", unit: "Ton", priceLabel: "AED 55 / Ton", image: "/store/categories/sand-category.png", tags: ["Sand", "Aggregate"] },
  { id: "dune-sand", name: "Dune Sand", categoryId: "sand", unit: "Ton", priceLabel: "AED 38 / Ton", image: "/store/categories/sand-category.png", tags: ["Sand", "Backfill"] },
  { id: "aggregate-10mm", name: "Aggregate 10MM", categoryId: "sand", unit: "Ton", priceLabel: "AED 62 / Ton", image: "/store/categories/sand-category.png", tags: ["Aggregate", "10MM"] },
  { id: "road-base", name: "Road Base Material", categoryId: "sand", unit: "Ton", priceLabel: "AED 48 / Ton", image: "/store/categories/sand-category.png", tags: ["Road Base", "Infrastructure"] },

  { id: "porcelain-tiles", name: "Porcelain Tiles", categoryId: "tiles", unit: "SQM", priceLabel: "From AED 32 / SQM", image: "/store/categories/tiles-category.png", tags: ["Tiles", "Flooring"] },
  { id: "ceramic-tiles", name: "Ceramic Tiles", categoryId: "tiles", unit: "SQM", priceLabel: "From AED 24 / SQM", image: "/store/categories/tiles-category.png", tags: ["Tiles", "Ceramic"] },
  { id: "tile-adhesive", name: "Tile Adhesive", categoryId: "tiles", unit: "Bag", priceLabel: "AED 18 / Bag", image: "/store/categories/tiles-category.png", tags: ["Adhesive", "Finishing"] },
  { id: "tile-grout", name: "Tile Grout", categoryId: "tiles", unit: "Bag", priceLabel: "AED 12 / Bag", image: "/store/categories/tiles-category.png", tags: ["Grout", "Finishing"] },

  { id: "bitumen-membrane", name: "Bitumen Waterproofing Membrane", categoryId: "waterproofing", unit: "Roll", priceLabel: "AED 145 / Roll", image: "/store/categories/waterproofing-category.png", tags: ["Waterproofing", "Roofing"] },
  { id: "liquid-waterproofing", name: "Liquid Waterproofing Coating", categoryId: "waterproofing", unit: "Bucket", priceLabel: "AED 165 / Bucket", image: "/store/categories/waterproofing-category.png", tags: ["Waterproofing", "Coating"] },
  { id: "cementitious-waterproofing", name: "Cementitious Waterproofing", categoryId: "waterproofing", unit: "Bag", priceLabel: "AED 75 / Bag", image: "/store/categories/waterproofing-category.png", tags: ["Waterproofing", "Cementitious"] },
  { id: "joint-sealant", name: "Joint Sealant", categoryId: "waterproofing", unit: "Tube", priceLabel: "AED 18 / Tube", image: "/store/categories/waterproofing-category.png", tags: ["Sealant", "Joints"] },

  { id: "interior-paint", name: "Interior Paint", categoryId: "paint", unit: "Bucket", priceLabel: "AED 85 / Bucket", image: "/store/categories/paint-category.png", tags: ["Paint", "Interior"] },
  { id: "exterior-paint", name: "Exterior Paint", categoryId: "paint", unit: "Bucket", priceLabel: "AED 110 / Bucket", image: "/store/categories/paint-category.png", tags: ["Paint", "Exterior"] },
  { id: "primer-paint", name: "Wall Primer", categoryId: "paint", unit: "Bucket", priceLabel: "AED 65 / Bucket", image: "/store/categories/paint-category.png", tags: ["Primer", "Finishing"] },
  { id: "texture-paint", name: "Texture Paint", categoryId: "paint", unit: "Bucket", priceLabel: "AED 135 / Bucket", image: "/store/categories/paint-category.png", tags: ["Texture", "Decorative"] },

  { id: "gypsum-board", name: "Gypsum Board", categoryId: "gypsum", unit: "Sheet", priceLabel: "AED 18 / Sheet", image: "/store/categories/gypsum-category.png", tags: ["Gypsum", "Ceiling"] },
  { id: "moisture-gypsum-board", name: "Moisture Resistant Gypsum Board", categoryId: "gypsum", unit: "Sheet", priceLabel: "AED 28 / Sheet", image: "/store/categories/gypsum-category.png", tags: ["Gypsum", "Moisture Resistant"] },
  { id: "metal-stud", name: "Metal Stud", categoryId: "gypsum", unit: "Piece", priceLabel: "AED 8 / Piece", image: "/store/categories/gypsum-category.png", tags: ["Drywall", "Stud"] },
  { id: "metal-track", name: "Metal Track", categoryId: "gypsum", unit: "Piece", priceLabel: "AED 7 / Piece", image: "/store/categories/gypsum-category.png", tags: ["Drywall", "Track"] },

  { id: "electrical-cable", name: "Electrical Cable", categoryId: "electrical", unit: "Roll", priceLabel: "From AED 125 / Roll", image: "/store/categories/electrical-category.png", tags: ["Electrical", "Cable"] },
  { id: "pvc-conduit", name: "PVC Electrical Conduit", categoryId: "electrical", unit: "Piece", priceLabel: "AED 6 / Piece", image: "/store/categories/electrical-category.png", tags: ["Electrical", "Conduit"] },
  { id: "switches-sockets", name: "Switches & Sockets", categoryId: "electrical", unit: "Piece", priceLabel: "From AED 14 / Piece", image: "/store/categories/electrical-category.png", tags: ["Electrical", "Accessories"] },
  { id: "led-lighting", name: "LED Lighting Fixtures", categoryId: "electrical", unit: "Piece", priceLabel: "From AED 45 / Piece", image: "/store/categories/electrical-category.png", tags: ["Lighting", "LED"] },

  { id: "ppr-pipe", name: "PPR Pipe", categoryId: "plumbing", unit: "Piece", priceLabel: "AED 12 / Piece", image: "/store/categories/plumbing-category.png", tags: ["Plumbing", "Pipe"] },
  { id: "upvc-pipe", name: "UPVC Pipe", categoryId: "plumbing", unit: "Piece", priceLabel: "AED 18 / Piece", image: "/store/categories/plumbing-category.png", tags: ["Plumbing", "UPVC"] },
  { id: "gate-valve", name: "Gate Valve", categoryId: "plumbing", unit: "Piece", priceLabel: "From AED 35 / Piece", image: "/store/categories/plumbing-category.png", tags: ["Valve", "Plumbing"] },
  { id: "pipe-fittings", name: "Pipe Fittings", categoryId: "plumbing", unit: "Set", priceLabel: "From AED 25 / Set", image: "/store/categories/plumbing-category.png", tags: ["Fittings", "Accessories"] },

  { id: "safety-helmet", name: "Safety Helmet", categoryId: "safety", unit: "Piece", priceLabel: "AED 18 / Piece", image: "/store/categories/safety-category.png", tags: ["Safety", "PPE"] },
  { id: "reflective-vest", name: "Reflective Safety Vest", categoryId: "safety", unit: "Piece", priceLabel: "AED 12 / Piece", image: "/store/categories/safety-category.png", tags: ["Safety", "Vest"] },
  { id: "safety-shoes", name: "Safety Shoes", categoryId: "safety", unit: "Pair", priceLabel: "From AED 95 / Pair", image: "/store/categories/safety-category.png", tags: ["Safety", "Shoes"] },
  { id: "safety-gloves", name: "Safety Gloves", categoryId: "safety", unit: "Pair", priceLabel: "AED 8 / Pair", image: "/store/categories/safety-category.png", tags: ["Safety", "Gloves"] },

  { id: "power-drill", name: "Power Drill", categoryId: "tools", unit: "Piece", priceLabel: "AED 240 / Piece", image: "/store/categories/tools-category.png", tags: ["Tools", "Equipment"] },
  { id: "angle-grinder", name: "Angle Grinder", categoryId: "tools", unit: "Piece", priceLabel: "AED 180 / Piece", image: "/store/categories/tools-category.png", tags: ["Tools", "Cutting"] },
  { id: "wheelbarrow", name: "Wheelbarrow", categoryId: "tools", unit: "Piece", priceLabel: "AED 160 / Piece", image: "/store/categories/tools-category.png", tags: ["Site Tools", "Handling"] },
  { id: "ladder", name: "Aluminium Ladder", categoryId: "tools", unit: "Piece", priceLabel: "From AED 220 / Piece", image: "/store/categories/tools-category.png", tags: ["Tools", "Access"] },
];