# Section 4: Architecting Forms - Answers

## 4.2 Conceptual Questions

### Q1: Single source of truth in Controlled Component

**React state** is the single source of truth. The input's value is always derived from state, and any change goes through `setState`.

### Q2: Single source of truth in Uncontrolled Component

**The DOM itself** is the single source of truth. React doesn't control the input's value; it lives in the DOM and is accessed via `ref.current.value`.

### Q3: Modern way to get values from Uncontrolled form

The modern, preferred way is using **FormData API**:

```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData);
  console.log(data); // { email: '...', password: '...' }
};
```

This is cleaner than using multiple `useRef` hooks.

### Q4: Pros and Cons of Controlled Components

| Pros                                                             | Cons                                                                                                |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **Instant validation**: Can validate on every keystroke          | **More boilerplate**: Requires state and handlers for each input                                    |
| **Conditional rendering**: Can show/hide elements based on input | **Performance**: Re-renders on every keystroke (usually fine, but can be an issue with large forms) |
| **Dynamic inputs**: Easy to modify input value programmatically  |                                                                                                     |
| **Single source of truth**: State is always in sync with UI      |                                                                                                     |
