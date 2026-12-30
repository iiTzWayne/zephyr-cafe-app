import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StaticListService {
  private list = [
    { id: 1, name: 'Item A' },
    { id: 2, name: 'Item B' },
    { id: 3, name: 'Item C' }
  ];

  private ProductList: {
    Id: number,
    ProductName: string,
    ProductPrice: number,
    ProductImage: string,
    IsFav: boolean,
    ProductDescription: string,
    BackgroundColor: string,
    IngredientList: { IngredientImage: string, IngredientName: string }[],
    inCart: number,
    Category: string
  }[] = [
    {
      Id: 1,
      ProductName: "Cappuccino",
      ProductPrice: 12.99,
      ProductImage: "/assets/CoffeeImage.png",
      IsFav: false,
      ProductDescription: "A classic coffee drink made with espresso, steamed milk, and milk foam",
      BackgroundColor: "#634832",
      IngredientList: [
        { IngredientImage: "/assets/CoffeeBean.jpeg", IngredientName: "Coffee Bean" },
        { IngredientImage: "/assets/EspressoIngredient.png", IngredientName: "Espresso" },
        { IngredientImage: "/assets/Milk.jpeg", IngredientName: "Milk" },
        { IngredientImage: "/assets/SteamMilk.webp", IngredientName: "Steamed Milk" },
        { IngredientImage: "/assets/MilkFoam.jpg", IngredientName: "Milk foam" }
      ],
      inCart: 0,
      Category: "Coffee"
    },
    {
      Id: 2,
      ProductName: "Matcha Latte",
      ProductPrice: 13.49,
      ProductImage: "/assets/MatchaLatte.png",
      IsFav: false,
      ProductDescription: "A smooth blend of matcha green tea and steamed milk",
      BackgroundColor: "#85A977",
      IngredientList: [
        { IngredientImage: "/assets/MatchaPowder.jpg", IngredientName: "Matcha Powder" },
        { IngredientImage: "/assets/Milk.jpeg", IngredientName: "Milk" },
        { IngredientImage: "/assets/MapleSyrup.jpeg", IngredientName: "Maple Syrup" }
      ],
      inCart: 0,
      Category: "Coffee"
    },
    {
      Id: 3,
      ProductName: "Croissants (3pcs)",
      ProductPrice: 11.99,
      ProductImage: "/assets/Croissants.png",
      IsFav: false,
      ProductDescription: "Buttery and flaky French pastry, perfect for breakfast",
      BackgroundColor: "#d1a573",
      IngredientList: [
        { IngredientImage: "/assets/Butter.png", IngredientName: "Butter" },
        { IngredientImage: "/assets/Flour.png", IngredientName: "Flour" },
        { IngredientImage: "/assets/Yeast.jpg", IngredientName: "Yeast" },
        { IngredientImage: "/assets/Milk.jpeg", IngredientName: "Milk" }
      ],
      inCart: 0,
      Category: "Pastries"
    },
    {
      Id: 4,
      ProductName: "Pesto Pasta",
      ProductPrice: 20.99,
      ProductImage: "/assets/PestoPasta.png",
      IsFav: false,
      ProductDescription: "Pasta that's been dressed with pesto sauce",
      BackgroundColor: "#7B7127",
      IngredientList: [
        { IngredientImage: "/assets/Pasta.png", IngredientName: "Pasta" },
        { IngredientImage: "/assets/BasilPesto.png", IngredientName: "Basil Pesto" },
        { IngredientImage: "/assets/ParmesanCheese.png", IngredientName: "Cheese" }, 
        { IngredientImage: "/assets/CherryTomatoes.jpg", IngredientName: "Tomatoes" },
        { IngredientImage: "/assets/Chicken.png", IngredientName: "Cooked chicken" }
      ],
      inCart: 0,
      Category: "Pasta"
    },
    {
      Id: 5,
      ProductName: "Caramel Macchiato",
      ProductPrice: 12.49,
      ProductImage: "/assets/CaramelMacchiato.png",
      IsFav: false,
      ProductDescription: "Espresso topped with steamed milk foam and caramel drizzle",
      BackgroundColor: "#c58d4b",
      IngredientList: [
        { IngredientImage: "/assets/EspressoIngredient.png", IngredientName: "Espresso" },
        { IngredientImage: "/assets/CaramelSyrup.jpg", IngredientName: "Caramel Syrup" },
        { IngredientImage: "/assets/Milk.jpeg", IngredientName: "Milk" },
        { IngredientImage: "/assets/SteamMilk.webp", IngredientName: "Steamed Milk" }
      ],
      inCart: 0,
      Category: "Coffee"
    },
    {
      Id: 6,
      ProductName: "Mocha",
      ProductPrice: 14.99,
      ProductImage: "/assets/Mocha.png",
      IsFav: false,
      ProductDescription: "A rich blend of espresso, chocolate, and steamed milk topped with whipped cream",
      BackgroundColor: "#967969",
      IngredientList: [
        { IngredientImage: "/assets/EspressoIngredient.png", IngredientName: "Espresso" },
        { IngredientImage: "/assets/ChocolateSyrup.png", IngredientName: "Chocolate Syrup" },
        { IngredientImage: "/assets/Milk.jpeg", IngredientName: "Milk" },
        { IngredientImage: "/assets/SteamMilk.webp", IngredientName: "Steamed Milk" }
      ],
      inCart: 0,
      Category: "Coffee"
    },
    {
      Id: 7,
      ProductName: "Mushroom Quiche",
      ProductPrice: 10.99,
      ProductImage: "/assets/MushroomQuiche.png",
      IsFav: false,
      ProductDescription: "An all-butter pie crust filled and baked with mixture of egg, cream, milk, sautéed mushrooms and shallots.",
      BackgroundColor: "#BCABA0",
      IngredientList: [
        { IngredientImage: "/assets/PieCrust.jpeg", IngredientName: "Pie Crust" },
        { IngredientImage: "/assets/Mushrooms.png", IngredientName: "Mushrooms" },
        { IngredientImage: "/assets/Gruyère.png", IngredientName: "Gruyère" },
        { IngredientImage: "/assets/Eggs.jpg", IngredientName: "Eggs" },
        { IngredientImage: "/assets/how-to-cut-shallots-19-1200.jpg", IngredientName: "Shallots" },
        { IngredientImage: "/assets/Milk.jpeg", IngredientName: "Milk" }
      ],
      inCart: 0,
      Category: "Pastries"
    },
    {
      Id: 8,
      ProductName: "Blueberry Cheesecake Slice",
      ProductPrice: 15.99,
      ProductImage: "/assets/BlueberryCheesecake.png",
      IsFav: false,
      ProductDescription: "A creamy cheesecake with a vibrant blueberry topping",
      BackgroundColor: "#492581",
      IngredientList: [
        { IngredientImage: "/assets/Blueberry.png", IngredientName: "Blueberry" },
        { IngredientImage: "/assets/CreamCheese.png", IngredientName: "Cream Cheese" },
        { IngredientImage: "/assets/Butter.png", IngredientName: "Butter" },
        { IngredientImage: "/assets/Eggs.jpg", IngredientName: "Eggs" },
        { IngredientImage: "/assets/LemonJuice.webp", IngredientName: "Lemon Juice" },
        { IngredientImage: "/assets/CornStarch.webp", IngredientName: "Corn Starch" }
      ],
      inCart: 0,
      Category: "Desserts"
    },
    {
      Id: 9,
      ProductName: "Espresso",
      ProductPrice: 10.99,
      ProductImage: "/assets/Espresso.png",
      IsFav: false,
      ProductDescription: "A strong and bold coffee shot made from finely ground coffee beans",
      BackgroundColor: "#4e312d",
      IngredientList: [
        { IngredientImage: "/assets/EspressoIngredient.png", IngredientName: "Espresso" }
      ],
      inCart: 0,
      Category: "Coffee"
    },
    {
      Id: 10,
      ProductName: "Americano",
      ProductPrice: 11.99,
      ProductImage: "/assets/Americano.png",
      IsFav: false,
      ProductDescription: "Espresso with added hot water for a lighter coffee flavor",
      BackgroundColor: "#897B6F",
      IngredientList: [
        { IngredientImage: "/assets/EspressoIngredient.png", IngredientName: "Espresso" }
      ],
      inCart: 0,
      Category: "Coffee"
    },
    {
      Id: 11,
      ProductName: "Bagel with black & white sesame",
      ProductPrice: 13.99,
      ProductImage: "/assets/Bagel.png",
      IsFav: false,
      ProductDescription: "A classic bagel variety, featuring a chewy texture and a nutty, slightly sweet flavor from the sesame seeds",
      BackgroundColor: "#c3864f",
      IngredientList: [
        { IngredientImage: "/assets/EnrichedWheatFlour.png", IngredientName: "Wheat Flour" },
        { IngredientImage: "/assets/WhiteSesameSeeds.png", IngredientName: "White Sesame" },
        { IngredientImage: "/assets/BlackSesameSeeds.png", IngredientName: "Black Sesame" }
      ],
      inCart: 0,
      Category: "Pastries"
    },
    {
      Id: 12,
      ProductName: "Carbonara",
      ProductPrice: 22.55,
      ProductImage: "/assets/Carbonara.png",
      IsFav: false,
      ProductDescription: "A delicious, rich, creamy sauce with cheese and pancetta",
      BackgroundColor: "#efd1b3",
      IngredientList: [
        { IngredientImage: "/assets/Spaghetti.png", IngredientName: "Spaghetti" },
        { IngredientImage: "/assets/CarbonaraSauce.png", IngredientName: "Sauce" }
      ],
      inCart: 0,
      Category: "Pasta"
    },
    {
      Id: 13,
      ProductName: "Flat White",
      ProductPrice: 13.99,
      ProductImage: "/assets/FlatWhite.png",
      IsFav: false,
      ProductDescription: "A creamy espresso drink with velvety microfoam milk",
      BackgroundColor: "#c3864f",
      IngredientList: [
        { IngredientImage: "/assets/EspressoIngredient.png", IngredientName: "Espresso" },
        { IngredientImage: "/assets/MicrofoamMilk.jpg", IngredientName: "Microfoam Milk" }
      ],
      inCart: 0,
      Category: "Coffee"
    },
    {
      Id: 14,
      ProductName: "Iced Coffee",
      ProductPrice: 12.55,
      ProductImage: "/assets/IcedCoffee.png",
      IsFav: false,
      ProductDescription: "Chilled brewed coffee served over ice, refreshing and energizing",
      BackgroundColor: "#efd1b3",
      IngredientList: [
        { IngredientImage: "/assets/BrewedCoffee.jpg", IngredientName: "Brewed Coffee" }
      ],
      inCart: 0,
      Category: "Coffee"
    },
    {
      Id: 15,
      ProductName: "Caesar Salad",
      ProductPrice: 16.49,
      ProductImage: "/assets/CaesarSalad.png",
      IsFav: false,
      ProductDescription: "Chicken Salad Hamburger French Fries Fattoush Caesar Salad",
      BackgroundColor: "#8C967A",
      IngredientList: [
        { IngredientImage: "/assets/Chicken.png", IngredientName: "Cooked chicken" },
        { IngredientImage: "/assets/Lettuce.png", IngredientName: "Lettuce" },
        { IngredientImage: "/assets/FrenchFries.png", IngredientName: "French Fries" }
      ],
      inCart: 0,
      Category: "Salads"
    },
    {
      Id: 16,
      ProductName: "British fish and chips with tartar sauce",
      ProductPrice: 13.25,
      ProductImage: "/assets/Fish&Chip.png",
      IsFav: false,
      ProductDescription: "Battered and deep-fried fish, usually cod or haddock, and french fries",
      BackgroundColor: "#a3a376ff",
      IngredientList: [
        { IngredientImage: "/assets/BritishFish.png", IngredientName: "British Fish" },
        { IngredientImage: "/assets/FrenchFries.png", IngredientName: "French Fries" },
        { IngredientImage: "/assets/TartarSauce.png", IngredientName: "Tartar Sauce" }
      ],
      inCart: 0,
      Category: "British Classic Dish"
    },
    {
      Id: 17,
      ProductName: "Affogato",
      ProductPrice: 15.49,
      ProductImage: "/assets/Affogato.png",
      IsFav: false,
      ProductDescription: "A scoop of vanilla ice cream drowned in hot espresso",
      BackgroundColor: "#836C5C",
      IngredientList: [
        { IngredientImage: "/assets/EspressoIngredient.png", IngredientName: "Espresso" },
        { IngredientImage: "/assets/IceCream.jpg", IngredientName: "Vanilla" }
      ],
      inCart: 0,
      Category: "Coffee"
    },
    {
      Id: 18,
      ProductName: "Cold Brew",
      ProductPrice: 13.25,
      ProductImage: "/assets/ColdBrew.png",
      IsFav: false,
      ProductDescription: "Smooth, less acidic coffee brewed slowly with cold water",
      BackgroundColor: "#785736",
      IngredientList: [
        { IngredientImage: "/assets/EspressoIngredient.png", IngredientName: "Coffee" }
      ],
      inCart: 0,
      Category: "Coffee"
    },
    {
      Id: 19,
      ProductName: "Avocado Toast",
      ProductPrice: 12.90,
      ProductImage: "/assets/AvocadoToast.png",
      IsFav: false,
      ProductDescription: "A simple, open-faced sandwich consisting of toasted bread topped with mashed avocado",
      BackgroundColor: "#90b134",
      IngredientList: [
        { IngredientImage: "/assets/Avocado.png", IngredientName: "Avocado" },
        { IngredientImage: "/assets/ToastedBread.png", IngredientName: "Toasted Bread" }
      ],
      inCart: 0,
      Category: "Pastries"
    },
    {
      Id: 20,
      ProductName: "Tiramisu",
      ProductPrice: 18.90,
      ProductImage: "/assets/Tiramisu.png",
      IsFav: false,
      ProductDescription: "An elegant and rich layered Italian dessert",
      BackgroundColor: "#C78E43",
      IngredientList: [
        { IngredientImage: "/assets/MascarponeCheese.png", IngredientName: "Mascarpone" },
        { IngredientImage: "/assets/EspressoIngredient.png", IngredientName: "Coffee" },
        { IngredientImage: "/assets/Ladyfingers.png", IngredientName: "Ladyfingers" }
      ],
      inCart: 0,
      Category: "Desserts"
    },
    {
      Id: 21,
      ProductName: "JWC Signature Blend : 532 Blend (1000g)",
      ProductPrice: 160.59,
      ProductImage: "/assets/532Blend.png",
      IsFav: false,
      ProductDescription: "Tasting notes of tropical fruit, hazelnut cream, and milk chocolate",
      BackgroundColor: "#967259",
      IngredientList: [
        { IngredientImage: "/assets/CoffeeBean.jpeg", IngredientName: "Coffee Bean" }
      ],
      inCart: 0,
      Category: "Coffee Bean"
    },
    {
      Id: 22,
      ProductName: "JWC Signature Blend : Caramel and Popcorn (1000g)",
      ProductPrice: 140.59,
      ProductImage: "/assets/Caramel&Popcorn.png",
      IsFav: false,
      ProductDescription: "Rich milk chocolate notes, caramel & popcorn and a mild bitter aftertaste",
      BackgroundColor: "#C78E43",
      IngredientList: [
        { IngredientImage: "/assets/CoffeeBean.jpeg", IngredientName: "Coffee Bean" }
      ],
      inCart: 0,
      Category: "Coffee Bean"
    },
    {
      Id: 23,
      ProductName: "AJISAI 2.0 / Matcha Powder",
      ProductPrice: 299.99,
      ProductImage: "/assets/AJISAI2.0.png",
      IsFav: false,
      ProductDescription: "Enhanced to the Ceremonial Class Matcha powder",
      BackgroundColor: "#999999",
      IngredientList: [
        { IngredientImage: "/assets/MatchaPowder.jpg", IngredientName: "Matcha Powder" }
      ],
      inCart: 0,
      Category: "Matcha Powder"
    },
    {
      Id: 24,
      ProductName: "YURI / Matcha Powder",
      ProductPrice: 199.99,
      ProductImage: "/assets/YURI.png",
      IsFav: false,
      ProductDescription: "Savoury umami and deep, grassy notes of crisp vegetation",
      BackgroundColor: "#777777",
      IngredientList: [
        { IngredientImage: "/assets/MatchaPowder.jpg", IngredientName: "Matcha Powder" }
      ],
      inCart: 0,
      Category: "Matcha Powder"
    }
  ];

  private CartList: {
    CartId: number,
    ProductName: string,
    ProductPrice: number,
    ProductImage: string,
    ProductQuantity: number,
    BackgroundColor: string
  }[] = [];

  private TransactionList: {
    id: number,
    date: Date,
    items: any[],
    total: number,
    status: string
  }[] = [];

  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();

  private nextTransactionId = 1;

  constructor() {
    const favorites = localStorage.getItem('favorites');
    if (favorites) {
      const favoriteItems = JSON.parse(favorites);
      favoriteItems.forEach((favItem: any) => {
        const item = this.ProductList.find(p => p.Id === favItem.Id);
        if (item) {
          item.IsFav = true;
        }
      });
    }
    const cart = localStorage.getItem('cart');
    if (cart) {
      this.CartList = JSON.parse(cart);
      this.CartList.forEach(cartItem => {
        const product = this.ProductList.find(p => p.Id === cartItem.CartId);
        if (product) {
          product.inCart = cartItem.ProductQuantity;
        }
      });
    }
    const transactions = localStorage.getItem('transactions');
    if (transactions) {
      this.TransactionList = JSON.parse(transactions);
      this.nextTransactionId = this.TransactionList.length > 0 ? Math.max(...this.TransactionList.map(t => t.id)) + 1 : 1;
    }
    this.updateCartCount();
  }

  getList() {
    return this.list;
  }

  getItemById(id: number) {
    return this.ProductList.find(item => item.Id === id);
  }

  getProductById(id: number) {
    return this.ProductList.find(item => item.Id === id);
  }

  getProductList() {
    return this.ProductList;
  }

  getFavorites() {
    return this.ProductList.filter(item => item.IsFav);
  }

  getCartList() {
    return this.CartList;
  }

  getCartCount() {
    return this.CartList.reduce((count, item) => count + item.ProductQuantity, 0);
  }

  getTransactionList() {
    return this.TransactionList;
  }

  addTransaction(items: any[], total: number) {
    const transaction = {
      id: this.nextTransactionId++,
      date: new Date(),
      items: [...items],
      total,
      status: 'Completed'
    };
    this.TransactionList.push(transaction);
    localStorage.setItem('transactions', JSON.stringify(this.TransactionList));
  }

  clearCart() {
    this.CartList = [];
    this.ProductList.forEach(product => product.inCart = 0);
    localStorage.removeItem('cart');
    this.updateCartCount();
  }

  toggleFavorite(id: number) {
    const item = this.ProductList.find(item => item.Id === id);
    if (item) {
      item.IsFav = !item.IsFav;
    }
  }

  updateQuantity(id: number, change: number) {
    const product = this.ProductList.find(item => item.Id === id);
    const cartItem = this.CartList.find(item => item.CartId === id);
    if (product) {
      const newQuantity = (cartItem ? cartItem.ProductQuantity : 0) + change;
      if (newQuantity <= 0) {
        this.CartList = this.CartList.filter(item => item.CartId !== id);
        product.inCart = 0;
      } else {
        if (cartItem) {
          cartItem.ProductQuantity = newQuantity;
        } else {
          this.AddToCart(id, product.ProductName, product.ProductPrice, product.ProductImage, newQuantity, product.BackgroundColor);
        }
        product.inCart = newQuantity;
      }
      localStorage.setItem('cart', JSON.stringify(this.CartList));
      this.updateCartCount();
    }
  }

  quickAddToCart(id: number) {
    const product = this.ProductList.find(item => item.Id === id);
    if (product) {
      this.AddToCart(id, product.ProductName, product.ProductPrice, product.ProductImage, 1, product.BackgroundColor);
      product.inCart = (product.inCart || 0) + 1;
    }
  }

  AddToCart(
    CartId: number,
    ProductName: string,
    ProductPrice: number,
    ProductImage: string,
    ProductQuantity: number,
    BackgroundColor: string
  ) {
    const existingItem = this.CartList.find(item => item.CartId === CartId);
    if (existingItem) {
      // For quickAddToCart, ensure only 1 is added
      existingItem.ProductQuantity = existingItem.ProductQuantity + (ProductQuantity === 1 ? 1 : ProductQuantity);
    } else {
      this.CartList.push({
        CartId,
        ProductName,
        ProductPrice,
        ProductImage,
        ProductQuantity,
        BackgroundColor
      });
    }
    const product = this.ProductList.find(item => item.Id === CartId);
    if (product) {
      product.inCart = (product.inCart || 0) + ProductQuantity;
    }
    localStorage.setItem('cart', JSON.stringify(this.CartList));
    this.updateCartCount();
    return "Add to cart successful";
  }

  private updateCartCount() {
    this.cartCountSubject.next(this.getCartCount());
  }
}