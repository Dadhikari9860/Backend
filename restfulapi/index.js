const express = require("express");
const app = express();
let methodOverride=require('method-override');
app.use(methodOverride("_method"));

const path = require("path");

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

const { v4: uuidv4 } = require("uuid");

const port = 8001;
let posts = [
  {
    id: uuidv4(),
    username: "dinesh",
    content: "I love coding",
  },

  {
    id: uuidv4(),
    username: "helloworl",
    content: "Hard work is important to achieve success",
  },
  {
    id: uuidv4(),
    username: "chature",
    content: "I have brain",
  },
];

app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newConent = req.body.content;
  let post = posts.find((p) => id === p.id);

  post.content = newConent;
  res.redirect('/posts')
});

app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  console.log(post);
  res.render("edit.ejs", { post });
});

app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  let id = uuidv4();
  posts.push({ username, content, id });

  //redirect to this URL
  res.status(302).redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  const { id } = req.params;

  let post = posts.find((p) => id === p.id);
  console.log(post);

  res.render("show.ejs", { post });
});

app.delete("/post/:id",(req,res)=>{
  let {id}=req.params;
posts=posts.filter((p)=>p.id!==id);
  res.redirect("/posts");







  
})

app.listen(port, () => {
  console.log(`listening to port : ${port}`);
});
