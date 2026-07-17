//Assignment (1)
//-------------------------------------------------------------------------------
// (1)
/*
function convert(str){
    Number(str);
    return str +7;
}
console.log(convert(125));
*/
//------------------------------------------------------------------------------
// (2)
/*
function falsy(num) {
  if (
    num === 0 ||
    num === 0n ||
    num === false ||
    num === null ||
    num === undefined ||
    num === "" ||
    num === NaN
  ) {
    return "invalid";
  } else return"valid";
}
console.log(falsy(NaN));

*/
//-------------------------------------------------------------------------------
// (3)
/*
for (let i = 0; i < 10; i++) {
  if (i % 2 == 0) {
    continue;
  } else console.log(i);
}
  */
//-------------------------------------------------------------------------------
//  (4) filter
/*
arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let even = arr.filter((Element) => Element % 2 == 0);
console.log(even);
*/
//-------------------------------------------------------------------------------
//  (5)
/*
let arr1 = [1,2,5]
let arr2 = [6,7,8,9]
let result = [...arr1 , ...arr2]
console.log(result);
*/
//-------------------------------------------------------------------------------
//  (6)
/*
let day = 8;
switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");

    break;
  case 6:
    console.log("friday");
    break;
  case 7:
    console.log("Saturday");
    break;
  default:
    console.log("Invalid day");
}
*/
//-------------------------------------------------------------------------------
//  (7)
/*
let arr = ["mo","ali", "ahmed","sa","hi"]
let result = arr.map(Element => Element.length);
console.log(result);
*/
//-------------------------------------------------------------------------------
//  (8)
/*
function Div(num){
  if(num % 3== 0 && num % 5 == 0){
    console.log("divisible by both");
    
  }else console.log("not divisible");
}
Div(14);
*/
//-------------------------------------------------------------------------------
//  (9)
/*
const squer = (num) =>{
  return num * num ;
}
console.log(squer(7));
*/
//-------------------------------------------------------------------------------
// (10)
/*
const person = { name: "John", age: 25 };
function Format(person) {
  const {name , age} = person;
  return `${name} is ${age} years old` ;
}
let res = Format(person);
console.log(res);
*/
//-------------------------------------------------------------------------------
// (11)
/*
function sum(...numbers){
  let total = 0;

  for (let num of numbers) {
    total += num;
  }
  return total;
}
console.log(sum(2,4,10));
*/
//-------------------------------------------------------------------------------
// (12)
/*
function getMessage() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}

getMessage().then((message) => {
  console.log(message);
});
*/
//-------------------------------------------------------------------------------
// (13)
/*
function findLargest(arr) {
  let largest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }

  return largest;
}

console.log(findLargest([1, 5, 2, 8, 5]));
*/
//-------------------------------------------------------------------------------
// (14)
/*
function getKeys(obj) {
  return Object.keys(obj);
}

const person = {
  name: "John",
  age: 25,
  country: "USA",
  car : "BMW"
};

console.log(getKeys(person));
*/
//-------------------------------------------------------------------------------
// (15)
/*
function splitWords(str) {
  return str.split(" ");
}

console.log(splitWords("The quick brown fox"));
*/
//-------------------------------------------------------------------------------

// Part 2: Essay Questions

//(1)What is the difference between forEach and for...of? When would you use each? 

//forEach() هي function خاصة بالمصفوفات تُستخدم لتنفيذ عملية على كل عنصر، لكنها لا تسمح باستخدام break أو continue.
//أما for...of فهي loop تُستخدم للتكرار على العناصر القابلة للتكرار، وتسمح بالتحكم الكامل في الحلقة باستخدام break وcontinue.

//-------------------------------------------------------------------------------


// (2)What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.
// Temporal Dead Zone 
// أو المنطقة الزمنية الميتة هي الفترة بين
/*
بداية الـ Scope.
والسطر الذي يتم فيه إعلان المتغير بـ let أو const.
خلال هذه الفترة المتغير موجود، لكن لا يمكنك الوصول إليه
/*
// Hoisting هو سلوك في JavaScript يجعل التصريحات (Declarations) تُرفع إلى أعلى النطاق (Scope) قبل تنفيذ الكود.
/*
لكن المهم أن تعرف أن الذي يُرفع هو التصريح، وليس بالضرورة القيمه.
*/
//-------------------------------------------------------------------------------


// (3)What are the main differences between == and ===?
/*
== هو Loose Equality، يقارن القيم بعد إجراء تحويل تلقائي للأنواع (Type Coercion) إذا لزم الأمر.
أما === فهو Strict Equality، ويقارن كلًا من القيمة والنوع دون أي تحويل. لذلك يُنصح باستخدام === في
 معظم الحالات لأنه أكثر وضوحًا ويقلل من الأخطاء.
*/



//-------------------------------------------------------------------------------


// (4)Explain how try-catch works and why it is important in async operations.
/*
try...catch هو أسلوب لمعالجة الأخطاء في JavaScript. يوضع الكود الذي قد يسبب خطأ داخل try،
 وإذا حدث خطأ ينتقل التنفيذ إلى catch بدلاً من توقف البرنامج.
يكون مهمًا بشكل
 خاص مع العمليات غير المتزامنة (async/await) مثل طلبات API أو قراءة الملفات، لأن هذه العمليات
 قد تفشل 
بسبب مشاكل
 في الشبكة
 أو الخادم.
 باستخدام try...catch يمكن التعامل مع الخطأ بطريقة آمنة، مثل عرض رسالة للمستخدم أو تنفيذ منطق بديل،
 بدلًا من تعطل التطبيق.
*/
//-------------------------------------------------------------------------------
// (5)
/* 
Type Conversion: أنت تقوم بتحويل نوع البيانات بشكل صريح (Explicitly).

let str = "123";

let num = Number(str);

console.log(num);
console.log(typeof num);

Type Coercion: JavaScript تقوم بتحويل نوع البيانات تلقائيًا (Implicitly).

console.log("5" - 2);


*/
