export type Product = {
  id: string;
  title: string;
  image: string;
  price: string;             // e.g., "29.00 USD"
  handle?: string;           // for PDP routes
  tag?: string;              // e.g., "Sale"
  compareAtPrice?: string;   // optional strikethrough price
};
