// 1. Клас Address та Customer
var Address = /** @class */ (function () {
    function Address(street, city, postalCode) {
        this.street = street;
        this.city = city;
        this.postalCode = postalCode;
    }
    return Address;
}());
var Customer = /** @class */ (function () {
    function Customer(name, age, address) {
        this.name = name;
        this.age = age;
        this.address = address;
    }
    Customer.prototype.getInfo = function () {
        return "\u041A\u043B\u0456\u0454\u043D\u0442: ".concat(this.name, ", ").concat(this.age, " \u0440\u043E\u043A\u0456\u0432\n\u0410\u0434\u0440\u0435\u0441\u0430: ").concat(this.address.street, ", ").concat(this.address.city, ", ").concat(this.address.postalCode);
    };
    return Customer;
}());
var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    Rectangle.prototype.calculateArea = function () {
        return this.width * this.height;
    };
    return Rectangle;
}());
var Circle = /** @class */ (function () {
    function Circle(radius) {
        this.radius = radius;
    }
    Circle.prototype.calculateArea = function () {
        return Math.PI * Math.pow(this.radius, 2);
    };
    return Circle;
}());
// 3. Клас Store
var Store = /** @class */ (function () {
    function Store(name) {
        this.name = name;
        this.products = [];
    }
    Store.prototype.addProduct = function (product) {
        this.products.push(product);
    };
    Store.prototype.removeProduct = function (product) {
        var index = this.products.indexOf(product);
        if (index >= 0) {
            this.products.splice(index, 1);
        }
        else {
            console.log("\u274C \u0422\u043E\u0432\u0430\u0440 \"".concat(product, "\" \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E."));
        }
    };
    Store.prototype.showProducts = function () {
        console.log("\uD83D\uDCE6 \u0422\u043E\u0432\u0430\u0440\u0438 \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0456 \"".concat(this.name, "\":"));
        if (this.products.length === 0) {
            console.log("   Немає товарів.");
        }
        else {
            this.products.forEach(function (p, i) { return console.log("   ".concat(i + 1, ". ").concat(p)); });
        }
    };
    return Store;
}());
// ====== ТЕСТУВАННЯ ВСЬОГО КОДУ ======
// Тест класу Customer
var address = new Address("вул. Шевченка, 12", "Львів", "79000");
var customer = new Customer("Іван", 35, address);
console.log("\n=== Клієнт ===");
console.log(customer.getInfo());
// Тест фігур
var rect = new Rectangle(10, 5);
var circle = new Circle(4);
console.log("\n=== Фігури ===");
console.log("Площа прямокутника:", rect.calculateArea());
console.log("Площа кола:", circle.calculateArea().toFixed(2));
// Тест магазину
var store = new Store("Електроніка Маркет");
store.addProduct("Ноутбук");
store.addProduct("Телевізор");
store.addProduct("Клавіатура");
console.log("\n=== Магазин ===");
store.showProducts();
store.removeProduct("Телевізор");
store.removeProduct("Пилосос"); // Товар не існує
store.showProducts();
