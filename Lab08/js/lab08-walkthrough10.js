/* Steps 1-4: Object constructor / empty object
var order = {};
order.product = "Self Portrait in a Straw Hat";
order.price = 15.0;
order.quantity = 2;
order.total = function() { return this.price * this.quantity; };
*/

/* Step 5: Bracket notation
order["product"] = "Self Portrait in a Straw Hat";
order["price"] = 15.0;
order["quantity"] = 2;
order["total"] = function() { return this.price * this.quantity; };
*/

/* Step 6: Object literal notation
var order = {
    product: "Self Portrait in a Straw Hat",
    price: 15.0,
    quantity: 2,
    total: function() { return this.price * this.quantity; }
};
*/

// Steps 7 & 10: Constructor function with output() method
function order(product, price, quantity) {
    this.product = product;
    this.price = price;
    this.quantity = quantity;
    this.total = function() { return this.price * this.quantity; };
    this.output = function() {
        document.write("<p>Product=" + this.product);
        document.write("<br>Price=" + this.price);
        document.write("<br>Quantity=" + this.quantity);
        document.write("<br>Total=" + this.total() + "</p>");
    };
}

// Steps 8 & 11: Create instances and output them
var example1 = new order("Self Portrait in a Straw Hat", 15, 2);
var example2 = new order("Untitled #23", 10, 4);

/* Step 9: Manual output (replaced by output() method in step 10)
document.write("<p>Product=" + example1.product);
document.write("<br>Price=" + example1.price);
document.write("<br>Quantity=" + example1.quantity);
document.write("<br>Total=" + example1.total());

document.write("<p>Product=" + example2.product);
document.write("<br>Price=" + example2.price);
document.write("<br>Quantity=" + example2.quantity);
document.write("<br>Total=" + example2.total());
*/

example1.output();
example2.output();
