import express from "express";

const app = express();
const PORT = 3000;

app.get("/profiles", (req, res) => {
  return res.status(200).json({
    data: {
      name: "john",
      age: 20,
    },
  });
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:3000");
});
