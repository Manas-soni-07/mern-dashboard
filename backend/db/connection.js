const mongoose = require("mongoose");
const db =
  "mongodb+srv://employeDash:employeDash@cluster0.2daqdsk.mongodb.net/";

mongoose
  .connect(db, {})
  .then(() => {
    console.log("mongoose connect");
  })
  .catch((err) => {
    console.log(err);
  });
