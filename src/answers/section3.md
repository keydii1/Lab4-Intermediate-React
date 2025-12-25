# Section 3: Data Fetching Strategies - Answers

## 3.1 Conceptual Questions

### Q1: Two key differences between fetch and axios

| Feature            | fetch API                                       | axios                                              |
| ------------------ | ----------------------------------------------- | -------------------------------------------------- |
| **JSON Parsing**   | Must manually call `response.json()`            | Automatically parses JSON response                 |
| **Error Handling** | Only rejects on network errors, NOT HTTP errors | Rejects on both network AND HTTP errors (4xx, 5xx) |

### Q2: How to check for HTTP errors with fetch

With `fetch`, a 404 or 500 error does **not** trigger the `.catch()` block. You must manually check the `response.ok` property:

```javascript
fetch("/api/data")
  .then((response) => {
    // response.ok is false for 4xx and 5xx status codes
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => console.log(data))
  .catch((error) => console.error(error)); // Now catches HTTP errors too
```

Or with async/await:

```javascript
const response = await fetch("/api/data");
if (!response.ok) {
  throw new Error(`HTTP Error: ${response.status}`);
}
const data = await response.json();
```
