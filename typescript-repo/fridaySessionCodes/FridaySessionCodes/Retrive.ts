interface Product{
    id : number;
    name : string;
    price : number;
    category : string;
}

interface JsonType{
    products : Product[];
}

const jsonType : JsonType = {
    "products": [
      {
        "id": 1,
        "name": "Product A",
        "price": 19.99,
        "category": "Electronics"
      },
      {
        "id": 2,
        "name": "Product B",
        "price": 29.99,
        "category": "Clothing"
      },
      {
        "id": 3,
        "name": "Product C",
        "price": 9.99,
        "category": "Electronics"
      }
    ]
  };

  const prod : Product[] = jsonType.products;

  const cheap_products :Product[] = prod.filter((data : Product) => {
        return data.price <= 20;
  })

  console.log(cheap_products);
  