export type ShopCategory = {
  name: string;
  detail?: string;
  children?: ShopCategory[];
};

export const shopCategoryTree: ShopCategory[] = [
  {
    name: "Food",
    detail: "Edible oil and natural food products",
    children: [
      {
        name: "Edible Oil",
        children: [
          { name: "Amacotech Akwa Palm Oil", detail: "750ml, 1L, 2L, 3.5L and 5L" },
        ],
      },
      {
        name: "Natural Honey",
        detail: "1L, 750ml, 500ml, 450ml, 380ml, 300ml and 250ml",
      },
    ],
  },
  {
    name: "Electronics",
    detail: "Stage lighting fixtures and accessories",
    children: [
      {
        name: "Stage Lighting Fixtures",
        children: [
          {
            name: "Moving Heads",
            detail: "280W Beam & Spot Gobo, 17R Beam Spot Wash 3in1, Beam 230",
          },
          {
            name: "Non-Moving Heads",
            detail: "VP L200 Outdoor LED Wall Washer, LED Wash 36 Eyes Zoom, Smoke Machine",
          },
        ],
      },
      {
        name: "Stage Lighting Spares",
        detail: "SMPS, lamp drivers, PCBs, stepper motors, encoders, lamps and sensors",
      },
    ],
  },
  {
    name: "Books",
    detail: "Career education and leadership books",
    children: [
      { name: "Choosing a Career Series", detail: "Sciences, Arts and Social Sciences" },
      { name: "The Trinity of Love", detail: "Motivational and leadership" },
    ],
  },
];
