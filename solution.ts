
const formatValue = (getvalue: string | number | boolean) => {

  if (typeof getvalue === "string") {
    return getvalue.toUpperCase()
  } else if (typeof getvalue === "number") {
    return getvalue * 10
  } else if (typeof getvalue === "boolean") {
    return !getvalue
  }

}


const getLength = (getvalue: string | number[] | string[]) => {
  if (typeof getvalue === "string") {
    return getvalue.length
  } else if (Array.isArray(getvalue)) {
    return getvalue.length
  }
}

class Person {
  name: string;
  age: number
  constructor(name: string, age: number) {
    this.name = name,
      this.age = age
  }

  getDetails() {
    return `'Name: ${this.name}, Age: ${this.age}' `
  }
}

const person1 = new Person('John Doe', 30);
person1.getDetails()

const person2 = new Person('Alice', 25);
person2.getDetails()


interface Item {
  title: string;
  rating: number;
}
const books: Item[] = [
  { title: 'Book A', rating: 4.5 },
  { title: 'Book B', rating: 3.2 },
  { title: 'Book C', rating: 5.0 },
];


function filterByRating(items: Item[]): Item[] {
  return items.filter((item: Item) => item.rating >= 4);
}
filterByRating(books)



interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}
const users: User[] = [
  { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
  { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
  { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
  { id: 4, name: 'rafi', email: 'rafi@gmail.com', isActive: false },
];

function filterActiveUsers(users: User[]): User[] {
  return users.filter((user: User) => user.isActive === true)
}
filterActiveUsers(users)


interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean
}
const myBook: Book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  publishedYear: 1925,
  isAvailable: true,
};
const printBookDetails = (obj: Book) => {
  const availability = obj.isAvailable ? "Yes" : "No";
  console.log(`Title: ${myBook.title}, Author: ${myBook.author}, Published: ${myBook.publishedYear}, Available: ${availability}`)
}
printBookDetails(myBook)



const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
function getUniqueValues(
  array1: number[],
  array2: number[]
): number[] {
  const result: number[] = [];

  function exists(arr: number[], val: number): boolean {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === val) {
        return true
      }
    }
    return false
  }

  for (let i = 0; i < array1.length; i++) {
    if (!exists(result, array1[i])) {
      result[result.length] = array1[i]
    }
  }

  for (let i = 0; i < array2.length; i++) {
    if (!exists(result, array2[i])) {
      result[result.length] = array2[i]
    }
  }
  return result
}
console.log(getUniqueValues(array1, array2))

// -------------------------[8]------------------
interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

function calcTotalPrice(products: Product[]): number {
  if (products.length === 0) {
    return 0
  }
  const total = products.reduce((acc, product) => {
    let prodPrice = product.price * product.quantity;

    if (product.discount !== undefined) {
      const discountAmount = prodPrice * (product.discount / 100);
      prodPrice -= discountAmount
    }

    return acc + prodPrice
  }, 0)

  return total
}

const products = [
  { name: 'Pen', price: 10, quantity: 2 },
  { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
  { name: 'Bag', price: 50, quantity: 1, discount: 20 },
  { name: 'Pencil', price: 5, quantity: 30, discount: 25 },
];

calcTotalPrice(products)

