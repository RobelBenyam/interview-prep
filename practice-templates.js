// Practice Templates for Common Interview Problems

// Template 1: Two Pointers
function twoPointersTemplate(array) {
  let left = 0;
  let right = array.length - 1;
  
  while (left < right) {
    // Process elements at left and right
    if (/* condition */) {
      left++;
    } else {
      right--;
    }
  }
  
  return result;
}

// Template 2: Sliding Window
function slidingWindowTemplate(array, k) {
  let left = 0;
  let result = 0;
  
  for (let right = 0; right < array.length; right++) {
    // Expand window
    // Add array[right] to window
    
    while (/* window invalid */) {
      // Shrink window
      // Remove array[left] from window
      left++;
    }
    
    // Update result
    result = Math.max(result, right - left + 1);
  }
  
  return result;
}

// Template 3: Binary Search
function binarySearchTemplate(array, target) {
  let left = 0;
  let right = array.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (array[mid] === target) {
      return mid;
    } else if (array[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  
  return -1;
}

// Template 4: DFS (Tree)
function dfsTemplate(root) {
  if (!root) return;
  
  // Process current node
  // Visit root.val
  
  // Recurse on children
  dfsTemplate(root.left);
  dfsTemplate(root.right);
}

// Template 5: BFS (Tree)
function bfsTemplate(root) {
  if (!root) return [];
  
  const queue = [root];
  const result = [];
  
  while (queue.length > 0) {
    const levelSize = queue.length;
    const level = [];
    
    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();
      level.push(node.val);
      
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    
    result.push(level);
  }
  
  return result;
}

// Template 6: Hash Map Frequency
function frequencyMapTemplate(array) {
  const map = new Map();
  
  for (let item of array) {
    map.set(item, (map.get(item) || 0) + 1);
  }
  
  return map;
}

// Template 7: Dynamic Programming
function dpTemplate(n) {
  // Base cases
  if (n <= 1) return n;
  
  // Initialize DP array
  const dp = new Array(n + 1).fill(0);
  dp[0] = 0;
  dp[1] = 1;
  
  // Fill DP array
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2]; // Example recurrence
  }
  
  return dp[n];
}

// Template 8: Backtracking
function backtrackTemplate(nums) {
  const result = [];
  const current = [];
  
  function backtrack(start) {
    // Base case
    if (/* condition */) {
      result.push([...current]);
      return;
    }
    
    // Try all possibilities
    for (let i = start; i < nums.length; i++) {
      // Choose
      current.push(nums[i]);
      
      // Explore
      backtrack(i + 1);
      
      // Unchoose (backtrack)
      current.pop();
    }
  }
  
  backtrack(0);
  return result;
}

// Template 9: Merge Intervals
function mergeIntervalsTemplate(intervals) {
  if (intervals.length <= 1) return intervals;
  
  // Sort by start time
  intervals.sort((a, b) => a[0] - b[0]);
  
  const merged = [intervals[0]];
  
  for (let i = 1; i < intervals.length; i++) {
    const current = intervals[i];
    const last = merged[merged.length - 1];
    
    if (current[0] <= last[1]) {
      // Overlapping, merge
      last[1] = Math.max(last[1], current[1]);
    } else {
      // Non-overlapping, add new
      merged.push(current);
    }
  }
  
  return merged;
}

// Template 10: Topological Sort
function topologicalSortTemplate(graph) {
  const inDegree = new Map();
  const queue = [];
  const result = [];
  
  // Calculate in-degrees
  for (let node of graph.keys()) {
    inDegree.set(node, 0);
  }
  
  for (let [node, neighbors] of graph.entries()) {
    for (let neighbor of neighbors) {
      inDegree.set(neighbor, inDegree.get(neighbor) + 1);
    }
  }
  
  // Find nodes with 0 in-degree
  for (let [node, degree] of inDegree.entries()) {
    if (degree === 0) {
      queue.push(node);
    }
  }
  
  // Process nodes
  while (queue.length > 0) {
    const node = queue.shift();
    result.push(node);
    
    for (let neighbor of graph.get(node) || []) {
      inDegree.set(neighbor, inDegree.get(neighbor) - 1);
      if (inDegree.get(neighbor) === 0) {
        queue.push(neighbor);
      }
    }
  }
  
  return result;
}

