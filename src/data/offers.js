export const COUPONS = [
  {
    code: 'NOVAIRE10',
    title: '10% Boutique Welcome',
    description: '10% instant privilege on orders above ₹40,000 (up to ₹8,000).',
    type: 'percent',
    value: 10,
    maxDiscount: 8000,
    minOrder: 40000,
  },
  {
    code: 'FIRST5000',
    title: 'First Flagship Privilege',
    description: 'Flat ₹5,000 off on your first smartphone purchase.',
    type: 'flat',
    value: 5000,
    maxDiscount: 5000,
    minOrder: 50000,
  },
  {
    code: 'FLAGSHIP3K',
    title: 'Accessory Bundle Credit',
    description: 'Flat ₹3,000 off when pairing any phone with an accessory.',
    type: 'flat',
    value: 3000,
    maxDiscount: 3000,
    minOrder: 25000,
  },
];

export const EXCHANGE_CATALOG = {
  Apple: [
    { model: 'iPhone 15 Pro Max', baseValue: 64000, storages: ['256GB', '512GB', '1TB'] },
    { model: 'iPhone 15 Pro', baseValue: 56000, storages: ['128GB', '256GB', '512GB'] },
    { model: 'iPhone 15', baseValue: 42000, storages: ['128GB', '256GB', '512GB'] },
    { model: 'iPhone 14 Pro', baseValue: 45000, storages: ['128GB', '256GB', '512GB'] },
    { model: 'iPhone 13', baseValue: 28000, storages: ['128GB', '256GB'] },
  ],
  Samsung: [
    { model: 'Galaxy S24 Ultra', baseValue: 58000, storages: ['256GB', '512GB', '1TB'] },
    { model: 'Galaxy S24+', baseValue: 44000, storages: ['256GB', '512GB'] },
    { model: 'Galaxy Z Fold5', baseValue: 54000, storages: ['256GB', '512GB'] },
    { model: 'Galaxy S23 Ultra', baseValue: 46000, storages: ['256GB', '512GB'] },
  ],
  OnePlus: [
    { model: 'OnePlus 12', baseValue: 34000, storages: ['256GB', '512GB'] },
    { model: 'OnePlus Open', baseValue: 52000, storages: ['512GB'] },
    { model: 'OnePlus 11 5G', baseValue: 25000, storages: ['128GB', '256GB'] },
  ],
  Google: [
    { model: 'Pixel 9 Pro XL', baseValue: 52000, storages: ['256GB', '512GB'] },
    { model: 'Pixel 8 Pro', baseValue: 38000, storages: ['128GB', '256GB'] },
    { model: 'Pixel 8', baseValue: 28000, storages: ['128GB', '256GB'] },
  ],
  Xiaomi: [
    { model: 'Xiaomi 14 Ultra', baseValue: 42000, storages: ['512GB'] },
    { model: 'Xiaomi 14', baseValue: 31000, storages: ['256GB', '512GB'] },
  ],
  Nothing: [
    { model: 'Nothing Phone (2)', baseValue: 21000, storages: ['128GB', '256GB', '512GB'] },
    { model: 'Nothing Phone (2a)', baseValue: 13500, storages: ['128GB', '256GB'] },
  ],
};
