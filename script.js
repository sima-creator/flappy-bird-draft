// const books = [
//     { title: "Book One", genre: "Fiction", publish: 1981, edition: 2004 },
//     { title: "Book Two", genre: "Non-Fiction", publish: 1992, edition: 2008 },
//     { title: "Book Three", genre: "History", publish: 1999, edition: 2007 },
//     { title: "Book Four", genre: "Non-Fiction", publish: 1989, edition: 2010 },
// ];


// const nameArr = books.map(name => name.title)
// console.log(nameArr)

// const genreArr = books.filter(x => x.genre == "Non-Fiction")
// console.log(genreArr)

// const yearArr = books.find(book => book.publish == 1999)
// console.log(yearArr)



// const newObj = books.filter(book => book.publish > 1990)
// const newObj2 = newObj.map(x => [x.title, x.edition])
// // console.log(newObj2)

// const result = books
//     .filter(book => book.publish > 1990)
//     .map(book => [book.title, book.edition])
// console.log(result)


// Пример работы с CB


// function feed (cat, cb) {
//     console.log('Кота зовут - ', cat)
//     cb();
// }

// function eat () {
//     console.log('Он накормлен!')
// }

// feed('bob', eat)

// JSON vs XML

// Пример с JSON

// const userObj = {
//     name: 'Ivan',
//     age: 34,
//     height: '194 см'
// }

// const jsonString = JSON.stringify(userObj);
// console.log(jsonString)

// const obj = JSON.parse(jsonString);
// console.log(obj)


//Пример с XML

// const xmlString = `
//     <student>
//         <name lang='en'>Ivan</name> 
//         <age>38</age> 
//         <prof>sucker</prof>
//     </student>
// `;

// const parser = new DOMParser();
// const xmlDoc = parser.parseFromString(xmlString, 'text/xml')

// const student = {
//     name: xmlDoc.querySelector('name').textContent,
//     lang: xmlDoc.querySelector('name').getAttribute('lang'),
//     age: Number(xmlDoc.querySelector('age').textContent),
//     prof: xmlDoc.querySelector('prof').textContent
// }

// console.log(student)


// Пример XML 2

// const xmlString = `
//     <list>
//         <student>
//             <name lang="en">
//                 <first>Ivan</first>
//                 <second>Ivanov</second>
//             </name>
//             <age>35</age>
//             <prof>teacher</prof>
//         </student>
//         <student>
//             <name lang="ru">
//                 <first>Петр</first>
//                 <second>Петров</second>
//             </name>
//             <age>58</age>
//             <prof>driver</prof>
//         </student>
//     </list>
// `;

// const parser = new DOMParser();
// const xmlDoc = parser.parseFromString(xmlString, 'text/xml');

// const students = xmlDoc.querySelectorAll('student');

// const result = {
//     list: [
//         {
//             name: `${students[0].querySelector('first').textContent} ${students[0].querySelector('second').textContent}`,
//             age: Number(students[0].querySelector('age').textContent),
//             prof: students[0].querySelector('prof').textContent,
//             lang: students[0].querySelector('name').getAttribute('lang')
//         },
//         {
//             name: `${students[1].querySelector('first').textContent} ${students[1].querySelector('second').textContent}`,
//             age: Number(students[1].querySelector('age').textContent),
//             prof: students[1].querySelector('prof').textContent,
//             lang: students[1].querySelector('name').getAttribute('lang')
//         }
//     ]
// }

// console.log(result)


// const result = {
//     list: Array.from(students).map( student => ({
//         name: `${student.querySelector('first').textContent} ${student.querySelector('second').textContent}`,
//         age: Number(student.querySelector('age').textContent),
//         prof: student.querySelector('prof').textContent,
//         lang: student.querySelector('name').getAttribute('lang')
//     }))
// }

// console.log(result)


// Пример с JSON

// const jsonString = 
//     `{
//         "list": [
//             {
//                 "name": "Petr",
//                 "age": "20", 
//                 "prof": "mechanic"
//             },
//             {
//                 "name": "Vova",
//                 "age": "60",
//                 "prof": "pilot"
//             }
//         ]
//     }`;

// const obj = JSON.parse(jsonString);
// const students = obj.list

// const result = {
//     list: students.map(student => ({
//         name: student.name,
//         age: Number(student.age),
//         prof: student.prof
//     }))
// }

// console.log(result)



// XHR

// const xhr = new XMLHttpRequest();

// xhr.onload = function () {
//     if (xhr.status === 200) {
//         const photos = JSON.parse(xhr.response);
//         console.log('Полученные фото', photos);
//         if (photos.length > 0) {
//             console.log('Первое фото', photos[0].title);
//             console.log('URL картинки', photos[0].thumbnailUrl)
//          }
//     } else {
//         console.log('Оишбка сервера:', xhr.status);
//     }
// }

// xhr.onerror = function () {
//     console.log('Проблему с сетью!')
// }

// xhr.open('GET', 'https://jsonplaceholder.typicode.com/photos?_limit=3', true);

// xhr.send()
// console.log('Запрос отправлен! Ждем ответа...')

// Пример с XHR

// const btn = document.getElementById('btn');
// const input = document.getElementById('input');
// const resultBlock = document.getElementById('resultBlock');

// btn.addEventListener('click', function() {
//     const num = Number(input.value);
//     console.log('Введено число:', num);

//     resultBlock.innerHTML = '';

//     if (num < 1 || num > 10) {
//         resultBlock.innerHTML = `<p class='error'>Ошибка! Введено число вне диапазона от 1 до 10!</p>`
//         return;
//     }

//     resultBlock.innerHTML = `<p>Загружаем ${num} фото...</p>`;
//     console.log('Число валидно, можно делать запрос!')
//     const xhr = new XMLHttpRequest();
//     xhr.onload = function () {
//         if (xhr.status === 200) {
//             const photos = JSON.parse(xhr.response);
//             console.log('Получены фото: ', photos);

//             resultBlock.innerHTML = ''
//             const imgContainer = document.createElement('div');
//             imgContainer.className = 'img-container';
//             photos.forEach(photo => {
//                 const img = document.createElement('img');
//                 img.src = photo.thumbnailUrl;
//                 img.alt = photo.title;
//                 imgContainer.appendChild(img)
//             });

//             resultBlock.appendChild(imgContainer);
//         } else {
//             resultBlock.innerHTML = `<p class='error'>Ошикба сервера: ${xhr.status}`;
//         };
//     };
//     xhr.onerror = function() {
//         resultBlock.innerHTML = `<p class='error'>Проблемы с соединением</p>`
//     }
//     const url = `https://jsonplaceholder.typicode.com/photos?_limit=${num}`;
//     xhr.open('GET', url, true)
//     xhr.send()
// })



// Пример с Promise


// const promise = new Promise((resolve, reject) => {
//     console.log('Начинаем выполнение!');

//     setTimeout(() => {
//         const success = false; 

//         if (success) {
//             resolve(console.log('Усепшно!'))
//         } else {
//             reject(console.log('пиздец... все пропало'))
//         }
//     }, 5000);
// });

// console.log('Промис создан, ждем результат...')

// Пример с Promise

// const promise = new Promise((resolve, reject) => {
//     console.log('Начинаем выполнение...');
//     const success = false;
//     setTimeout(() => {
//         if (success) {
//             resolve('Данные успешно загружены!');
//         } else {
//             reject('Что-то пошло не так...');
//         }
//     }, 3000)
// });

// promise
//     .then(result => console.log('УСПЕХ: ', result))
//     .catch(error => console.log('ОШИБКА: ', error))
//     .finally(() => console.log('Промис завершен!'))

// console.log('Этот текст выведется срзау, не ожидая окончания промиса!')

// Promise Chaining

// 1. Проверка доступности пиццерии
// function checkPizzeria() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const isOpen = Math.random() > 0.3; // 70% шанс что открыто
//             if (isOpen) {
//                 resolve("✅ Пиццерия открыта!");
//             } else {
//                 reject("❌ Пиццерия закрыта");
//             }
//         }, 1000);
//     });
// }

// // 2. Заказ пиццы
// function orderPizza(pizzeriaStatus) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log(pizzeriaStatus);
//             const success = Math.random() > 0.2; // 80% шанс успеха
//             if (success) {
//                 resolve("🍕 Пицца 'Маргарита' готовится!");
//             } else {
//                 reject("😞 Закончились ингредиенты");
//             }
//         }, 1000);
//     });
// }

// 3. Доставка
// function deliverPizza(orderStatus) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log(orderStatus);
//             const success = Math.random() > 0.1; // 90% шанс успеха
//             if (success) {
//                 resolve("🚗 Пицца доставлена! Приятного аппетита!");
//             } else {
//                 reject("📦 Курьер заблудился");
//             }
//         }, 1000);
//     });
// }


// checkPizzeria()
//     .then(resultTime => {
//         return orderPizza(resultTime);
//     })
//     .then(resultOrder => {
//         return deliverPizza(resultOrder);
//     })
//     .then(resultPizza => console.log(resultPizza))
//     .catch(error => console.log(error))

// Пример с async/await
    
// async function processOrder() {
//     try {
//         const pizzeriaStatus = await checkPizzeria();
//         const orderStatus = await orderPizza(pizzeriaStatus);
//         const deliverStatus = await deliverPizza(orderStatus);
//         console.log(deliverStatus)
//     }
//     catch (error){
//         console.log(error)
//     }
// }

// processOrder()


// Пример с Fetch



// const loadBtn = document.getElementById('loadBtn');
// const searchInput = document.getElementById('search');
// const resultDiv = document.getElementById('result');

// async function loadUsers() {
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users');
//         if(!response) {
//             throw new Error(`Ошибка HTTP: ${response.status}`);
//         }

//         const users = await response.json();
//         console.log('Получены пользователи: ', users)
        
//         resultDiv.innerHTML = `
//             <h2>Надйено пользователей: ${users.length}</h2>
//             <div class='users-container'>
//                 ${users.map(user => `
//                     <div class='users-card'>
//                         <h3>${user.name}</h3>
//                         <p>Email: ${user.email}</p>
//                         <p>Телефон: ${user.phone}</p>
//                         <p>Город: ${user.address.city}</p>
//                         <p>Компания: ${user.company.name}</p>
//                     </div>
//                 `).join('')}
//             </div>
//         `;

//         resultDiv.innerHTML = `<p>Загружено ${users.length} пользователей`;
//     } catch (error) {
//         resultDiv.innerHTML = `<p class='error'>${error.message}</p>`;
//     }
// }

// loadBtn.addEventListener('click', loadUsers)


// Практика



const loadBtn = document.getElementById('loadBtn');
const searchInput = document.getElementById('search');
const resultDiv = document.getElementById('result');

async function loadUsers(serchTerm = '') {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if(!response) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const users = await response.json();
        console.log('Получены пользователи: ', users)

        const filteredUsers = users.filter(user => user.name.toLowerCase().includes(serchTerm.toLowerCase()));

        console.log('Отфильтрованные пользователи: ', filteredUsers)
        
        resultDiv.innerHTML = `
            <h2>Надйено пользователей: ${users.length}</h2>
            <div class='users-container'>
                ${users.map(user => `
                    <div class='users-card'>
                        <h3>${user.name}</h3>
                        <p>Email: ${user.email}</p>
                        <p>Телефон: ${user.phone}</p>
                        <p>Город: ${user.address.city}</p>
                        <p>Компания: ${user.company.name}</p>
                    </div>
                `).join('')}
            </div>
        `;

        resultDiv.innerHTML = `<p>Загружено ${users.length} пользователей`;
    } catch (error) {
        resultDiv.innerHTML = `<p class='error'>${error.message}</p>`;
    }
}

loadBtn.addEventListener('click', loadUsers)