const express = require("express");
const fetch = require("node-fetch");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("CoolShirtz scraper running");
});

app.get("/scrape", async (req, res) => {
  const productUrl = req.query.url;
  if (!productUrl) return res.json({ error: "Missing url" });

  try {
    const response = await fetch(productUrl);
    const html = await response.text();

    // Extract price <span>€xx,xx</span>
    const priceRegex = /product-price__price[^>]*><span>(.*?)<\/span>/;
    const priceMatch = html.match(priceRegex);
    const price = priceMatch ? priceMatch[1] : null;

    res.setHeader("Access-Control-Allow-Origin", "*");

    res.json({
      price: price || "Unknown"
    });

  } catch (err) {
    res.json({ error: "Failed to fetch product" });
  }
});

app.listen(PORT, () => console.log("Scraper running on port", PORT));
