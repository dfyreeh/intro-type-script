// 1. Клас Address та Customer
class Address {
  constructor(
    public street: string,
    public city: string,
    public postalCode: string
  ) {}
}

class Customer {
  constructor(
    public name: string,
    public age: number,
    public address: Address
  ) {}

  getInfo(): string {
    return `Клієнт: ${this.name}, ${this.age} років\nАдреса: ${this.address.street}, ${this.address.city}, ${this.address.postalCode}`;
  }
}

// 2. Інтерфейс Shape та класи Rectangle і Circle
interface Shape {
  calculateArea(): number;
}

class Rectangle implements Shape {
  constructor(public width: number, public height: number) {}

  calculateArea(): number {
    return this.width * this.height;
  }
}

class Circle implements Shape {
  constructor(public radius: number) {}

  calculateArea(): number {
    return Math.PI * this.radius ** 2;
  }
}

// 3. Клас Store
class Store {
  private products: string[] = [];

  constructor(public name: string) {}

  addProduct(product: string): void {
    this.products.push(product);
  }

  removeProduct(product: string): void {
    const index = this.products.indexOf(product);
    if (index >= 0) {
      this.products.splice(index, 1);
    } else {
      console.log(`❌ Товар "${product}" не знайдено.`);
    }
  }

  showProducts(): void {
    console.log(`📦 Товари в магазині "${this.name}":`);
    if (this.products.length === 0) {
      console.log("   Немає товарів.");
    } else {
      this.products.forEach((p, i) => console.log(`   ${i + 1}. ${p}`));
    }
  }
}

// ====== ТЕСТУВАННЯ ВСЬОГО КОДУ ======

// Тест класу Customer
const address = new Address("вул. Шевченка, 12", "Львів", "79000");
const customer = new Customer("Іван", 35, address);
console.log("\n=== Клієнт ===");
console.log(customer.getInfo());

// Тест фігур
const rect = new Rectangle(10, 5);
const circle = new Circle(4);

console.log("\n=== Фігури ===");
console.log("Площа прямокутника:", rect.calculateArea());
console.log("Площа кола:", circle.calculateArea().toFixed(2));

// Тест магазину
const store = new Store("Електроніка Маркет");
store.addProduct("Ноутбук");
store.addProduct("Телевізор");
store.addProduct("Клавіатура");

console.log("\n=== Магазин ===");
store.showProducts();

store.removeProduct("Телевізор");
store.removeProduct("Пилосос"); // Товар не існує

store.showProducts();
