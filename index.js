import express from "express";

const app = express();
const PORT = 4000;
app.use(express.json());

let teaData = [];
let nextID = 1;

// add a new tea
app.post("/teas", (req, res) => {
  const { name, price } = req.body;
  const newTea = { id: nextID++, name, price };
  teaData.push(newTea);
  res.status(201).send(newTea);
});

// route all tea
app.get("/teas", (req, res) => {
  res.status(200).send(teaData);
});

// get a tea with id
app.get("/teas/:id", (req, res) => {
  const tea = teaData.find((tea) => tea.id === parseInt(req.params.id));

  if (!tea) {
    return res.status(404).send("TEA not found");
  }

  res.status(200).send(tea);
});

// update tea

app.put("/teas/:id", (req, res) => {
  const tea = teaData.find((tea) => tea.id === parseInt(req.params.id));

  if (!tea) {
    return res.status(404).send("TEA not found");
  }

  const { name, price } = req.body;
  tea.name = name;
  tea.price = price;
  res.send(200).send(tea);
});

// delete tea

app.delete("/teas/:id", (req, res) => {
  console.log("Deleted");
  console.log(req.params.id);
  const index = teaData.findIndex((tea) => tea.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).send("tea not found");
  }

  teaData.splice(index, 1);
  return res.status(200).send("deleted");
});

// server listening
app.listen(PORT, () => {
  console.log(`Server is running at port : ${PORT}...`);
});
