# Section 1: useEffect Hook - Answers

## 1.1 Conceptual Questions

### Q1: Primary purpose of useEffect

`useEffect` is React's "escape hatch" for synchronizing a component with external systems (like APIs, DOM manipulation, timers, subscriptions). It's called an escape hatch because React is declarative and handles most UI updates automatically, but sometimes you need to step outside React's system to interact with non-React code.

### Q2: Lifecycle of an Effect (start/stop synchronizing)

- **Class components**: Think in terms of component lifecycle (mount → update → unmount)
- **Effects**: Think in terms of synchronization (start syncing → stop syncing)

An Effect is like telling React: "Start syncing with X" (setup) and "Stop syncing with X" (cleanup). This mental model works regardless of how many times the component renders.

### Q3: Why Strict Mode runs setup/cleanup twice

Strict Mode intentionally runs effects twice to expose bugs where:

- Cleanup is missing or incomplete
- The effect assumes it only runs once
- Resources aren't properly released

This helps catch memory leaks and stale closures early in development.

---

## 1.2 Dependency Arrays

### Scenario A: Fetch user data only once on mount

```javascript
useEffect(() => {
  fetchUserData();
}, []); // Empty array - runs only on mount
```

### Scenario B: Run logic on every re-render

```javascript
useEffect(() => {
  // This runs after every render
}); // No dependency array at all
```

Note: This is rarely the correct approach.

### Scenario C: Fetch new data when userId prop changes

```javascript
useEffect(() => {
  fetchUserData(userId);
}, [userId]); // Runs when userId changes
```
