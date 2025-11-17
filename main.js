// Обьект -> это структура данных, где всё записывается в формате ключ: значение

// const student = {
//     name: "Aibar",
//     age: 18, 
//     city: "Almaty"
// }

// // Мутация это когда мы можем добавлять/удалять значения, 
// // оно доступно только в чистом JS 
// student.gpa = 3.7
// delete student.city

// for(let key in student){
//     console.log(key, "->", student[key])
// }

// console.log(student.name)
// console.log(student["city"])

// const user = {
//     name: "Dias",
//     address: {
//         city: "Астана",
//         street: "Сарыарка, 21"
//     }
// }
// console.log(user.address.city)

// const fruiuts = [
//     {name: "Banana", kg: 1.2},
//     {name: "Watermelon", kg: 5.0},
//     {name: "Lemon", kg:0.7}
// ]

// for(const f of fruiuts){
//     console.log(`${f.name} - ${f.kg}`)
// }

// const user = {
//     id: "u555",
//     name: "Ali",
//     age: 20,
//     role: "student",
//     isActive: true,
//     settings:{
//         theme: "dark",
//         language: "ru"
//     },
//     courses: ["JS", "React", "Python"]
// }

// const students = [

//     {
//         id:1,
//         fullName: "Аружан Сулеймен",
//         major: "Информатика",
//         gpa: 3.9,
//         courses: ["JS Basics", "HTML/CSS", "Алгоритмсы", "Node.js", "React"]
//     },
//     {
//         id:2,
//         fullName: "Диас Касым",
//         major: "Финансы",
//         gpa: 3.2,
//         courses: ["Эконимика", "Макро/микро экономика", "Маркетинг", "Excel", "Power BI"]
//     },
//     {
//         id:3,
//         fullName: "Станислав Богданов",
//         major: "Дизайн",
//         gpa: 3.7,
//         courses: ["UX/UI", "Figma", "Типографика", "Брендинг", "Adobe ins", "Prototyping"]
//     },
//     {
//         id:4,
//         fullName: "Самат Рысбек",
//         major: "Информатика",
//         gpa: 2.9,
//         courses: ["С++", "Структуры данных", "Сети", "Linux"]
//     },
//     {
//         id:5,
//         fullName: "Мадина Жаксылык",
//         major: "Маркетинг",
//         gpa: 3.5,
//         courses: ["Digital Marketing", "SMM", "Копирайтинг", "Аналитика", "Таргет",]
//     },

// ]

// const topStudents = students.filter(student => student.gpa >= 3.5)

// const totalGpa = students.reduce((sum, student) =>{
//     return sum + student.gpa;
// }, 0)
// const avgGpa = totalGpa/students.length

// const totalCourses = students.reduce((sum, student) =>{
//     return sum + student.courses.length
// }, 0)
// const avgCourses = totalCourses / students.length

// //

// const user = {
//   id: "u555",
//   name: "Ali",
//   age: 20,
//   role: "student",
//   isActive: true,
//   settings: {
//     theme: "dark",
//     language: "ru",
//   },
//   courses: ["JS", "React", "Python"]
// };
// const user2 = {
//   id: "u555",
//   name: "Ali",
//   age: 20,
//   role: "student",
//   isActive: true,
//   settings: {
//     theme: "dark",
//     language: "ru",
//   },
//   courses: ["JS", "React", "Python"]
// };

// // Вставляем данные в элементы сайта
// document.getElementById("userName").textContent = user.name;
// document.getElementById("userAge").textContent = `Возраст: ${user.age}`;
// document.getElementById("userRole").textContent = `Роль: ${user.role}`;
// document.getElementById("userTheme").textContent = `Тема: ${user.settings.theme}`;
// document.getElementById("userLang").textContent = `Язык: ${user.settings.language}`;

// // Курсы выводим циклом
// const list = document.getElementById("userCourses");
// user.courses.forEach(course => {
//   const li = document.createElement("li");
//   li.textContent = course;
//   list.appendChild(li);
// });

// Spread и Rest 
// ... 

// Spread -> дает возможность разобрать обьект или массив на отдельные элементы

// Запомнить 
// SPREAD = "достань все"
// SPREAD = "раскрой содержимое"

// Копировать обьект/массив
// расширять обеькты
// обьединять обеькты
// передавать элементы массива в функцию

// const user2 = user

// const fruit = {name: "Banana", kg: 1.7}
// const copy = {...fruit}
// console.log(copy)

// const car = {name: "BMW", from: "Italy"};
// const updated = {...car, from: "Germany"}
// console.log(updated)

// const a = [1,2,3]
// const b = [...a,4,5]
// console.log(b)

// function sum(a,b,c){
//     return a + b + c
// }
// const nums  = [2,4,6]

// sum(...nums)

// spread - раскрывает обьект или массив. 
// Думаем: "развернуть/ скопировать/расширить/передать внутрь функции"

// Rest - собирает остаток
// Если Spread раскрывает,
//  то REST наоборот собирает в корзинку оставшиеся элементы

// const game = {id: 1, name: "Dead cells", genre: "roglike", price: 3000}

// const {name,price, ...other} = game

// console.log(name)
// console.log(price)
// console.log(other)

// const [first, ...other] = [10,20,30,40]

// console.log(first)
// console.log(other)

// const obj = { a: 1, b: 2 }
// Spread
// const copy = {...obj}
// Rest
// const {a,...other} = obj

// console.log(copy)
// console.log(other)

// Задача 1
// const userA = { id: 1, name: "Alice", age: 25 };
// const userB = { name: "Alicia", city: "Paris" };
// const userC = { city: "London", age: 30 };
// const mergedUser = { ...userA, ...userB, ...userC };
// console.log("Задача 1:", mergedUser);

// Задача 2
// const data = [
//   { name: "Ivan", score: 80 },
//   { name: "Petr", score: 90 },
//   { name: "Masha", score: 95 },
// ];
// const [, { name: secondStudent }, { name: thirdStudent }] = data;
// console.log("Задача 2:", secondStudent, thirdStudent);

// Задача 3
// const arr = [10, 20, 30, 40, 50, 60];
// const [first, second, third, fourth, ...tail] = arr;
// const others = [first, third, ...tail];
// console.log("Задача 3:", { second, fourth, others });

// Задача 4
// const items = [
//   { id: 1, name: "Phone", price: 1000 },
//   { id: 2, name: "Tablet", price: 1500 },
// ];
// const products = items.map(p => p.id === 1 ? { ...p, price: 1200 } : p);
// console.log("Задача 4:", products);

// Задача 5
// const response = {
//   status: 200,
//   user: {
//     name: "Zoya",
//     email: "zoya@example.com",
//     role: "admin",
//     address: { city: "Almaty", street: "Baker 12" },
//     createdAt: "2025-01-01",
//   }
// };
// const {
//   user: {
//     name,
//     address: { city },
//     ...privateInfo
//   }
// } = response;
// console.log("Задача 5:", { name, city, privateInfo });

// Задача 6
// const entries = [
//   { a: 1, b: 2 },
//   { b: 3, c: 4 },
//   { d: 5 }
// ];
// const merged = entries.reduce((acc, cur) => ({ ...acc, ...cur }), {});
// console.log("Задача 6:", merged);

// Задача 7
// const config = { host: "localhost", port: 8080, token: "secret", timeout: 5000 };
// const { token, ...safeConfig } = config;
// console.log("Задача 7:", { token, safeConfig });

// Задача 8
// function reverseArray(arr) {
//   const [first, ...rest] = arr;
//   if (first === undefined) return [];
//   return [...reverseArray(rest), first];
// }
// console.log("Задача 8:", reverseArray([1,2,3,4]));

// // Задача 9
// const a = { id: 1, info: { x: 10, y: 20 } };
// const b = { id: 2, info: { y: 30, z: 40 } };
// const mergedInfo = { ...a.info, ...b.info };
// const combined = { ...a, ...b, info: mergedInfo };
// console.log("Задача 9:", combined);

// Задача 10
// const user = {
//   id: 123,
//   email: "ramazan@example.com",
//   profile: { name: "Ramazan", age: 24, city: "Almaty" },
//   academic: { gpa: 3.8, major: "CS" },
//   createdAt: "2024-09-01"
// };
// const { profile, academic, ...main } = user;
// console.log("Задача 10:", { main, profile, academic });

// Метод - это у нас функция, но только внутри обьекта
// Чаще всего описывает поведение обьекта

// const user = {
//     name: "Dana",
//     sayHi(){
//         console.log("Hi")
//     }
// }

// user.sayHi();
// Метод = действие

// const user = {
//     name: "Madiyar",
//     greet(){
//         console.log("Hello, " + this.name)
//     }
// }

// user.greet()

// const account = {
//     balance: 1000,
//     deposit(amount){
//         this.balance += amount;
//     }
// }
// account.deposit(500)
// account.deposit(2000)

// console.log(account.balance)

// const product = {price:100}
// const updated = {...product, price:120}

// console.log(updated.price)
// console.log(product.price)

// const product = {
//     price:100,
//     updatePrice(newPrice){
//         this.price = newPrice
//     }
// }
// product.updatePrice(120)

// console.log(product.price)

// const app = {
//     version: "1.0",
//     user:{
//         name: "Aibar",
//         info(){
//             console.log("User: " + this.name)
//         }
//     }
// }
// app.user.info()

// const students = [
//     {
//         name: "Stas",
//         gpa: 3.9,
//         info(){
//             return `${this.name} - ${this.gpa}`
//         }
//     },
//     {
//         name: "Aruzgan",
//         gpa: 3.7,
//         info(){
//             return `${this.name} - ${this.gpa}`
//         }
//     }
// ]
// console.log(students[0].info())

// const cart = {
//     items: [],
//     addItem(product){
//         this.items = [...this.items, product]
//     },
//     getTotal(){
//         return this.items.reduce((sum,p) => sum + p.price,0)
//     }
// }
// cart.addItem({title: "Phone", price: 200000})
// cart.addItem({title:"Case", price: 5000})

// console.log(cart.getTotal())

// const order = {
//     id: 1,
//     items: [
//         {title: "Latte", price: 1500},
//         {title: "Croisstant", price:800}
//     ],
//     addItem(item){
//         this.items = [...this.items, item]
//     },
//     getAvg(){
//         const {items} = this;
//         return items.reduce((s,p) => s + p.price, 0) / items.length
//     }
// }
// order.addItem({title: "Tea", price:600})

// console.log(order.getAvg())

bankAccount.deposit(2000);
bankAccount.withdraw(1500);

console.log(bankAccount.balance);

const books = {
    list: [
        {title: "Harry Potter", pages: 350},
        {title: "Dune", pages: 500}
    ],

    addBook(book){
        this.list = [...this.list, book];
    },

    getTotalPages(){
        return this.list.reduce((s,b) => s + b.pages, 0);
    }
};

books.addBook({title: "Metro 2033", pages: 450});

console.log(books.getTotalPages());

const toyStore = {
    toys: [],
    addToy(toy){
        this.toys = [...this.toys, toy];
    },
    findToy(name){
        return this.toys.find(t => t.name === name);
    }
};

toyStore.addToy({name: "Lego", price: 3000});
toyStore.addToy({name: "Car", price: 1500});

console.log(toyStore.findToy("Lego"));

const userProfile = {
    name: "Aruzhan",
    age: 20,
    hobbies: ["music"],

    addHobby(hobby){
        this.hobbies = [...this.hobbies, hobby];
    },

    info(){
        return `${this.name}, ${this.age} лет. Хобби: ${this.hobbies.join(", ")}`;
    }
};

userProfile.addHobby("drawing");

console.log(userProfile.info());

const crud = {
    items: [],

    create(item){
        this.items = [...this.items, item];
    },

    read(){
        return this.items;
    },

    update(id, newData){
        this.items = this.items.map(item =>
            item.id === id ? {...item, ...newData} : item
        );
    },

    delete(id){
        this.items = this.items.filter(item => item.id !== id);
    }
};

crud.create({id: 1, title: "Test"});
crud.update(1, {title: "Updated"});
crud.delete(1);
console.log(crud.read)