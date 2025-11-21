
TypeScript-এর (keyof) কীওয়ার্ড ব্যবহার করে আমরা কোনো object টাইপের সমস্ত property-এর নামকে একটি ইউনিক টাইপ হিসেবে পেতে পারি। এর ফলে আমরা type-safe ভাবে object-এর property access করতে পারি এবং generic utility functions তৈরি করতে সহজ হয়।

উদাহরণ:
type Person = {
  name: string;
  age: number;
  email: string;
};

type PersonKeys = keyof Person;
PersonKeys এর মান হবে: "name" | "age" | "email"

function getValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person: Person = { name: "Rakib", age: 25, email: "rakib@email.com" };
const value = getValue(person, "email"); // value হবে "rakib@email.com"

TypeScript-এর (keyof) কীওয়ার্ডের মূল কাজ হলো কোনো object টাইপের সমস্ত property-এর key (name) ইউনিক টাইপ হিসেবে বের করা। এর মাধ্যমে আমরা type-safe কোড লিখতে পারি, যেমন generic function বা utility function তৈরিতে কাজে আসে। উপরের উদাহরণে দেখা যাচ্ছে, কীভাবে এটি ব্যবহার করে একটি property-এর মান পাওয়া যাচ্ছে এবং ভুল key দিলে TypeScript সঙ্গে সঙ্গে error দেবে।

সারসংক্ষেপ:
=> (keyof) object-এর property name গুলোকে টাইপ হিসেবে দেয়
=> Generic function এর ক্ষেত্রে property access কে type-safe করে
=> ভুল property দিলে compile time-এ error দেয়

 TypeScript-এ Union এবং Intersection টাইপ ব্যবহার করে বিভিন্ন ধরনের মান এবং গঠন তৈরি করা যায়।

Union Type উদাহরণ:
type MyType = string | number;

const data1: MyType = "Hello";  // valid
const data2: MyType = 42;       // valid
const data3: MyType = true;  // invalid (error)

Intersection Type উদাহরণ:
type Person = {
  name: string;
  age: number;
};

type Employee = {
  employeeId: number;
  department: string;
};

Intersection টাইপে Person এবং Employee দুই-এর গুণ থাকে:
type EmployeePerson = Person & Employee;

const rakib: EmployeePerson = {
  name: "Rakib",
  age: 28,
  employeeId: 101,
  department: "IT"
};

TypeScript-এ Union টাইপ ব্যবহার করে একাধিক টাইপের মধ্যে যেকোনো একটি মান গ্রহণ করা যায়। Intersection টাইপ ব্যবহার করলে একাধিক টাইপের সব গুণ নিতে হয় এবং এক্সাম্পল হিসাবে নতুন টাইপ তৈরি হয় যেখানে সব property থাকতে হবে। উপরের কোডগুলো থেকে বোঝা যায় কিভাবে Union এবং Intersection টাইপ কাজ করে।


