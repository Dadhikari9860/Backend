const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");

const express = require("express");
const path = require("path");
const app = express();
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
const connection = mysql.createConnection({
  host: "localhost",
  user: "dinesh",
  password: "Root@1234",
  database: "delta_app",
});

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};

let q = "INSERT INTO user (id,username,email,password) VALUES ?";
// let data=[];
// for(let i=0;i<=100;i++){
// data.push( getRandomUser())
// }

// try {
//   connection.query(q,[data], (err, result) => {
//     if (err) throw err;
//     console.log(result);
//   });
// } catch (error) {
//   console.log(error);
// }

// connection.end();

//home Route
app.get("/", (req, res) => {
  let q = "SELECT count(*) FROM user";
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let count = result[0]["count(*)"];
      res.render("home.ejs", { count });
    });
  } catch (error) {
    console.log(error);
    res.send("some error in database");
  }
});

//show Route

app.get("/user", (req, res) => {
  let q = "SELECT * FROM user";

  try {
    connection.query(q, (err, users) => {
      if (err) throw err;
      // console.log(result);
      res.render("showusers.ejs", { users });
    });
  } catch (error) {
    console.log(error);
    res.send("some error in database");
  }
});

//EDit route
app.get("/user/:id/edit", (req, res) => {
  let { id } = req.params;
  let q = `SELECT * FROM user WHERE id='${id}'`;

  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      // console.log(result);
      let user = result[0];
      res.render("edit.ejs", { user });
    });
  } catch (error) {
    console.log(error);
    res.send("some error in database");
  }
});

//update route
app.patch("/user/:id", (req, res) => {
  let { id } = req.params;
  let { password: formPass, username: newUsername } = req.body;

  let q = `SELECT * FROM user WHERE id=?`;
  connection.query(q, [id], (err, result) => {
    if (err) throw err;

    if (result.length === 0) return res.send("User not found");
    let user = result[0];

    if (formPass !== user.password) {
      return res.send("Wrong Password");
    }

    let q2 = "UPDATE user SET username = ? WHERE id = ?";
    connection.query(q2, [newUsername, id], (err, result) => {
      if (err) throw err;
      res.send("Updated successfully");
    });
  });
});


app.listen("8989", () => {
  console.log("app is running...");
});
// console.log(getRandomUser());
