let books = [
    {
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      price: 20.0,
    },
    {
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      price: 15.5,
    },
    {
      title: "1984",
      author: "George Orwell",
      price: 18.75,
    },
  ];
  
  const result = books.map((element) => {
      element.price = element.price * 2
      return element
  })
  console.log(books)