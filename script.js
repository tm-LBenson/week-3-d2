"use strict";

function makeUser(name, score) {
  // factory function
  return { userName: name, userScore: score };
}

// function MakeUser(name, score){
//   this.userName = name;
//   this.userScore = score;
// }

const user1 = makeUser("Lewis", 15);

const user2 = makeUser("Bob", 22);

// const user3 = makeUser(prompt("What is your name?"), 33)

console.log(user1);
console.log(user2);
// console.log(user3)
console.log("Banana");

// const user4 = new MakeUser("Fred", 23)

const user6 = {
  userName: "George",
  userScore: 22,
  talk: function () {
    console.log("Hi my name is " + this.userName);
  },
};
const user7 = {
  userName: "Fred",
  userScore: 22,
  talk: () => {
    console.log("Hi my name is " + this.userName);
  },
};

const user8 = {
  userName: "Ron",
  userScore: 22,
  talk() {
    console.log("Hi my name is " + this.userName);
  },
};

function getData() {
  console.log("Getting data....");
}

const alsoGetData = function () {
  console.log("Hey!");
};

const getDataAgain = () => {
  console.log("Hey!");
};

const jsonExample = {
  color: "red",
  priceNumber: 100,
};

const jsonExample2 = '{"color": "red" "priceNumber": 100, "thisOne": true}';

try {
  const objectJson = JSON.parse(jsonExample2);
  console.log(objectJson);
} catch (error) {
  console.log("HIIII", error);
}

// const jsonStringed = JSON.stringify(jsonExample)
