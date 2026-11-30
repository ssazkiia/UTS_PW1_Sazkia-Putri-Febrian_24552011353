const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

// Data dummy (sama dengan frontend/js/data.js)
let artists = [
  { id: 1, name: "BTS", label: "BIGHIT MUSIC", debut: 2013, description: "Grup 7 member yang mendunia." },
  { id: 2, name: "SEVENTEEN", label: "PLEDIS Entertainment", debut: 2015, description: "Grup 13 member." },
  { id: 3, name: "TXT", label: "BIGHIT MUSIC", debut: 2019, description: "Grup 5 member." },
  { id: 4, name: "ENHYPEN", label: "BELIFT LAB", debut: 2020, description: "Grup 7 member." },
  { id: 5, name: "LE SSERAFIM", label: "SOURCE MUSIC", debut: 2022, description: "Grup 5 member." },
  { id: 6, name: "ILLIT", label: "BELIFT LAB", debut: 2024, description: "Grup 5 member." }
];
let nextId = 7;

// READ semua
app.get("/api/artists", (req, res) => res.json(artists));

// READ satu
app.get("/api/artists/:id", (req, res) => {
  const a = artists.find(x => x.id === Number(req.params.id));
  if (!a) return res.status(404).json({ message: "Artis tidak ditemukan" });
  res.json(a);
});

// CREATE
app.post("/api/artists", (req, res) => {
  const { name, label, debut, description } = req.body;
  if (!name || !label || !debut) {
    return res.status(400).json({ message: "name, label, dan debut wajib diisi" });
  }
  const newArtist = { id: nextId++, name, label, debut, description: description || "" };
  artists.push(newArtist);
  res.status(201).json(newArtist);
});

// UPDATE
app.put("/api/artists/:id", (req, res) => {
  const a = artists.find(x => x.id === Number(req.params.id));
  if (!a) return res.status(404).json({ message: "Artis tidak ditemukan" });
  const { name, label, debut, description } = req.body;
  a.name = name ?? a.name;
  a.label = label ?? a.label;
  a.debut = debut ?? a.debut;
  a.description = description ?? a.description;
  res.json(a);
});

// DELETE
app.delete("/api/artists/:id", (req, res) => {
  const i = artists.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: "Artis tidak ditemukan" });
  const [removed] = artists.splice(i, 1);
  res.json({ message: "Berhasil dihapus", data: removed });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`API jalan di http://localhost:${PORT}`));
