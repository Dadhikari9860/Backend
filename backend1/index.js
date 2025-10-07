const express = require("express");
const app = express();
let port = 3000;

// app.use((req,res)=>{
//     // console.log("request received");
//  res.send("<h1>fruits</h1><ul><li>apple</li><li>orange</li></ul>")

// })

app.get("/", (req, res) => {
  return res.send("<h1>dinesh dada </h1>");
});

app.get("/:username/:id",(req,res)=>{
    // console.log(req.params);
    let {username,id}=req.params;

    res.send(`welcome to the page of @${username}`)


})

app.all(/.*/, (req, res) => {
  res.send("<h1>this page was not found!</h1>");
});

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
