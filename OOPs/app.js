// let arr = [1, 2, 3];
// arr1.sayHello = () => {
//   console.log("hello dinesh");
// };

// function PersonMaker(name,age){
//     const person={
//         name:name,
//         age:age,
//         talk(){
//           console.log("hello my name is ")
//         },
//     };
//     return person;
// }

//constructor- ooesn't return anything & start with capital
// function Person(name,age){
//     this.name=name;
//     this.age=age;

//     };

//     Person.prototype.talk=function(){
//         console.log(`my name is ${this.name}`)
//     }

//     let p1 =new Person("dinesh",15);

//         let p2 =new Person("chature",15);

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  talk() {
    console.log(`Hi , my name is ${this.name}`);
  }
}

let p1 = new Person("dinesh", 15);

let p2 = new Person("chature", 15);
