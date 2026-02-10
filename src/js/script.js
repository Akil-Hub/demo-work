//
let studentId = document.getElementById("studentId");
let searchBrn = document.getElementById("searchBrn");

let studentName = document.getElementById("studentName");
let studentRoll = document.getElementById("studentRoll");
let studentAge = document.getElementById("studentAge");
let secondPage = document.getElementById("secondPage");
let screen1 = document.getElementById("screen1");
let backBtn = document.getElementById("backBtn");



const students = [
  {
    id: 1,
    name: "Faizul",
    roll: 12,
    age: 36,
    cgpa: 3.4,
  },
  {
    id: 2,
    name: "Tanvir",
    roll: 14,
    age: 26,
    cgpa: 3.8,
  },
  {
    id: 3,
    name: "Akil",
    roll: 22,
    age: 20,
    cgpa: 3.9,
  },
  {
    id: 4,
    name: "Istiakh",
    roll: 34,
    age: 20,
    cgpa: 3.9,
  },
  {
    id: 5,
    name: "Jobbar",
    roll: 12,
    age: 20,
    cgpa: 3.9,
  },
];

console.log(students);

if (searchBrn) {
  searchBrn.addEventListener("click", () => {
    if (studentId.value == 1) {
      studentName.innerText = `Student Name is : ${students[0].name}`;
      studentRoll.innerText = `Student Roll is : ${students[0].roll}`;
      studentAge.innerText = `Student Age is : ${students[0].age}`;

      screen1.style.display = "none";

      secondPage.style.display = "block";
    } else if (studentId.value == 2) {

      studentName.innerText = `Student Name is : ${students[1].name}`;
      studentRoll.innerText = `Student Roll is : ${students[1].roll}`;
      studentAge.innerText = `Student Age is : ${students[1].age}`;

      screen1.style.display = "none";

      secondPage.style.display = "block";


    } else if (studentId.value == 3) {
      studentName.innerText = `Student Name is : ${students[2].name}`;
      studentRoll.innerText = `Student Roll is : ${students[2].roll}`;
      studentAge.innerText = `Student Age is : ${students[2].age}`;

      screen1.style.display = "none";

      secondPage.style.display = "block";
    } else if (studentId.value == 4) {
      studentName.innerText = `Student Name is : ${students[3].name}`;
      studentRoll.innerText = `Student Roll is : ${students[3].roll}`;
      studentAge.innerText = `Student Age is : ${students[3].age}`;

      screen1.style.display = "none";

      secondPage.style.display = "block";
    } else if (studentId.value == 5) {
      studentName.innerText = `Student Name is : ${students[4].name}`;
      studentRoll.innerText = `Student Roll is : ${students[4].roll}`;
      studentAge.innerText = `Student Age is : ${students[4].age}`;

      screen1.style.display = "none";

      secondPage.style.display = "block";
      
    } else {
      console.log("enter valid input");
    }
  });
}


  
backBtn.addEventListener('click',()=>{
  secondPage.style.display = 'none'
  screen1.style.display = 'block'
})

  




// namta code starts from here

// fields for namta
let namtaCheck = document.getElementById("namtaCheck");
let field1 = document.getElementById("field1");
let field2 = document.getElementById("field2");
let field3 = document.getElementById("field3");
let field4 = document.getElementById("field4");
let field5 = document.getElementById("field5");
let field6 = document.getElementById("field6");
let field7 = document.getElementById("field7");
let field8 = document.getElementById("field8");
let field9 = document.getElementById("field9");
let field10 = document.getElementById("field10");

let namtaNumber = document.getElementById("namtaNumber");
let start = document.getElementById("start");
let namtaPage = document.getElementById("namtaPage");
let home = document.getElementById("home");



// namta check button

namtaCheck.addEventListener('click',()=>{

  namtaPage.style.display = 'block'

  screen1.style.display   = 'none'


})
// back to home
home.addEventListener('click',()=>{

  namtaPage.style.display = 'none'

  screen1.style.display   = 'block'


})

// namta code start

start.addEventListener("click", () => {
  console.log('first')
    
  let number = namtaNumber.value;



  field1.innerHTML = ` ${number} x 1  =  ${number * 1 }`

  field2.innerHTML = ` ${number} x 2  =  ${number * 2 }`


  field3.innerHTML = ` ${number} x 3  =  ${number * 3 }`

  field4.innerHTML = ` ${number} x 4  =  ${number * 4 }`


  field5.innerHTML = ` ${number} x 5  =  ${number * 5 }`

  field6.innerHTML = ` ${number} x 6  =  ${number * 6 }`


  field7.innerHTML = ` ${number} x 7  =  ${number * 7 }`

  field8.innerHTML = ` ${number} x 8  =  ${number * 8 }`


  field9.innerHTML = ` ${number} x 9 =  ${number * 9 }`

  field10.innerHTML = ` ${number} x 10  =  ${number * 10 }`

});
