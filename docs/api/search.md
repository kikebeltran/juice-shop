# Search Products Endpoint

**GET** `/search?q={term}`

Searches products by name.

## Parameters

- `q` (string, optional): Search term. Must match the pattern `^[\w\s-]{0,100}$`. Invalid values result in **400 Bad Request**.

## Responses

- `200 OK` – Returns a JSON object with matching products.
- `400 Bad Request` – Invalid search term.
- `500 Internal Server Error` – Unexpected server error.

## Example

```http
GET /search?q=phone
```

```json
{
  "data": [
    {
      "id": 1,
      "name": "Smartphone",
      "price": 299.99
    }
  ]
}
```
