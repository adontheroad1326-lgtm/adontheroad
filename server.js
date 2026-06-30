const express = require("express");
const cors = require("cors");
require("dotenv").config();

const formsRoutes =
  require("./routes/forms");

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(
  "/api",
  formsRoutes
);

app.listen(5000, () => {

  console.log(
    "AOTR Backend Running"
  );

});