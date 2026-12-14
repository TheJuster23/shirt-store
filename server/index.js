import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const tshirts = [
  { id: 1, name: "Classic Fit Tee", price: 599, category: "men", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80&auto=format&fit=crop" },
  { id: 2, name: "Minimal Logo Tee", price: 649, category: "men", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80&auto=format&fit=crop" },
  { id: 3, name: "Everyday Crew", price: 599, category: "women", image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&q=80&auto=format&fit=crop" },
  { id: 4, name: "Slim Fit Tee", price: 649, category: "women", image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800&q=80&auto=format&fit=crop" }
];

app.get("/api/tshirts", (req, res) => {
  const { category } = req.query;
  if (category && (category === "men" || category === "women")) {
    return res.json(tshirts.filter((t) => t.category === category));
  }
  res.json(tshirts);
});

app.get("/api/tshirts/:id", (req, res) => {
  const item = tshirts.find((t) => t.id === Number(req.params.id));
  if (!item) return res.status(404).json({ message: "Not found" });
  res.json(item);
});

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "T-Shirt Store API" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
