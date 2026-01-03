# Backend Interview Questions

## API Design

### 1. What is REST?
**Simple answer:** A way to talk to a server using standard rules.

**Like ordering at a restaurant:**
- You ask for something (GET = "show me")
- You order something new (POST = "create this")
- You change your order (PUT = "update this")
- You cancel your order (DELETE = "remove this")

**Key rules:**
- Use simple URLs: `/users/123` not `/getUser?id=123`
- Each request is independent (server doesn't remember you)
- Use status codes: 200 = success, 404 = not found, 500 = error

### 2. REST vs GraphQL
**REST:**
- Different URLs for different things
- Server decides what you get
- Like a menu - you order item #5, you get what's on the menu

**GraphQL:**
- One URL for everything
- You ask for exactly what you want
- Like a custom order - "I want a burger, but only the patty and bun, no pickles"

**When to use:**
- REST: Simple apps, most common
- GraphQL: Complex apps, when you need specific data

### 3. REST API Example (Blog)
```
GET    /api/posts           - Show all posts
GET    /api/posts/123       - Show post #123
POST  /api/posts           - Create new post
PUT    /api/posts/123       - Update post #123
DELETE /api/posts/123       - Delete post #123
```

## Authentication

### 4. What is JWT?
**Simple answer:** A digital ID card that proves who you are.

**Like a concert wristband:**
- You get it when you **log in** (not when you create account)
- You show it to get access
- It expires after a while (for security)

**Important distinction:**
- **Creating account (Sign Up):** You just create your account, NO JWT yet
- **Logging in (Sign In):** You prove who you are, THEN you get JWT

**How it works:**
1. You create account → Server saves your username/password (no JWT yet)
2. Later, you log in with username/password
3. Server checks: "Is password correct?" 
4. If yes → Server gives you a token (JWT)
5. You keep the token
6. Every request, you show the token
7. Server checks: "Yes, this person is allowed"

**Why use it?**
- Server doesn't need to remember everyone
- Works across multiple servers
- Fast and simple

### 5. What is OAuth?
**Simple answer:** Logging in using another service (like Google or Facebook).

**Like using your driver's license:**
- Instead of creating a new ID, you show your existing ID
- The other service (Google) verifies you
- Your app trusts Google's verification

**How it works:**
1. User clicks "Login with Google"
2. Goes to Google's website
3. User logs into Google
4. Google says "Yes, this person is real"
5. Google gives your app permission
6. User is logged into your app

**Why use it?**
- Users don't need to create new accounts
- Faster sign-up
- More secure (Google handles passwords)

### 6. Sessions vs Tokens
**Sessions (Server remembers you):**
- Like a coat check ticket
- Server keeps your info
- You show ticket, server looks you up
- Can revoke immediately (throw away ticket)

**Tokens (You carry your info):**
- Like a driver's license
- You carry your info with you
- Server just checks if it's valid
- Can't revoke easily (license valid until it expires)

**When to use:**
- Sessions: When you need to log people out quickly
- Tokens: When you have many servers

### 7. How to Secure an API?
**Basic security checklist:**
- Use HTTPS (encrypted connection)
- Require login (authentication)
- Check permissions (authorization)
- Limit requests (rate limiting - prevent spam)
- Validate input (check data before using it)
- Don't expose secrets (keep passwords/keys hidden)

## Database

### 8. SQL vs NoSQL
**SQL (Like Excel spreadsheets):**
- Data in tables with columns
- Strict rules (every row has same columns)
- Good for: Banking, orders, anything with relationships
- Examples: MySQL, PostgreSQL

**NoSQL (Like sticky notes):**
- Flexible structure (each item can be different)
- No strict rules
- Good for: Social media, logs, flexible data
- Examples: MongoDB, Redis

**When to use:**
- SQL: When data has clear structure and relationships
- NoSQL: When data structure changes often

### 9. What is Database Indexing?
**Simple answer:** A way to find data faster.

**Like a book index:**
- Without index: Read every page to find "JavaScript" (slow)
- With index: Look up "JavaScript" in index, go to page 42 (fast)

**How it works:**
- Database creates a lookup table
- Instead of checking every row, it goes straight to the right one
- Much faster for large amounts of data

**Trade-off:**
- Faster to read
- Slower to write (because index must update)
- Uses more storage space

**When to use:**
- On columns you search often
- On columns used in WHERE clauses

### 10. Normalization vs Denormalization
**Normalization (Split data into tables):**
- Like organizing files into folders
- Each table has one job
- Reduces duplicate data
- Example: Users table, Orders table (separate)

**Denormalization (Store data together):**
- Like keeping everything in one folder
- Duplicate some data for speed
- Faster to read (everything in one place)
- Example: Orders table includes user name (even though it's in Users table)

**When to use:**
- Normalize: When data changes often
- Denormalize: When you read data much more than you write it

### 11. What is ACID?
**Simple answer:** Rules that keep database data safe and correct.

**A - Atomicity (All or Nothing):**
- Like a bank transfer
- Either both accounts update, or neither does
- Never lose money halfway through

**C - Consistency (Data Makes Sense):**
- Like a bank account
- Balance can't be negative
- Database enforces rules

**I - Isolation (Don't Interfere):**
- Like two people buying the last ticket
- Only one person gets it
- Transactions don't mess with each other

**D - Durability (Once Saved, Always Saved):**
- Like writing in pen, not pencil
- Once saved, it's permanent
- Even if server crashes, data is safe

## Caching

### 12. What is Caching?
**Simple answer:** Storing frequently used data in fast memory.

**Like keeping snacks on your desk:**
- Instead of going to pantry every time (slow)
- Keep snacks on desk (fast)
- Only go to pantry when you run out

**Common strategies:**

**Cache-Aside (Check cache first):**
- Need data? Check cache
- If in cache: Use it (fast!)
- If not: Get from database, then save to cache

**Write-Through (Save to both):**
- When saving data: Save to cache AND database
- Cache always has latest data

**TTL (Time to Live):**
- Data expires after time (like milk expiration date)
- After expiration, get fresh data
- Prevents showing old/stale data

**Why use it?**
- Much faster (memory is 100x faster than database)
- Reduces database load
- Better user experience

### 13. What is Redis?
**Simple answer:** Super fast storage for temporary data.

**Like a whiteboard:**
- Very fast to read/write
- Temporary (data can disappear)
- Good for: Sessions, recent data, temporary stuff

**Common uses:**
- Store login sessions
- Cache database queries
- Rate limiting (track how many requests)
- Real-time data (like online user count)

## Error Handling

### 14. HTTP Status Codes
**Simple numbers that say what happened:**

**Success (200s):**
- 200: OK - everything worked
- 201: Created - new thing was made

**Client Error (400s):**
- 400: Bad Request - you sent wrong data
- 401: Unauthorized - need to log in
- 403: Forbidden - logged in but not allowed
- 404: Not Found - doesn't exist

**Server Error (500s):**
- 500: Server Error - something broke on our end
- 502: Bad Gateway - server communication problem
- 503: Service Unavailable - server is down

### 15. Error Handling Best Practices
**Do:**
- Use correct status codes
- Give helpful error messages
- Log errors (so you can fix them)
- Be consistent (same format for all errors)

**Don't:**
- Expose internal details (don't show database errors to users)
- Return confusing messages
- Ignore errors (always handle them)

## Microservices

### 16. Monolith vs Microservices
**Monolith (One Big App):**
- Everything in one codebase
- Like a big apartment building
- Easier to build
- Harder to scale (can't just add one room)

**Microservices (Many Small Apps):**
- Split into separate services
- Like separate houses
- Each service does one thing
- Easier to scale (add more houses)
- More complex to manage

**When to use:**
- Monolith: Start here, simpler
- Microservices: When you need to scale different parts differently

### 17. What is an API Gateway?
**Simple answer:** The front door to your services.

**Like a receptionist:**
- All requests come to one place
- Checks who you are (authentication)
- Routes you to right service
- Limits how many requests (rate limiting)

**Why use it?**
- Single entry point
- Handles security in one place
- Easier to manage

## Practice Problems

### Problem 1: Rate Limiter
**What:** Prevent too many requests from same person.

**Like a bouncer at a club:**
- Counts how many people from same group
- After limit, says "no more"
- Resets count after time period

**Simple solution:**
```javascript
// Track requests per IP address
// If more than 100 requests in 1 minute, block them
// Reset counter after 1 minute
```

### Problem 2: Pagination
**What:** Split large lists into pages.

**Like a book:**
- Instead of showing all 1000 pages
- Show 10 pages at a time
- User clicks "next page" for more

**Simple solution:**
```javascript
// Page 1: Show items 1-10
// Page 2: Show items 11-20
// Page 3: Show items 21-30
// Calculate: skip = (page - 1) * itemsPerPage
```

### Problem 3: Middleware
**What:** Functions that run before your main code.

**Like security checkpoints:**
- Check 1: Are you logged in?
- Check 2: Log the request
- Check 3: Run your actual code

**Simple concept:**
- Chain of functions
- Each function can call the next one
- If one stops, chain stops
