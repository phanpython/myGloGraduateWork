import express from "express";
import cors from "cors";
import fs from "node:fs/promises";
import path from "node:path";

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "https://phanpython.github.io",
    methods: ["POST", "OPTIONS"],
  }),
);

const ORDERS_FILE = path.join(process.cwd(), "orders.json");

const readOrders = async () => {
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf-8");
    return JSON.parse(raw) || [];
  } catch {
    return [];
  }
};

app.post("/form", async (req, res) => {
  const input = req.body;

  if (!input || typeof input !== "object") {
    return res
      .status(400)
      .json({ status: "error", message: "Некорректный JSON" });
  }

  try {
    const orders = await readOrders();
    orders.push({
      id: crypto.randomUUID(),
      data: input,
      timestamp: new Date().toLocaleString("sv-SE", {
        timeZone: "Europe/Moscow",
      }),
    });
    await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2));

    res.json({ status: "success", message: "Заявка принята", data: input });
  } catch (e) {
    console.error(e);
    res
      .status(500)
      .json({ status: "error", message: "Ошибка сохранения заявки" });
  }
});

const port = process.env.PORT || 3002;
app.listen(port, () => console.log(`Server on :${port}`));
