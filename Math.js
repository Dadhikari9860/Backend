const fruit = require("./fruits");
const figlet = require("figlet");
console.log(fruit);

figlet("Dinesh Ahikari", function (err, data) {
  if (err) {
    console.log("something went");
    console.dir(err);
    return;
  }

  console.log(data);
});
