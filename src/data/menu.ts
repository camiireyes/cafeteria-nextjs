export const categories = ["Coffee", "Cold drinks", "Bakery"] as const;

export type Category = (typeof categories)[number];

export type MenuItem = {
  name: string;
  description: string;
  price: number;
  category: Category;
};

export const menuItems: MenuItem[] = [
  { name: "Espresso", description: "Double shot, dark chocolate finish", price: 2.5, category: "Coffee" },
  { name: "Cappuccino", description: "Espresso, steamed milk, thick foam", price: 3.75, category: "Coffee" },
  { name: "Café de olla", description: "Brewed with cinnamon and raw cane sugar", price: 3.5, category: "Coffee" },
  { name: "Cold brew", description: "Steeped for 18 hours, served over ice", price: 4.25, category: "Cold drinks" },
  { name: "Iced horchata latte", description: "Rice, cinnamon and a double shot", price: 4.75, category: "Cold drinks" },
  { name: "Hibiscus cooler", description: "Tart, floral and caffeine free", price: 3.25, category: "Cold drinks" },
  { name: "Concha", description: "Sweet bread with a vanilla sugar shell", price: 2.25, category: "Bakery" },
  { name: "Quesadilla salvadoreña", description: "Sweet cheese pound cake with sesame", price: 3, category: "Bakery" },
  { name: "Banana bread", description: "Toasted, with salted butter", price: 3.25, category: "Bakery" },
];
