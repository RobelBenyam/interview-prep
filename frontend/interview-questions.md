# Frontend Interview Questions

## JavaScript Basics

### 1. What is a Closure?
**Simple answer:** A function that remembers variables from where it was created.

**Like a backpack:**
- You pack things in one place
- Carry them with you
- Still have access to them later

**Example:**
```javascript
function createCounter() {
  let count = 0; // This variable is "packed"
  
  return function() {
    count++; // Still remembers count!
    return count;
  };
}

const counter = createCounter();
counter(); // 1
counter(); // 2
counter(); // 3
```

**Why useful:**
- Create private variables
- Remember data for later use

### 2. var vs let vs const
**var (Old way - don't use):**
- Works everywhere in function
- Can be confusing
- Avoid in new code

**let (Use when value changes):**
- Only works in block `{}`
- Can change value
- Example: `let count = 0; count = 1;`

**const (Use by default):**
- Only works in block `{}`
- Can't change value
- Example: `const name = "John";`
- But objects can be modified: `const person = {}; person.name = "Jane";` ✅

**Simple rule:**
- Use `const` for everything
- Use `let` only when you need to change the value

### 3. What is `this`?
**Simple answer:** Refers to the object that owns the function.

**Like saying "me" or "my":**
- In a method: `this` = the object
- In regular function: `this` = window (browser) or undefined (strict mode)
- In arrow function: `this` = from parent scope

**Example:**
```javascript
const person = {
  name: "John",
  sayHi() {
    console.log(this.name); // "John" - this = person
  }
};
```

**Key point:**
- `this` changes based on how function is called
- Arrow functions keep `this` from parent

### 4. What is Event Delegation?
**Simple answer:** Put one listener on parent, handle all children.

**Like a receptionist:**
- Instead of every employee having a phone
- One receptionist answers all calls
- Routes to right person

**Example:**
```javascript
// Instead of listener on each button
// One listener on parent
parent.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    // Handle button click
  }
});
```

**Why use it:**
- Works for new buttons added later
- Less memory (one listener vs many)
- Simpler code

### 5. What is the Event Loop?
**Simple answer:** How JavaScript handles multiple things even though it does one thing at a time.

**Like a restaurant:**
- One chef (JavaScript can only do one thing)
- Takes orders (synchronous code runs first)
- Puts things in oven (async operations wait)
- When oven beeps (async done), chef handles it
- Chef never stops (feels fast and responsive)

**Key point:**
- JavaScript is single-threaded (one thing at a time)
- But feels fast because async operations don't block
- Event loop manages when to run async code

## React

### 6. What are React Hooks?
**Simple answer:** Functions that let you use state and features in functional components.

**Common hooks:**

**useState:**
- Store data that can change
- Example: `const [count, setCount] = useState(0);`

**useEffect:**
- Do something after render
- Example: Fetch data, update document title
- Runs when component mounts or dependencies change

**useContext:**
- Access shared data
- Like global variables for components

**useMemo:**
- Remember expensive calculations
- Only recalculate when needed

**useCallback:**
- Remember functions
- Prevents unnecessary re-renders

### 7. Controlled vs Uncontrolled Components
**Controlled (React manages it):**
- React controls the value
- Example: `<input value={name} onChange={setName} />`
- React knows the value at all times

**Uncontrolled (Browser manages it):**
- Browser controls the value
- Example: `<input ref={inputRef} />`
- Get value when needed using ref

**When to use:**
- Controlled: Most of the time (React way)
- Uncontrolled: Simple forms, file inputs

### 8. What is Virtual DOM?
**Simple answer:** A copy of the real page, kept in memory.

**Like a blueprint:**
- Real DOM = your actual house (expensive to change)
- Virtual DOM = blueprint (cheap to modify)
- React compares blueprints, only changes what's different

**How it works:**
1. React creates virtual DOM (JavaScript objects)
2. When state changes, create new virtual DOM
3. Compare old vs new
4. Update only what changed in real DOM

**Why use it:**
- Much faster than updating real DOM directly
- React figures out minimum changes needed

### 9. React Component Lifecycle
**Simple stages:**

**Mount (Component appears):**
- Component is created and shown
- Use `useEffect(() => {...}, [])` with empty array

**Update (Component changes):**
- State or props change
- Component re-renders
- Use `useEffect(() => {...}, [dependency])`

**Unmount (Component disappears):**
- Component is removed
- Cleanup code runs
- Use `useEffect(() => { return () => {...} }, [])`

**Example:**
```javascript
useEffect(() => {
  // Runs when component mounts
  console.log('Component mounted');
  
  return () => {
    // Runs when component unmounts
    console.log('Component unmounting');
  };
}, []); // Empty array = only on mount/unmount
```

### 10. React Performance
**Ways to make React faster:**

**React.memo:**
- Don't re-render if props didn't change
- Like memoizing a component

**useMemo:**
- Remember expensive calculations
- Only recalculate when inputs change

**useCallback:**
- Remember functions
- Prevents child components from re-rendering

**Code splitting:**
- Load code only when needed
- Smaller initial bundle = faster load

**Keys in lists:**
- Help React identify which items changed
- Makes list updates faster

## State Management

### 11. What is Redux?
**Simple answer:** A way to manage global state (data shared across app).

**Like a bank:**
- Store = bank vault (holds all state)
- Action = transaction request ("deposit $100")
- Reducer = bank teller (processes transaction)
- Dispatch = submit transaction
- Selector = check balance

**Flow:**
1. Component dispatches action
2. Reducer processes action
3. Store updates
4. Components using that data re-render

**When to use:**
- Large apps with lots of shared state
- When many components need same data

### 12. Local vs Global State
**Local state:**
- Only one component needs it
- Example: Input field value, toggle button
- Use `useState` in component

**Global state:**
- Many components need it
- Example: User info, theme, cart items
- Use Context API or Redux

**Simple rule:**
- Start with local state
- Move to global only when multiple components need it

## CSS

### 13. CSS Box Model
**Four layers (inside to outside):**
1. Content (the actual stuff)
2. Padding (space inside border)
3. Border (the line)
4. Margin (space outside border)

**Like a picture frame:**
- Content = picture
- Padding = mat around picture
- Border = frame
- Margin = space between frames

### 14. display: block vs inline vs inline-block
**block:**
- Takes full width
- Starts on new line
- Example: `<div>`, `<p>`

**inline:**
- Only takes content width
- Stays on same line
- Can't set width/height
- Example: `<span>`, `<a>`

**inline-block:**
- Only takes content width
- Stays on same line
- CAN set width/height
- Example: `<button>`, `<img>`

### 15. Flexbox vs Grid
**Flexbox:**
- One direction (row OR column)
- Good for: Navigation bars, centering items
- Like organizing items in a line

**Grid:**
- Two directions (rows AND columns)
- Good for: Page layouts, complex designs
- Like organizing items in a table

**When to use:**
- Flexbox: Simple layouts, one direction
- Grid: Complex layouts, need both rows and columns

## Performance

### 16. How to Optimize React App?
**Ways to make it faster:**

**Code splitting:**
- Load code only when needed
- Smaller initial download

**Lazy loading:**
- Load components when user needs them
- Don't load everything at once

**Memoization:**
- Remember calculations
- Don't recalculate if inputs didn't change

**Image optimization:**
- Compress images
- Use right format (WebP, modern formats)
- Lazy load images

**Bundle size:**
- Remove unused code
- Use tree shaking
- Smaller bundle = faster load

### 17. What is Code Splitting?
**Simple answer:** Breaking code into smaller pieces, load when needed.

**Like a book:**
- Instead of loading entire book
- Load chapter 1 first
- Load other chapters when user clicks

**Example:**
```javascript
const LazyComponent = React.lazy(() => import('./LazyComponent'));
```

**Why use it:**
- Faster initial load
- Better user experience
- Only load what's needed

## Practice Problems

### Problem 1: Debounce
**What:** Wait for user to stop typing before doing something.

**Like a search bar:**
- User types "react"
- Don't search on every keystroke
- Wait until they stop typing
- Then search

**Simple idea:**
- Set timer when user types
- If they type again, reset timer
- When timer finishes, do the action

### Problem 2: Flatten Array
**What:** Turn nested array into flat array.

**Example:**
- Input: `[1, [2, 3], [4, [5]]]`
- Output: `[1, 2, 3, 4, 5]`

**Simple approach:**
- Check if item is array
- If yes, flatten it recursively
- If no, add to result

### Problem 3: Deep Clone
**What:** Make a complete copy of an object.

**Why needed:**
- Regular copy just references same object
- Deep clone creates new object
- Changes to clone don't affect original

**Simple approach:**
- Check type of value
- If object/array, clone recursively
- If primitive, just copy
