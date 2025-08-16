//SUBarray - practice

// Given an array of integers arr = [2, 1, 5, 1, 3, 2] and k = 3, find the maximum sum of any subarray of size k
// 1. Sliding Window (Fixed Size)
function maxSubArray(arr, k) {
  let l = 0,
    maxSum = -Infinity,
    sum = arr[0];
  for (let r = 1; r < arr.length; r++) {
    sum += arr[r];
    if (r - l + 1 === 3) {
      maxSum = Math.max(maxSum, sum);
      sum -= arr[l++];
    }
  }
  return maxSum;
}
console.log(maxSubArray([2, 1, 5, 1, 3, 2], 3));

// Find the smallest subarray length with sum ≥ 7 in arr = [2, 3, 1, 2, 4, 3].
// 2. Sliding Window (Variable Size)
function smallestSubArray(arr, k) {
  let l = 0,
    minLength = Infinity,
    sum = 0;
  for (let r = 0; r < arr.length; r++) {
    sum += arr[r];
    while (sum >= k) {
      minLength = Math.min(minLength, r - l + 1);
      sum -= arr[l++];
    }
  }
  return minLength === Infinity ? 0 : minLength;
}
console.log(smallestSubArray([2, 3, 1, 2, 4, 3], 7));

// Count the number of subarrays with sum equal to k = 7 in arr = [3, 4, 7, 2, -3, 1, 4, 2].
// 3. Prefix Sum + HashMap
function prefixSumArray(arr, k) {
  let count = 0;
  let sum = 0;
  let prefixSum = new Map([[0, 1]]);
  for (let num of arr) {
    sum += num;
    if (prefixSum.has(sum - k)) {
      count += prefixSum.get(sum - k);
    } else {
      prefixSum.set(sum, (prefixSum.get(sum) || 0) + 1);
    }
  }
  return count;
}
console.log(prefixSumArray([3, 4, 7, 2, -3, 1, 4, 2], 7));

// 4. Kadane’s Algorithm (Max Subarray Sum)

// 👉 Question:
// Find the maximum subarray sum in arr = [-2,1,-3,4,-1,2,1,-5,4].
function maxSubArraySum(arr) {
  let maxSum = arr[0],
    curr = arr[0];
  for (let i = 1; i < arr.length; i++) {
    curr = Math.max(arr[i], curr + arr[i]);
    maxSum = Math.max(maxSum, curr);
  }
  return maxSum;
}
console.log(maxSubArraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

// 5. Subarray with Product Constraint (Two Pointers)

// 👉 Question:
// Count all contiguous subarrays where the product is less than k = 100 in arr = [10, 5, 2, 6]

function productSubArray(arr, k) {
  if (k <= 1) return 0;

  let l = 0;
  let prod = 1;
  let count = 0;

  for (let r = 0; r < arr.length; r++) {
    prod *= arr[r];

    while (prod >= k) {
      prod /= arr[l++];
    }
    count += r - l + 1;
  }

  return count;
}
console.log(productSubArray([10, 5, 2, 6], 100));

// 6. Longest Subarray with 0 Sum
// 👉 Question:
// Find the length of the longest subarray with sum = 0 in arr = [15, -2, 2, -8, 1, 7, 10, 23].
function longestSubArray(arr) {
  let prefixSum = 0;
  let maxLen = 0;
  const map = new Map(); // sum -> first index

  for (let i = 0; i < arr.length; i++) {
    prefixSum += arr[i];

    if (prefixSum === 0) {
      maxLen = i + 1; // subarray from start
    }

    if (map.has(prefixSum)) {
      // found earlier → subarray [map.get(prefixSum)+1 ... i]
      maxLen = Math.max(maxLen, i - map.get(prefixSum));
    } else {
      // store only the first occurrence
      map.set(prefixSum, i);
    }
  }

  return maxLen;
}
