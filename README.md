# Fluxxy Quotes API

Daily Latin quotes API — konsistensi global berbasis tanggal UTC.

## Endpoint

### `GET /api/quotes/today`

Mengembalikan quote untuk hari ini (UTC). Semua user di dunia mendapat quote yang sama untuk tanggal yang sama.

**Response 200:**
```json
{
  "date": "2026-12-25",
  "id": 63,
  "quotes": "Gutta cavat lapidem",
  "translate": {
    "en": "A drop of water hollows out the stone",
    "id": "Tetesan air melubangi batu"
  },
  "author": "Ovid",
  "era": "Roman Empire (8 M)",
  "sejarah": "Berasal dari Epistulae ex Ponto...",
  "powered_by": "Fluxxy - Dev"
}