// Дан массив книг
const bookss = [
  { id: 1, title: "JavaScript", author: "Иванов", year: 2020, rating: 4.5 },
  { id: 2, title: "React", author: "Петров", year: 2021, rating: 4.7 },
  { id: 3, title: "JavaScript", author: "Сидоров", year: 2019, rating: 4.3 },
  { id: 4, title: "Vue", author: "Иванов", year: 2022, rating: 4.8 }
];
// 8. Проверить, есть ли книга автора "Петров"
// 9. Отсортировать книги по году выпуска (по возрастанию)
// 3. Получить массив объектов формата {title, year}
// 11 Сгруппировать книги по названию {
  // JavaScript: [ {...}, {...} ],
  // React: [ {...} ],
  // Vue: [ {...} ]
// }
// 14. {
  //'2025-01-01': { total: 300, avg: 150 },
  //'2025-01-02': { total: 50, avg: 50 }
//} Map(2) {
  //'Alice' => Map(1) {
  //  'Food' => 2
  //},
  //'Bob' => Map(2) {
  //  'Food' => 1,
  //  'Clothes' => 1
  //}
//}
// 19. Найти самую старую книгу и самую новую книгу



products = [
  { id: 1, price: 100 },
  { id: 2, price: 200 }
];

const result = products
.find(product => product.id === 2).map(product => product.price - (0.2 * product.price))
console.log(result)