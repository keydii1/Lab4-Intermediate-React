# Section 2: useRef Hook - Answers

## 2.2 Conceptual Questions

### Q1: Two primary differences between useRef and useState

| Feature           | useState                            | useRef                                           |
| ----------------- | ----------------------------------- | ------------------------------------------------ |
| **Re-renders**    | Changing state triggers a re-render | Changing `.current` does NOT trigger a re-render |
| **Update timing** | Updates are asynchronous (batched)  | Updates are synchronous (immediate)              |

### Q2: Why useRef is correct for setInterval ID

When storing a `setInterval` ID:

- You need to access the ID later to call `clearInterval`
- You don't want to re-render when the ID is stored
- The ID isn't used for rendering the UI

If you used `useState`:

- Storing the ID would trigger an unnecessary re-render
- The re-render might even cause issues with the interval logic

```javascript
// Correct - useRef
const intervalRef = useRef(null);
intervalRef.current = setInterval(...);

// Inefficient - useState would re-render
const [intervalId, setIntervalId] = useState(null);
setIntervalId(setInterval(...)); // Causes unnecessary re-render
```

### Q3: Cardinal rule for useState vs useRef

> **If the data is used for rendering (displayed in JSX), use useState.** > **If the data is NOT used for rendering (internal reference), use useRef.**

Examples:

- User's name displayed on screen → `useState`
- Input field reference for focusing → `useRef`
- Timer ID for cleanup → `useRef`
- Form data shown in preview → `useState`
