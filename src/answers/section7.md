# Section 7: Custom Hooks - Answers

## 7.1 Conceptual Questions

### Q1: Two mandatory naming conventions for custom hooks

1. **Must start with `use`**: The function name must begin with lowercase `use` (e.g., `useLocalStorage`, `useFetch`, `useAuth`)

2. **Must follow Hook rules**: Custom hooks must follow all Rules of Hooks:
   - Only call hooks at the top level (not in loops, conditions, or nested functions)
   - Only call hooks from React functions (components or other hooks)

**Why the `use` prefix?**

- React's linter uses this convention to check for Hook rules violations
- It immediately signals that the function follows Hook semantics
- It makes code more readable and self-documenting

### Q2: Custom hooks share logic, NOT state

**Key insight**: If two components call the same custom hook, they get **separate, independent state**.

```javascript
// In useCounter.js
function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  return { count, increment: () => setCount((c) => c + 1) };
}

// In ComponentA
const { count } = useCounter(0); // count is independent

// In ComponentB
const { count } = useCounter(0); // This is a DIFFERENT count!
```

**What IS shared:**

- The **logic** (the code inside the hook)
- The **behavior** (how state is managed)

**What is NOT shared:**

- The **actual state values**
- The **state instances**

Each component calling the hook gets its own "copy" of the state. To share state between components, you need Context or a state management library.
