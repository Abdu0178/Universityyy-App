import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Universityy API жұмыс істеп тұр!"
  });
});

app.get("/api/courses", (req, res) => {
  res.json([
    { id: 1, name: "Информатика", credits: 5 },
    { id: 2, name: "Математика", credits: 4 },
    { id: 3, name: "Жасанды интеллект", credits: 5 },
    { id: 4, name: "Цифрлық маркетинг", credits: 4 },
    { id: 5, name: "Физика", credits: 3 }
  ]);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Universityy API: http://localhost:${PORT}`);
});