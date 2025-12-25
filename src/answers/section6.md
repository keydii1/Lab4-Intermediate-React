# Section 6: Context API - Answers

## 6.1 Conceptual Questions

### Q1: What is "prop drilling" and why is it a problem?

**Prop drilling** is when you pass props through multiple levels of components that don't need them, just to get data to a deeply nested child.

**Example of prop drilling:**

```
App (has user data)
  → Header (passes user to Navbar)
    → Navbar (passes user to UserMenu)
      → UserMenu (actually uses user)
```

**Problems:**

1. **Verbose code**: Every intermediate component must accept and pass the prop
2. **Tight coupling**: Changing the prop affects all components in the chain
3. **Maintenance burden**: Adding a new prop requires editing many files
4. **Reduced reusability**: Components become tied to specific prop structures

### Q2: When is Context a poor choice?

Context is a **poor choice for frequently changing state** like:

- Form input values (onChange fires rapidly)
- Animation values
- Mouse position tracking
- Real-time data that updates every second

**Why?**
When context value changes, **all components that consume that context re-render**, even if they only use a small part of the context. This can cause performance issues.

**Better alternatives for frequent updates:**

- Keep state local to where it's needed
- Use state management libraries (Redux, Zustand) with selectors
- Split context into multiple smaller contexts
- Use `useMemo` and `React.memo` strategically
