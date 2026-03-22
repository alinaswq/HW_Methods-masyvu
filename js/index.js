// Завдання 1
const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax'];

// Через for
let string = '';
for (let i = 0; i < friends.length; i++) {
  string += friends[i];
  if (i < friends.length - 1) {
    string += ','; 
  }
}
console.log('Через for:', string); 

// Через join()
const stringJoin = friends.join(',');
console.log('Через join():', stringJoin);

// Завдання 2
const cards = [
  'Карточка-1',
  'Карточка-2',
  'Карточка-3',
  'Карточка-4',
  'Карточка-5',
];

// Завдання 3
/*
*Видалення (по індексу), метод indexOf()
*/
const cardToRemove = 'Карточка-3';
const indexToRemove = cards.indexOf(cardToRemove);

if (indexToRemove !== -1) {
  cards.splice(indexToRemove, 1); 
}

console.log('Після видалення:', cards);

// Завдання 4
/*
*Додавання (по індексу)
*/
const cardToInsert = 'Карточка-6';
const indexToInsert = 2; 

cards.splice(indexToInsert, 0, cardToInsert); 
console.log('Після додавання:', cards);

// Завдання 5
/*
*Оновлення (по індексу)
*/
const cardToUpdate = 'Карточка-4';
const indexToUpdate = cards.indexOf(cardToUpdate);

if (indexToUpdate !== -1) {
  cards[indexToUpdate] = 'Оновлена карточка-4';
}

console.log('Після оновлення:', cards);
// ["Карточка-1", "Карточка-2", "Карточка-6", "Оновлена карточка-4", "Карточка-5"]