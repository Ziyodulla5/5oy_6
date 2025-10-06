// const fruits = ['apple', 'banana', 'cherry'];
// console.log(`Orginal ` , fruits);


// const result = fruits.push("Bobur")
// push array oxiriga yangi element qo'shadi va yangi array uzunligini qaytaradi


// const result = fruits.unshift("fotima")
// unshift array boshiga yangi element qo'shadi va yangi array uzunligini qaytaradi

// const result = fruits.pop()
// pop array oxiridan bitta elementni o'chiradi va o'chirilgan elementni qaytaradi

// const result = fruits.shift()
// shift array boshidan bitta elementni o'chiradi va o'chirilgan elementni qaytaradi

// const result = fruits.splice(1,2,"Bobur","Fotima")
// splice array ichidan elementlarni o'chiradi va o'chirilgan elementlarni qaytaradi
// birinchi parametr - boshlanish indeksi
// ikkinchi parametr - nechta element o'chirilishi kerak
// keyingi parametrlar - yangi elementlar qo'shiladi

// console.log(fruits);

const ismlar = ['Ali', 'Vali', 'Guli', 'Olim'];


const userName = prompt("Ismingiz nima?");

const answer = +prompt("1) Element boshida qo'shish\n2) Element oxiridan qoshish  \nTanlovingizni kiriting:");

if(answer === 1){
    ismlar.unshift(userName) 
    console.log(ismlar);
   
}else if(answer === 2){
    ismlar.push(userName)
    console.log(ismlar);
}

