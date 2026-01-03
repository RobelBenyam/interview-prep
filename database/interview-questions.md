# Database Interview Questions

## SQL Basics

### 1. JOIN Types
**What:** Combining data from multiple tables.

**Like merging two Excel sheets:**

**INNER JOIN:**
- Only matching rows from both tables
- Like intersection of two circles
- Example: Users who have orders

**LEFT JOIN:**
- All rows from left table + matching from right
- Left table is important
- Example: All users, with their orders (or NULL if no orders)

**RIGHT JOIN:**
- All rows from right table + matching from left
- Right table is important
- Example: All orders, with user info (or NULL if no user)

**FULL OUTER JOIN:**
- All rows from both tables
- Like union of two circles
- Example: All users AND all orders

**CROSS JOIN:**
- Every combination
- Rarely used (creates huge results)

**Simple memory:**
- INNER = only matches
- LEFT = all left + matches
- RIGHT = all right + matches
- FULL = everything

### 2. WHERE vs HAVING
**WHERE:**
- Filters rows before grouping
- Use with individual rows
- Example: `WHERE age > 25`

**HAVING:**
- Filters groups after grouping
- Use with aggregate functions (COUNT, SUM, AVG)
- Example: `HAVING AVG(salary) > 50000`

**Simple rule:**
- WHERE = filter rows
- HAVING = filter groups

**Example:**
```sql
SELECT department, AVG(salary)
FROM employees
WHERE age > 25        -- Filter employees first
GROUP BY department
HAVING AVG(salary) > 50000;  -- Filter departments after
```

### 3. What are Indexes?
**What:** A way to find data faster.

**Like a book index:**
- Without: Read every page (slow)
- With: Look up in index, go to page (fast)

**How it works:**
- Database creates lookup table
- Instead of checking every row, goes straight to right one
- Much faster for large data

**When to use:**
- Columns you search often
- Columns in WHERE clauses
- Foreign keys

**Trade-off:**
- Faster reads
- Slower writes (index must update)
- Uses more storage

### 4. Normalization
**What:** Organizing data to reduce duplication.

**Like organizing files:**
- Instead of copying same info everywhere
- Store once, reference it
- Example: User name stored once, referenced by orders

**Benefits:**
- Less duplicate data
- Easier to update (change in one place)
- Less storage

**Drawbacks:**
- More tables
- More joins needed
- Slightly slower queries

**Simple rule:**
- Split data into logical tables
- Each table has one job

### 5. ACID Properties
**What:** Rules that keep database data safe.

**A - Atomicity (All or Nothing):**
- Transaction either completely succeeds or fails
- Like bank transfer: both accounts update or neither
- Never partial updates

**C - Consistency (Data Makes Sense):**
- Database follows its rules
- Example: Balance can't be negative
- Prevents invalid data

**I - Isolation (Don't Interfere):**
- Transactions don't mess with each other
- Like two people buying last ticket: only one gets it
- Prevents conflicts

**D - Durability (Once Saved, Always Saved):**
- Once committed, data is permanent
- Even if server crashes, data is safe
- Like writing in pen, not pencil

## SQL Queries

### 6. Find Second Highest Salary
**Problem:** Get the second highest salary from employees table.

**Solution 1:**
```sql
SELECT MAX(salary) 
FROM employees 
WHERE salary < (SELECT MAX(salary) FROM employees);
```

**Solution 2:**
```sql
SELECT salary 
FROM employees 
ORDER BY salary DESC 
LIMIT 1 OFFSET 1;
```

**Simple approach:**
- Get all salaries, sort descending
- Skip first one (highest)
- Take next one (second highest)

### 7. Find Duplicate Emails
**Problem:** Find emails that appear more than once.

**Solution:**
```sql
SELECT email, COUNT(*) 
FROM users 
GROUP BY email 
HAVING COUNT(*) > 1;
```

**Simple approach:**
- Group by email
- Count how many times each appears
- Show only those with count > 1

### 8. Delete Duplicates
**Problem:** Remove duplicate rows, keep one.

**Solution:**
```sql
DELETE u1 FROM users u1
INNER JOIN users u2 
WHERE u1.id > u2.id AND u1.email = u2.email;
```

**Simple approach:**
- Find rows with same email
- Keep the one with smaller ID
- Delete the others

### 9. Rank Employees by Salary
**Problem:** Show employees with their salary rank.

**Solution:**
```sql
SELECT 
  name,
  salary,
  RANK() OVER (ORDER BY salary DESC) as rank
FROM employees;
```

**Simple approach:**
- Sort by salary descending
- Assign rank to each
- RANK() handles ties (same salary = same rank)

### 10. Running Total
**Problem:** Calculate cumulative sum over time.

**Solution:**
```sql
SELECT 
  date,
  amount,
  SUM(amount) OVER (ORDER BY date) as running_total
FROM transactions;
```

**Simple approach:**
- Order by date
- For each row, sum all previous amounts
- Window function does this automatically

## Database Design

### 11. Primary Key vs Foreign Key
**Primary Key:**
- Uniquely identifies each row
- Like ID number
- Must be unique, can't be NULL
- Example: User ID

**Foreign Key:**
- References primary key in another table
- Like reference to another table
- Example: Order table has user_id (references Users table)

**Simple example:**
- Users table: id (primary key)
- Orders table: id (primary key), user_id (foreign key → Users.id)

### 12. When to Denormalize?
**Denormalization:** Store duplicate data for speed.

**When to use:**
- Read data much more than write it
- Complex joins are slow
- Data doesn't change often
- Need very fast reads

**Example:**
- Store user name in Orders table (even though it's in Users table)
- Faster: Don't need to join
- Trade-off: If name changes, must update multiple places

**Simple rule:**
- Normalize by default
- Denormalize only when reads are 10x+ more than writes

### 13. Database Sharding
**What:** Splitting database across multiple servers.

**Like splitting library:**
- Library 1: Books A-F
- Library 2: Books G-M
- Library 3: Books N-Z

**Strategies:**

**Range-based:**
- Split by value ranges
- Example: User IDs 1-1000 → Shard 1, 1001-2000 → Shard 2

**Hash-based:**
- Hash the key, determine shard
- Example: hash(user_id) % num_shards

**Directory-based:**
- Lookup table says which shard
- Example: user_id → shard mapping

**When to use:**
- Database too large for one server
- Need to scale horizontally
- Can split data logically

## NoSQL

### 14. SQL vs NoSQL
**SQL (Relational):**
- Data in tables with columns
- Strict structure
- Like Excel spreadsheets
- Examples: MySQL, PostgreSQL

**NoSQL (Non-Relational):**
- Flexible structure
- Like JSON documents
- Examples: MongoDB, Redis

**When to use:**
- SQL: When data has clear structure and relationships
- NoSQL: When structure changes often, need to scale fast

### 15. Types of NoSQL
**Document (MongoDB):**
- Stores documents (like JSON)
- Flexible schema
- Good for: User profiles, content

**Key-Value (Redis):**
- Simple key → value
- Very fast
- Good for: Caching, sessions

**Column (Cassandra):**
- Stores data in columns
- Good for: Large scale, time series

**Graph (Neo4j):**
- Stores relationships
- Good for: Social networks, recommendations

### 16. When to Use NoSQL?
**Use NoSQL when:**
- Need to scale fast
- Data structure changes often
- Simple queries
- High write volume
- Flexible schema needed

**Don't use NoSQL when:**
- Need complex queries
- Need transactions
- Data has clear structure
- Team not familiar with it

## Performance

### 17. Query Optimization
**Ways to make queries faster:**

**Use indexes:**
- On frequently queried columns
- On columns in WHERE clauses

**Avoid SELECT *:**
- Only get columns you need
- Less data = faster

**Use LIMIT:**
- Don't return all rows
- Only get what you need

**Optimize JOINs:**
- Use indexes on joined columns
- Join on indexed columns

**Use EXPLAIN:**
- See how database executes query
- Find slow parts
- Optimize based on results

**Avoid functions in WHERE:**
- `WHERE UPPER(name) = 'JOHN'` is slow
- `WHERE name = 'john'` is faster (if indexed)

### 18. Connection Pooling
**What:** Reuse database connections instead of creating new ones.

**Like a car pool:**
- Instead of everyone driving separately
- Share cars (connections)
- More efficient

**Why use it:**
- Creating connections is slow
- Reusing is fast
- Better resource management

**How it works:**
- Pool of connections ready to use
- When needed, get from pool
- When done, return to pool
- Don't close, just reuse

### 19. Read Replicas
**What:** Copy of database for reading.

**Like photocopying a book:**
- Original = master (handles writes)
- Copies = replicas (handle reads)
- Multiple people can read at once

**Why use it:**
- Distribute read load
- Faster reads (multiple servers)
- Backup (if master fails)

**Challenges:**
- Replication lag (copy might be slightly behind)
- Eventual consistency (data syncs eventually)

## Transactions

### 20. Transaction Isolation Levels
**What:** How transactions interact with each other.

**Read Uncommitted:**
- Lowest isolation
- Can see uncommitted changes
- Like seeing draft before it's published

**Read Committed:**
- Can't see uncommitted changes
- But might see different data if you read twice
- Like reading published version, but it might change

**Repeatable Read:**
- Same data if you read twice in transaction
- Like locking the page you're reading

**Serializable:**
- Highest isolation
- Like only one person can read/write at a time
- Slowest but safest

**Simple rule:**
- Higher isolation = safer but slower
- Lower isolation = faster but less safe

### 21. Deadlock
**What:** Two transactions waiting for each other.

**Like two people:**
- Person A needs Resource 1 (has Resource 2)
- Person B needs Resource 2 (has Resource 1)
- Both waiting, nothing happens

**How to prevent:**
- Lock resources in same order
- Use timeouts
- Detect and resolve deadlocks

**Simple example:**
- Transaction 1: Locks Table A, needs Table B
- Transaction 2: Locks Table B, needs Table A
- Both stuck waiting
