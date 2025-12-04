import express from "express";
import fetch from "node-fetch";

const app = express();

// --- Wikibase API proxy ---
app.get("/w/api.php", async (req, res) => {
  const targetUrl = "https://snarc-llgc.wikibase.cloud/w/api.php?" +
                    new URLSearchParams(req.query);
  const r = await fetch(targetUrl);
  res.set("Access-Control-Allow-Origin", "*");
  res.type("application/json");
  r.body.pipe(res);
});

// --- SPARQL endpoint proxy (/query/sparql) ---
app.get("/query/sparql", async (req, res) => {
  const targetUrl = "https://snarc-llgc.wikibase.cloud/query/sparql?" +
                    new URLSearchParams(req.query);

  const r = await fetch(targetUrl);

  res.set("Access-Control-Allow-Origin", "*");
  res.type("application/sparql-results+json");

  r.body.pipe(res);
});

// --- SPARQL endpoint proxy (/query) ---
app.get("/query", async (req, res) => {
  const targetUrl = "https://snarc-llgc.wikibase.cloud/query/sparql?" +
                    new URLSearchParams(req.query);

  const r = await fetch(targetUrl);

  res.set("Access-Control-Allow-Origin", "*");
  res.type("application/sparql-results+json");

  r.body.pipe(res);
});


const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Proxy running on port ${port}`));

