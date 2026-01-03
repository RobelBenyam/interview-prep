# Coding Challenges

## Arrays & Strings

### Problem 1: Two Sum
**What:** Find two numbers in array that add up to target.

**Example:**
- Array: `[2, 7, 11, 15]`
- Target: `9`
- Answer: `[0, 1]` (because 2 + 7 = 9)

**Simple approach:**
1. For each number, calculate what number we need (target - current)
2. Check if we've seen that number before
3. If yes, return both indices
4. If no, remember this number for later

**Code:**
```javascript
function twoSum(nums, target) {
  const seen = new Map(); // Remember numbers we've seen
  
  for (let i = 0; i < nums.length; i++) {
    const needed = target - nums[i]; // What number do we need?
    
    if (seen.has(needed)) {
      // Found it! Return both indices
      return [seen.get(needed), i];
    }
    
    // Remember this number for later
    seen.set(nums[i], i);
  }
  
  return []; // Not found
}
```

### Problem 2: Valid Anagram
**What:** Check if two strings have same letters (just rearranged).

**Example:**
- "listen" and "silent" = anagram ✅
- "hello" and "world" = not anagram ❌

**Simple approach:**
1. Count letters in first string
2. For each letter in second string, subtract count
3. If all counts become zero, it's an anagram

**Code:**
```javascript
function isAnagram(s, t) {
  if (s.length !== t.length) return false; // Different length = not anagram
  
  const count = new Map();
  
  // Count letters in first string
  for (let char of s) {
    count.set(char, (count.get(char) || 0) + 1);
  }
  
  // Subtract counts for second string
  for (let char of t) {
    if (!count.has(char) || count.get(char) === 0) return false;
    count.set(char, count.get(char) - 1);
  }
  
  return true; // All counts are zero
}
```

### Problem 3: Longest Substring Without Repeating Characters
**What:** Find longest part of string where no letter repeats.

**Example:**
- "abcabcbb" → longest is "abc" (length 3)
- "bbbbb" → longest is "b" (length 1)

**Simple approach:**
1. Use sliding window (start and end pointers)
2. Expand window by moving end pointer
3. If we see duplicate, shrink window from start
4. Track maximum length seen

```javascript
function lengthOfLongestSubstring(s) {
  const map = new Map();
  let maxLen = 0;
  let start = 0;
  
  for (let end = 0; end < s.length; end++) {
    if (map.has(s[end]) && map.get(s[end]) >= start) {
      start = map.get(s[end]) + 1;
    }
    map.set(s[end], end);
    maxLen = Math.max(maxLen, end - start + 1);
  }
  
  return maxLen;
}
// Time: O(n), Space: O(min(n, m)) where m is charset size
```

### Problem 4: Group Anagrams
Group strings that are anagrams of each other.

```javascript
function groupAnagrams(strs) {
  const map = new Map();
  
  for (let str of strs) {
    const sorted = str.split('').sort().join('');
    if (!map.has(sorted)) {
      map.set(sorted, []);
    }
    map.get(sorted).push(str);
  }
  
  return Array.from(map.values());
}
// Time: O(n * k log k) where k is avg string length
```

## Linked Lists

### Problem 5: Reverse Linked List
Reverse a singly linked list.

```javascript
function reverseList(head) {
  let prev = null;
  let current = head;
  
  while (current) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  
  return prev;
}
// Time: O(n), Space: O(1)
```

### Problem 6: Merge Two Sorted Lists
Merge two sorted linked lists.

```javascript
function mergeTwoLists(l1, l2) {
  const dummy = new ListNode(0);
  let current = dummy;
  
  while (l1 && l2) {
    if (l1.val < l2.val) {
      current.next = l1;
      l1 = l1.next;
    } else {
      current.next = l2;
      l2 = l2.next;
    }
    current = current.next;
  }
  
  current.next = l1 || l2;
  return dummy.next;
}
// Time: O(n + m), Space: O(1)
```

## Trees

### Problem 7: Maximum Depth of Binary Tree
Find maximum depth of binary tree.

```javascript
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
// Time: O(n), Space: O(h) where h is height
```

### Problem 8: Validate Binary Search Tree
Check if binary tree is valid BST.

```javascript
function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  
  if (root.val <= min || root.val >= max) return false;
  
  return isValidBST(root.left, min, root.val) &&
         isValidBST(root.right, root.val, max);
}
// Time: O(n), Space: O(h)
```

### Problem 9: Binary Tree Level Order Traversal
Return level-order traversal.

```javascript
function levelOrder(root) {
  if (!root) return [];
  
  const result = [];
  const queue = [root];
  
  while (queue.length > 0) {
    const level = [];
    const size = queue.length;
    
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    
    result.push(level);
  }
  
  return result;
}
// Time: O(n), Space: O(n)
```

## Dynamic Programming

### Problem 10: Climbing Stairs
Count ways to climb n stairs (1 or 2 steps at a time).

```javascript
function climbStairs(n) {
  if (n <= 2) return n;
  
  let first = 1;
  let second = 2;
  
  for (let i = 3; i <= n; i++) {
    const third = first + second;
    first = second;
    second = third;
  }
  
  return second;
}
// Time: O(n), Space: O(1)
```

### Problem 11: Coin Change
Find minimum coins needed for amount.

```javascript
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  
  for (let coin of coins) {
    for (let i = coin; i <= amount; i++) {
      dp[i] = Math.min(dp[i], dp[i - coin] + 1);
    }
  }
  
  return dp[amount] === Infinity ? -1 : dp[amount];
}
// Time: O(amount * coins.length), Space: O(amount)
```

### Problem 12: Longest Increasing Subsequence
Find length of longest increasing subsequence.

```javascript
function lengthOfLIS(nums) {
  const dp = new Array(nums.length).fill(1);
  
  for (let i = 1; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
  }
  
  return Math.max(...dp);
}
// Time: O(n²), Space: O(n)
```

## Graphs

### Problem 13: Number of Islands
Count number of islands in 2D grid.

```javascript
function numIslands(grid) {
  if (!grid || grid.length === 0) return 0;
  
  let count = 0;
  const rows = grid.length;
  const cols = grid[0].length;
  
  function dfs(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === '0') {
      return;
    }
    
    grid[r][c] = '0';
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }
  
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++;
        dfs(r, c);
      }
    }
  }
  
  return count;
}
// Time: O(m * n), Space: O(m * n) for recursion stack
```

### Problem 14: Clone Graph
Deep clone an undirected graph.

```javascript
function cloneGraph(node) {
  if (!node) return null;
  
  const map = new Map();
  
  function clone(n) {
    if (map.has(n)) return map.get(n);
    
    const copy = new Node(n.val);
    map.set(n, copy);
    
    for (let neighbor of n.neighbors) {
      copy.neighbors.push(clone(neighbor));
    }
    
    return copy;
  }
  
  return clone(node);
}
// Time: O(V + E), Space: O(V)
```

## Sorting & Searching

### Problem 15: Merge Intervals
Merge overlapping intervals.

```javascript
function merge(intervals) {
  if (intervals.length <= 1) return intervals;
  
  intervals.sort((a, b) => a[0] - b[0]);
  const merged = [intervals[0]];
  
  for (let i = 1; i < intervals.length; i++) {
    const current = intervals[i];
    const last = merged[merged.length - 1];
    
    if (current[0] <= last[1]) {
      last[1] = Math.max(last[1], current[1]);
    } else {
      merged.push(current);
    }
  }
  
  return merged;
}
// Time: O(n log n), Space: O(n)
```

### Problem 16: Search in Rotated Sorted Array
Search target in rotated sorted array.

```javascript
function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (nums[mid] === target) return mid;
    
    if (nums[left] <= nums[mid]) {
      if (target >= nums[left] && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (target > nums[mid] && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }
  
  return -1;
}
// Time: O(log n), Space: O(1)
```

## Common Patterns

### Sliding Window
Use for subarray/substring problems.

### Two Pointers
Use for sorted arrays or palindrome problems.

### Hash Map
Use for frequency counting or lookups.

### DFS/BFS
Use for tree/graph traversal.

### Dynamic Programming
Use for optimization problems with overlapping subproblems.

