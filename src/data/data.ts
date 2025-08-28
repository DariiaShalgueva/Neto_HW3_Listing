interface MainImage {
  url_570xN: string;
}

interface ListingItem {
  listing_id: number;
  url: string;
  MainImage: MainImage;
  title: string;
  currency_code: string;
  price: string;
  quantity: number;
}

const rawListings = `
[
  {
    "listing_id": 1,
    "url": "https://www.etsy.com/listing/1/blue-white-large-acrylic-painting",
    "MainImage": {
      "url_570xN": "https://img1.etsystatic.com/156/0/12814579/il_570xN.1173240751_50hv.jpg"
    },
    "title": "Blue White Large Acrylic Painting in Gerhard Richter Style",
    "currency_code": "USD",
    "price": "259.00",
    "quantity": 5
  },
  {
    "listing_id": 2,
    "url": "https://www.etsy.com/listing/2/multi-colour-birds-scarf",
    "MainImage": {
      "url_570xN": "https://img0.etsystatic.com/138/0/12814579/il_570xN.1078974271_692k.jpg"
    },
    "title": "Multi Colour Birds Teal Green Summer Scarf / Spring Accessory",
    "currency_code": "GBP",
    "price": "8.00",
    "quantity": 15
  },
  {
    "listing_id": 3,
    "url": "https://www.etsy.com/listing/3/dickasaurus-magnet",
    "MainImage": {
      "url_570xN": "https://img1.etsystatic.com/156/0/12814579/il_570xN.1173240751_50hv.jpg"
    },
    "title": "Dorce A DICASARINS Dickasaurus magnet 2pk",
    "currency_code": "USD",
    "price": "3.50",
    "quantity": 25
  }
]
`;

const listingsData: ListingItem[] = JSON.parse(rawListings);

export { listingsData, ListingItem };