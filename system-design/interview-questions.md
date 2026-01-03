# System Design Interview Questions

## Core Concepts

### 1. Scalability
**What:** Making your system handle more users.

**Two ways:**

**Vertical Scaling (Make One Server Bigger):**
- Add more power to existing server
- Like upgrading your computer (more RAM, faster CPU)
- Easier but limited
- Problem: Can only get so big

**Horizontal Scaling (Add More Servers):**
- Add more servers instead of making one bigger
- Like hiring more employees instead of making one work harder
- More complex but unlimited
- Better: Can add as many as needed

**When to use:**
- Start with vertical (easier)
- Move to horizontal when you outgrow one server

### 2. Load Balancing
**What:** Distributing requests across multiple servers.

**Like a traffic director:**
- Routes cars (requests) to different lanes (servers)
- Prevents one lane from getting too busy
- If one lane closes, others keep working

**Common strategies:**
- Round robin: Take turns (request 1 → server 1, request 2 → server 2)
- Least connections: Send to server with fewest active requests
- IP hash: Same user always goes to same server

**Why use it:**
- One server can't handle all requests
- Distribute work evenly
- If one server fails, others keep working

### 3. Caching
**What:** Storing frequently used data in fast memory.

**Like keeping snacks on your desk:**
- Instead of going to pantry (database) every time
- Keep snacks on desk (cache) for quick access
- Much faster

**Types:**

**CDN (Content Delivery Network):**
- Stores static files (images, CSS, JS) close to users
- Like having warehouses in different cities
- Faster delivery

**Application Cache:**
- Stores frequently accessed data (like user info)
- In memory (very fast)
- Examples: Redis, Memcached

**Why use it:**
- Much faster (100x faster than database)
- Reduces database load
- Better user experience

### 4. Database Sharding
**What:** Splitting database across multiple servers.

**Like splitting a library:**
- Instead of one huge library
- Split books across multiple libraries
- Library 1: Books A-F
- Library 2: Books G-M
- Library 3: Books N-Z

**Why use it:**
- One database can't hold everything
- Faster queries (smaller databases)
- Can scale by adding more databases

**Challenges:**
- Hard to query across shards
- Need to know which shard has your data

### 5. Database Replication
**What:** Copying database to multiple servers.

**Like making photocopies:**
- Original database = master (handles writes)
- Copies = replicas (handle reads)
- If master fails, replica can take over

**Why use it:**
- Faster reads (multiple servers can read)
- Backup (if one fails, others work)
- Distribute load

## Common System Design Questions

### 6. Design URL Shortener (like bit.ly)
**What it does:**
- Takes long URL: `https://example.com/very/long/url`
- Returns short URL: `bit.ly/abc123`
- When someone visits short URL, redirects to long URL

**Simple design:**
1. Generate short code (like "abc123")
2. Store mapping: short code → long URL
3. When someone visits short URL, look up long URL
4. Redirect to long URL

**How to scale:**
- Use hash table for fast lookup
- Cache popular URLs
- Split database across servers (sharding)

### 7. Design Chat System (like WhatsApp)
**What it needs:**
- Send messages
- Receive messages in real-time
- Group chats
- Message history

**Simple design:**
1. Client connects to server (WebSocket for real-time)
2. When user sends message, server receives it
3. Server stores message in database
4. Server sends to recipient(s)
5. If recipient offline, store for later (push notification)

**How to scale:**
- Multiple servers for handling connections
- Message queue for reliability
- Database for message history
- Cache recent messages

### 8. Design Social Media Feed (like Twitter)
**What it needs:**
- Post updates
- Follow users
- See feed of people you follow

**Simple design:**
1. User posts update → stored in database
2. When you follow someone → relationship stored
3. When you view feed → get posts from people you follow

**How to scale:**
- Cache user feeds
- Pre-compute feeds (store ready-made feeds)
- Split by user (sharding)

### 9. Design Search Engine
**What it needs:**
- Index billions of web pages
- Fast search results
- Ranked results

**Simple design:**
1. Crawler: Visit websites, collect pages
2. Indexer: Process pages, create search index
3. Ranking: Score pages by relevance
4. Search: Look up in index, return ranked results

**How to scale:**
- Distributed storage (split index across servers)
- Parallel processing (many servers work together)
- Caching popular searches

### 10. Design Video Streaming (like YouTube)
**What it needs:**
- Upload videos
- Stream videos to users
- Handle millions of users

**Simple design:**
1. Upload: User uploads video → stored in storage
2. Processing: Convert to different qualities
3. Streaming: Serve video from CDN (close to users)
4. Metadata: Store video info in database

**How to scale:**
- CDN for video delivery (servers close to users)
- Multiple quality options (adapt to user's internet)
- Split storage across servers

## Design Patterns

### 11. CAP Theorem
**What:** Can only have 2 of 3 things:

**C - Consistency:**
- All servers see same data
- Like everyone reading same book

**A - Availability:**
- System always responds
- Like store always open

**P - Partition Tolerance:**
- Works even if servers can't talk
- Like store works even if phone lines down

**Reality:**
- Must choose 2
- Most systems choose Availability + Partition Tolerance
- Accept eventual consistency (data syncs eventually)

### 12. Event-Driven Architecture
**What:** Services communicate by sending events.

**Like a newspaper:**
- Reporter writes story (event)
- Newspaper publishes (event bus)
- Readers read it (consumers)

**Benefits:**
- Services don't need to know each other
- Easy to add new services
- Can process asynchronously

### 13. API Gateway
**What:** Single entry point for all requests.

**Like a receptionist:**
- All visitors come to front desk
- Receptionist checks ID (authentication)
- Routes to right department
- Limits how many people (rate limiting)

**Why use it:**
- Single place for security
- Easier to manage
- Can add features in one place

## Performance

### 14. Database Optimization
**Ways to make databases faster:**

**Indexing:**
- Create lookup tables
- Find data faster
- Like book index

**Query optimization:**
- Write efficient queries
- Only get what you need
- Use indexes

**Connection pooling:**
- Reuse database connections
- Don't create new connection every time
- Faster

**Read replicas:**
- Copy database for reads
- Distribute read load
- Faster reads

**Caching:**
- Store frequent queries in memory
- Much faster than database

### 15. Caching Strategies
**Cache-Aside:**
- Check cache first
- If not found, get from database
- Save to cache for next time

**Write-Through:**
- Write to cache AND database
- Cache always up-to-date

**Write-Back:**
- Write to cache first (fast!)
- Write to database later (background)
- Risk: Data loss if server crashes

**TTL (Time to Live):**
- Data expires after time
- Prevents showing old data
- Common: 5-15 minutes for user data

## Trade-offs

### 16. Consistency vs Availability
**Strong Consistency:**
- All users see same data immediately
- Slower (must wait for all servers to sync)
- Like everyone reading same page of book

**Eventual Consistency:**
- Data syncs eventually
- Faster (don't wait for sync)
- Like different people reading different pages, but they'll all catch up

**When to use:**
- Strong: Banking, critical data
- Eventual: Social media, most apps

### 17. Latency vs Throughput
**Low Latency:**
- Fast individual requests
- Like fast food (quick service)

**High Throughput:**
- Many requests per second
- Like buffet (serve many people)

**Trade-off:**
- Can optimize for one or the other
- Usually choose based on use case

## Interview Framework

### Step-by-step approach:

1. **Clarify requirements**
   - How many users?
   - What features?
   - Any constraints?

2. **Estimate capacity**
   - How much traffic?
   - How much storage?
   - How much bandwidth?

3. **High-level design**
   - What components?
   - What APIs?
   - What data models?

4. **Deep dive**
   - Database design
   - Caching strategy
   - Load balancing
   - Security

5. **Scale and optimize**
   - What are bottlenecks?
   - How to optimize?
   - What are trade-offs?
