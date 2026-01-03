# Quick Reference Guide

## Time & Space Complexity

### Common Complexities
- O(1): Constant - Hash map lookup
- O(log n): Logarithmic - Binary search
- O(n): Linear - Array iteration
- O(n log n): Linearithmic - Merge sort, heap sort
- O(n²): Quadratic - Nested loops, bubble sort
- O(2ⁿ): Exponential - Recursive Fibonacci
- O(n!): Factorial - Permutations

### Data Structure Operations

| Operation | Array | Linked List | Hash Map | BST |
|-----------|-------|-------------|----------|-----|
| Access | O(1) | O(n) | O(1) | O(log n) |
| Search | O(n) | O(n) | O(1) | O(log n) |
| Insert | O(n) | O(1) | O(1) | O(log n) |
| Delete | O(n) | O(1) | O(1) | O(log n) |

## Common Patterns

### Two Pointers
```javascript
let left = 0;
let right = array.length - 1;
while (left < right) {
  // process
  left++;
  right--;
}
```

### Sliding Window
```javascript
let left = 0;
for (let right = 0; right < array.length; right++) {
  // expand window
  while (/* condition */) {
    // shrink window
    left++;
  }
}
```

### Hash Map for Frequency
```javascript
const map = new Map();
for (let item of array) {
  map.set(item, (map.get(item) || 0) + 1);
}
```

## HTTP Status Codes

- **200**: OK
- **201**: Created
- **204**: No Content
- **400**: Bad Request
- **401**: Unauthorized
- **403**: Forbidden
- **404**: Not Found
- **409**: Conflict
- **429**: Too Many Requests
- **500**: Internal Server Error
- **502**: Bad Gateway
- **503**: Service Unavailable

## SQL Quick Reference

### Common Queries
```sql
-- Select with conditions
SELECT * FROM table WHERE condition;

-- Join
SELECT * FROM a JOIN b ON a.id = b.id;

-- Aggregate
SELECT column, COUNT(*) FROM table GROUP BY column;

-- Window functions
SELECT *, ROW_NUMBER() OVER (PARTITION BY col ORDER BY col2) FROM table;

-- Subquery
SELECT * FROM table WHERE id IN (SELECT id FROM other_table);
```

## React Hooks Cheat Sheet

```javascript
// State
const [state, setState] = useState(initialValue);

// Effect
useEffect(() => {
  // side effect
  return () => {
    // cleanup
  };
}, [dependencies]);

// Memoization
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
const memoizedCallback = useCallback(() => doSomething(a, b), [a, b]);

// Context
const value = useContext(MyContext);

// Reducer
const [state, dispatch] = useReducer(reducer, initialState);
```

## API Design Patterns

### RESTful Endpoints
```
GET    /resource          - List
GET    /resource/:id      - Get one
POST   /resource          - Create
PUT    /resource/:id      - Update
PATCH  /resource/:id      - Partial update
DELETE /resource/:id      - Delete
```

### Request/Response Format
```json
// Request
{
  "data": { ... },
  "meta": { ... }
}

// Response
{
  "success": true,
  "data": { ... },
  "error": null
}
```

## System Design Checklist

- [ ] Clarify requirements (scale, features)
- [ ] Estimate capacity (traffic, storage)
- [ ] High-level architecture
- [ ] API design
- [ ] Database schema
- [ ] Caching strategy
- [ ] Load balancing
- [ ] Security considerations
- [ ] Scalability bottlenecks
- [ ] Trade-offs discussion

## Common Interview Questions

### Behavioral (STAR Method)
- Situation
- Task
- Action
- Result

### Technical
- Explain your approach
- Time/space complexity
- Edge cases
- Optimization opportunities

## Problem-Solving Framework

1. **Understand**: Clarify requirements, ask questions
2. **Plan**: Discuss approach, consider edge cases
3. **Implement**: Write clean, readable code
4. **Test**: Walk through examples, check edge cases
5. **Optimize**: Discuss improvements, complexity

