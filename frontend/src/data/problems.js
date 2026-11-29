export const PROBLEMS = {
  "two-sum": {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    category: "Array • Hash Table",
    description: {
      text: "Given an array of integers nums and an integer target, return indices of the two numbers in the array such that they add up to target.",
      notes: [
        "You may assume that each input would have exactly one solution, and you may not use the same element twice.",
        "You can return the answer in any order.",
      ],
    },
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
      },
      {
        input: "nums = [3,3], target = 6",
        output: "[0,1]",
      },
    ],
    constraints: [
      "2 ≤ nums.length ≤ 10⁴",
      "-10⁹ ≤ nums[i] ≤ 10⁹",
      "-10⁹ ≤ target ≤ 10⁹",
      "Only one valid answer exists",
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {
  // Write your solution here
  
}

// Test cases
console.log(twoSum([2, 7, 11, 15], 9)); // Expected: [0, 1]
console.log(twoSum([3, 2, 4], 6)); // Expected: [1, 2]
console.log(twoSum([3, 3], 6)); // Expected: [0, 1]`,
      python: `def twoSum(nums, target):
    # Write your solution here
    pass

# Test cases
print(twoSum([2, 7, 11, 15], 9))  # Expected: [0, 1]
print(twoSum([3, 2, 4], 6))  # Expected: [1, 2]
print(twoSum([3, 3], 6))  # Expected: [0, 1]`,
      java: `import java.util.*;

class Main {
    public static int[] twoSum(int[] nums, int target) {
        // Write your solution here
        
        return new int[0];
    }
    
    public static void main(String[] args) {
        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9))); // Expected: [0, 1]
        System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6))); // Expected: [1, 2]
        System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6))); // Expected: [0, 1]
    }
}`,
      c: `#include <stdio.h>
#include <stdlib.h>

// Returns a malloc'd array of 2 indices; caller must free it
int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    // Write your solution here
    *returnSize = 0;
    return NULL;
}

int main() {
    int returnSize;

    int nums1[] = {2, 7, 11, 15};
    int* result1 = twoSum(nums1, 4, 9, &returnSize);
    if (result1) { printf("[%d, %d]\\n", result1[0], result1[1]); free(result1); } // Expected: [0, 1]

    int nums2[] = {3, 2, 4};
    int* result2 = twoSum(nums2, 3, 6, &returnSize);
    if (result2) { printf("[%d, %d]\\n", result2[0], result2[1]); free(result2); } // Expected: [1, 2]

    int nums3[] = {3, 3};
    int* result3 = twoSum(nums3, 2, 6, &returnSize);
    if (result3) { printf("[%d, %d]\\n", result3[0], result3[1]); free(result3); } // Expected: [0, 1]

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    // Write your solution here
    
    return {};
}

int main() {
    vector<int> nums1 = {2, 7, 11, 15};
    vector<int> r1 = twoSum(nums1, 9);
    cout << "[" << r1[0] << ", " << r1[1] << "]" << endl; // Expected: [0, 1]

    vector<int> nums2 = {3, 2, 4};
    vector<int> r2 = twoSum(nums2, 6);
    cout << "[" << r2[0] << ", " << r2[1] << "]" << endl; // Expected: [1, 2]

    vector<int> nums3 = {3, 3};
    vector<int> r3 = twoSum(nums3, 6);
    cout << "[" << r3[0] << ", " << r3[1] << "]" << endl; // Expected: [0, 1]

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[0,1]\n[1,2]\n[0,1]",
      python: "[0, 1]\n[1, 2]\n[0, 1]",
      java: "[0, 1]\n[1, 2]\n[0, 1]",
      c: "[0, 1]\n[1, 2]\n[0, 1]",
      cpp: "[0, 1]\n[1, 2]\n[0, 1]",
    },
  },

  "reverse-string": {
    id: "reverse-string",
    title: "Reverse String",
    difficulty: "Easy",
    category: "String • Two Pointers",
    description: {
      text: "Write a function that reverses a string. The input string is given as an array of characters s.",
      notes: ["You must do this by modifying the input array in-place with O(1) extra memory."],
    },
    examples: [
      {
        input: 's = ["h","e","l","l","o"]',
        output: '["o","l","l","e","h"]',
      },
      {
        input: 's = ["H","a","n","n","a","h"]',
        output: '["h","a","n","n","a","H"]',
      },
    ],
    constraints: ["1 ≤ s.length ≤ 10⁵", "s[i] is a printable ascii character"],
    starterCode: {
      javascript: `function reverseString(s) {
  // Write your solution here
  
}

// Test cases
let test1 = ["h","e","l","l","o"];
reverseString(test1);
console.log(test1); // Expected: ["o","l","l","e","h"]

let test2 = ["H","a","n","n","a","h"];
reverseString(test2);
console.log(test2); // Expected: ["h","a","n","n","a","H"]`,
      python: `def reverseString(s):
    # Write your solution here
    pass

# Test cases
test1 = ["h","e","l","l","o"]
reverseString(test1)
print(test1)  # Expected: ["o","l","l","e","h"]

test2 = ["H","a","n","n","a","h"]
reverseString(test2)
print(test2)  # Expected: ["h","a","n","n","a","H"]`,
      java: `import java.util.*;

class Main {
    public static void reverseString(char[] s) {
        // Write your solution here
        
    }
    
    public static void main(String[] args) {
        char[] test1 = {'h','e','l','l','o'};
        reverseString(test1);
        System.out.println(Arrays.toString(test1)); // Expected: [o, l, l, e, h]
        
        char[] test2 = {'H','a','n','n','a','h'};
        reverseString(test2);
        System.out.println(Arrays.toString(test2)); // Expected: [h, a, n, n, a, H]
    }
}`,
      c: `#include <stdio.h>
#include <string.h>

void reverseString(char* s, int sSize) {
    // Write your solution here
    
}

void printArray(char* s, int size) {
    printf("[");
    for (int i = 0; i < size; i++) {
        printf("%c", s[i]);
        if (i < size - 1) printf(", ");
    }
    printf("]\\n");
}

int main() {
    char test1[] = {'h','e','l','l','o'};
    reverseString(test1, 5);
    printArray(test1, 5); // Expected: [o, l, l, e, h]

    char test2[] = {'H','a','n','n','a','h'};
    reverseString(test2, 6);
    printArray(test2, 6); // Expected: [h, a, n, n, a, H]

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

void reverseString(vector<char>& s) {
    // Write your solution here
    
}

void printArray(vector<char>& s) {
    cout << "[";
    for (int i = 0; i < s.size(); i++) {
        cout << s[i];
        if (i < s.size() - 1) cout << ", ";
    }
    cout << "]" << endl;
}

int main() {
    vector<char> test1 = {'h','e','l','l','o'};
    reverseString(test1);
    printArray(test1); // Expected: [o, l, l, e, h]

    vector<char> test2 = {'H','a','n','n','a','h'};
    reverseString(test2);
    printArray(test2); // Expected: [h, a, n, n, a, H]

    return 0;
}`,
    },
    expectedOutput: {
      javascript: '["o","l","l","e","h"]\n["h","a","n","n","a","H"]',
      python: "['o', 'l', 'l', 'e', 'h']\n['h', 'a', 'n', 'n', 'a', 'H']",
      java: "[o, l, l, e, h]\n[h, a, n, n, a, H]",
      c: "[o, l, l, e, h]\n[h, a, n, n, a, H]",
      cpp: "[o, l, l, e, h]\n[h, a, n, n, a, H]",
    },
  },

  "valid-palindrome": {
    id: "valid-palindrome",
    title: "Valid Palindrome",
    difficulty: "Easy",
    category: "String • Two Pointers",
    description: {
      text: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.",
      notes: ["Given a string s, return true if it is a palindrome, or false otherwise."],
    },
    examples: [
      {
        input: 's = "A man, a plan, a canal: Panama"',
        output: "true",
        explanation: '"amanaplanacanalpanama" is a palindrome.',
      },
      {
        input: 's = "race a car"',
        output: "false",
        explanation: '"raceacar" is not a palindrome.',
      },
      {
        input: 's = " "',
        output: "true",
        explanation:
          's is an empty string "" after removing non-alphanumeric characters. Since an empty string reads the same forward and backward, it is a palindrome.',
      },
    ],
    constraints: ["1 ≤ s.length ≤ 2 * 10⁵", "s consists only of printable ASCII characters"],
    starterCode: {
      javascript: `function isPalindrome(s) {
  // Write your solution here
  
}

// Test cases
console.log(isPalindrome("A man, a plan, a canal: Panama")); // Expected: true
console.log(isPalindrome("race a car")); // Expected: false
console.log(isPalindrome(" ")); // Expected: true`,
      python: `def isPalindrome(s):
    # Write your solution here
    pass

# Test cases
print(isPalindrome("A man, a plan, a canal: Panama"))  # Expected: True
print(isPalindrome("race a car"))  # Expected: False
print(isPalindrome(" "))  # Expected: True`,
      java: `class Main {
    public static boolean isPalindrome(String s) {
        // Write your solution here
        
        return false;
    }
    
    public static void main(String[] args) {
        System.out.println(isPalindrome("A man, a plan, a canal: Panama")); // Expected: true
        System.out.println(isPalindrome("race a car")); // Expected: false
        System.out.println(isPalindrome(" ")); // Expected: true
    }
}`,
      c: `#include <stdio.h>
#include <string.h>
#include <ctype.h>
#include <stdbool.h>

bool isPalindrome(char* s) {
    // Write your solution here
    
    return false;
}

int main() {
    printf("%s\\n", isPalindrome("A man, a plan, a canal: Panama") ? "true" : "false"); // Expected: true
    printf("%s\\n", isPalindrome("race a car") ? "true" : "false"); // Expected: false
    printf("%s\\n", isPalindrome(" ") ? "true" : "false"); // Expected: true

    return 0;
}`,
      cpp: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

bool isPalindrome(string s) {
    // Write your solution here
    
    return false;
}

int main() {
    cout << (isPalindrome("A man, a plan, a canal: Panama") ? "true" : "false") << endl; // Expected: true
    cout << (isPalindrome("race a car") ? "true" : "false") << endl; // Expected: false
    cout << (isPalindrome(" ") ? "true" : "false") << endl; // Expected: true

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "true\nfalse\ntrue",
      python: "True\nFalse\nTrue",
      java: "true\nfalse\ntrue",
      c: "true\nfalse\ntrue",
      cpp: "true\nfalse\ntrue",
    },
  },

  "maximum-subarray": {
    id: "maximum-subarray",
    title: "Maximum Subarray",
    difficulty: "Medium",
    category: "Array • Dynamic Programming",
    description: {
      text: "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
      notes: [],
    },
    examples: [
      {
        input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        output: "6",
        explanation: "The subarray [4,-1,2,1] has the largest sum 6.",
      },
      {
        input: "nums = [1]",
        output: "1",
        explanation: "The subarray [1] has the largest sum 1.",
      },
      {
        input: "nums = [5,4,-1,7,8]",
        output: "23",
        explanation: "The subarray [5,4,-1,7,8] has the largest sum 23.",
      },
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁵", "-10⁴ ≤ nums[i] ≤ 10⁴"],
    starterCode: {
      javascript: `function maxSubArray(nums) {
  // Write your solution here
  
}

// Test cases
console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4])); // Expected: 6
console.log(maxSubArray([1])); // Expected: 1
console.log(maxSubArray([5,4,-1,7,8])); // Expected: 23`,
      python: `def maxSubArray(nums):
    # Write your solution here
    pass

# Test cases
print(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]))  # Expected: 6
print(maxSubArray([1]))  # Expected: 1
print(maxSubArray([5,4,-1,7,8]))  # Expected: 23`,
      java: `class Main {
    public static int maxSubArray(int[] nums) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(maxSubArray(new int[]{-2,1,-3,4,-1,2,1,-5,4})); // Expected: 6
        System.out.println(maxSubArray(new int[]{1})); // Expected: 1
        System.out.println(maxSubArray(new int[]{5,4,-1,7,8})); // Expected: 23
    }
}`,
      c: `#include <stdio.h>

int maxSubArray(int* nums, int numsSize) {
    // Write your solution here
    
    return 0;
}

int main() {
    int nums1[] = {-2,1,-3,4,-1,2,1,-5,4};
    printf("%d\\n", maxSubArray(nums1, 9)); // Expected: 6

    int nums2[] = {1};
    printf("%d\\n", maxSubArray(nums2, 1)); // Expected: 1

    int nums3[] = {5,4,-1,7,8};
    printf("%d\\n", maxSubArray(nums3, 5)); // Expected: 23

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int maxSubArray(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> nums1 = {-2,1,-3,4,-1,2,1,-5,4};
    cout << maxSubArray(nums1) << endl; // Expected: 6

    vector<int> nums2 = {1};
    cout << maxSubArray(nums2) << endl; // Expected: 1

    vector<int> nums3 = {5,4,-1,7,8};
    cout << maxSubArray(nums3) << endl; // Expected: 23

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "6\n1\n23",
      python: "6\n1\n23",
      java: "6\n1\n23",
      c: "6\n1\n23",
      cpp: "6\n1\n23",
    },
  },

  "container-with-most-water": {
    id: "container-with-most-water",
    title: "Container With Most Water",
    difficulty: "Medium",
    category: "Array • Two Pointers",
    description: {
      text: "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).",
      notes: [
        "Find two lines that together with the x-axis form a container, such that the container contains the most water.",
        "Return the maximum amount of water a container can store.",
        "Notice that you may not slant the container.",
      ],
    },
    examples: [
      {
        input: "height = [1,8,6,2,5,4,8,3,7]",
        output: "49",
        explanation:
          "The vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. In this case, the max area of water the container can contain is 49.",
      },
      {
        input: "height = [1,1]",
        output: "1",
      },
    ],
    constraints: ["n == height.length", "2 ≤ n ≤ 10⁵", "0 ≤ height[i] ≤ 10⁴"],
    starterCode: {
      javascript: `function maxArea(height) {
  // Write your solution here
  
}

// Test cases
console.log(maxArea([1,8,6,2,5,4,8,3,7])); // Expected: 49
console.log(maxArea([1,1])); // Expected: 1`,
      python: `def maxArea(height):
    # Write your solution here
    pass

# Test cases
print(maxArea([1,8,6,2,5,4,8,3,7]))  # Expected: 49
print(maxArea([1,1]))  # Expected: 1`,
      java: `class Main {
    public static int maxArea(int[] height) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(maxArea(new int[]{1,8,6,2,5,4,8,3,7})); // Expected: 49
        System.out.println(maxArea(new int[]{1,1})); // Expected: 1
    }
}`,
      c: `#include <stdio.h>

int maxArea(int* height, int heightSize) {
    // Write your solution here
    
    return 0;
}

int main() {
    int height1[] = {1,8,6,2,5,4,8,3,7};
    printf("%d\\n", maxArea(height1, 9)); // Expected: 49

    int height2[] = {1,1};
    printf("%d\\n", maxArea(height2, 2)); // Expected: 1

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int maxArea(vector<int>& height) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> height1 = {1,8,6,2,5,4,8,3,7};
    cout << maxArea(height1) << endl; // Expected: 49

    vector<int> height2 = {1,1};
    cout << maxArea(height2) << endl; // Expected: 1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "49\n1",
      python: "49\n1",
      java: "49\n1",
      c: "49\n1",
      cpp: "49\n1",
    },
  },

  "valid-parentheses": {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Easy",
    category: "String • Stack",
    description: {
      text: "Given a string s made only of the characters '(', ')', '[', ']', '{' and '}', decide whether the brackets in it are balanced.",
      notes: [
        "Every opening bracket must be closed by a bracket of the same type, and brackets must close in the reverse order they were opened.",
        "Every closing bracket must have a matching opening bracket before it.",
      ],
    },
    examples: [
      {
        input: "s = \"()\"",
        output: "true",
      },
      {
        input: "s = \"()[]{}\"",
        output: "true",
      },
      {
        input: "s = \"(]\"",
        output: "false",
        explanation: "The ']' closes a '(' bracket, which is the wrong type.",
      },
      {
        input: "s = \"([])\"",
        output: "true",
      },
    ],
    constraints: [
      "1 ≤ s.length ≤ 10⁴",
      "s contains only the characters ()[]{}",
    ],
    starterCode: {
      javascript: `function isValid(s) {
  // Write your solution here
  
}

// Test cases
console.log(isValid("()")); // Expected: true
console.log(isValid("()[]{}")); // Expected: true
console.log(isValid("(]")); // Expected: false
console.log(isValid("([])")); // Expected: true`,
      python: `def isValid(s):
    # Write your solution here
    pass

# Test cases
print(isValid("()"))  # Expected: True
print(isValid("()[]{}"))  # Expected: True
print(isValid("(]"))  # Expected: False
print(isValid("([])"))  # Expected: True`,
      java: `import java.util.*;

class Main {
    public static boolean isValid(String s) {
        // Write your solution here
        
        return false;
    }
    
    public static void main(String[] args) {
        System.out.println(isValid("()")); // Expected: true
        System.out.println(isValid("()[]{}")); // Expected: true
        System.out.println(isValid("(]")); // Expected: false
        System.out.println(isValid("([])")); // Expected: true
    }
}`,
      c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

bool isValid(char* s) {
    // Write your solution here
    
    return false;
}

int main() {
    printf("%s\\n", isValid("()") ? "true" : "false"); // Expected: true
    printf("%s\\n", isValid("()[]{}") ? "true" : "false"); // Expected: true
    printf("%s\\n", isValid("(]") ? "true" : "false"); // Expected: false
    printf("%s\\n", isValid("([])") ? "true" : "false"); // Expected: true

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <stack>
using namespace std;

bool isValid(string s) {
    // Write your solution here
    
    return false;
}

int main() {
    cout << (isValid("()") ? "true" : "false") << endl; // Expected: true
    cout << (isValid("()[]{}") ? "true" : "false") << endl; // Expected: true
    cout << (isValid("(]") ? "true" : "false") << endl; // Expected: false
    cout << (isValid("([])") ? "true" : "false") << endl; // Expected: true

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "true\ntrue\nfalse\ntrue",
      python: "True\nTrue\nFalse\nTrue",
      java: "true\ntrue\nfalse\ntrue",
      c: "true\ntrue\nfalse\ntrue",
      cpp: "true\ntrue\nfalse\ntrue",
    },
  },

  "best-time-to-buy-and-sell-stock": {
    id: "best-time-to-buy-and-sell-stock",
    title: "Best Time to Buy and Sell Stock",
    difficulty: "Easy",
    category: "Array • Greedy",
    description: {
      text: "You are given an array prices where prices[i] is a stock's price on day i. Pick one day to buy and a later day to sell, and return the largest profit you can make.",
      notes: [
        "If no profitable trade exists, return 0.",
      ],
    },
    examples: [
      {
        input: "prices = [7,1,5,3,6,4]",
        output: "5",
        explanation: "Buy on day 2 (price 1) and sell on day 5 (price 6) for a profit of 5.",
      },
      {
        input: "prices = [7,6,4,3,1]",
        output: "0",
        explanation: "Prices only fall, so no trade makes money.",
      },
    ],
    constraints: [
      "1 ≤ prices.length ≤ 10⁵",
      "0 ≤ prices[i] ≤ 10⁴",
    ],
    starterCode: {
      javascript: `function maxProfit(prices) {
  // Write your solution here
  
}

// Test cases
console.log(maxProfit([7, 1, 5, 3, 6, 4])); // Expected: 5
console.log(maxProfit([7, 6, 4, 3, 1])); // Expected: 0`,
      python: `def maxProfit(prices):
    # Write your solution here
    pass

# Test cases
print(maxProfit([7, 1, 5, 3, 6, 4]))  # Expected: 5
print(maxProfit([7, 6, 4, 3, 1]))  # Expected: 0`,
      java: `import java.util.*;

class Main {
    public static int maxProfit(int[] prices) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(maxProfit(new int[]{7, 1, 5, 3, 6, 4})); // Expected: 5
        System.out.println(maxProfit(new int[]{7, 6, 4, 3, 1})); // Expected: 0
    }
}`,
      c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

int maxProfit(int* prices, int pricesSize) {
    // Write your solution here
    
    return 0;
}

int main() {
    int prices1[] = {7, 1, 5, 3, 6, 4};
    printf("%d\\n", maxProfit(prices1, 6)); // Expected: 5

    int prices2[] = {7, 6, 4, 3, 1};
    printf("%d\\n", maxProfit(prices2, 5)); // Expected: 0

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int maxProfit(vector<int>& prices) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> prices1 = {7, 1, 5, 3, 6, 4};
    cout << maxProfit(prices1) << endl; // Expected: 5

    vector<int> prices2 = {7, 6, 4, 3, 1};
    cout << maxProfit(prices2) << endl; // Expected: 0

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "5\n0",
      python: "5\n0",
      java: "5\n0",
      c: "5\n0",
      cpp: "5\n0",
    },
  },

  "contains-duplicate": {
    id: "contains-duplicate",
    title: "Contains Duplicate",
    difficulty: "Easy",
    category: "Array • Hash Table",
    description: {
      text: "Given an integer array nums, return true if any value appears at least twice, and false if every element is distinct.",
      notes: [],
    },
    examples: [
      {
        input: "nums = [1,2,3,1]",
        output: "true",
        explanation: "1 appears at index 0 and index 3.",
      },
      {
        input: "nums = [1,2,3,4]",
        output: "false",
      },
      {
        input: "nums = [1,1,1,3,3,4,3,2,4,2]",
        output: "true",
      },
    ],
    constraints: [
      "1 ≤ nums.length ≤ 10⁵",
      "-10⁹ ≤ nums[i] ≤ 10⁹",
    ],
    starterCode: {
      javascript: `function containsDuplicate(nums) {
  // Write your solution here
  
}

// Test cases
console.log(containsDuplicate([1, 2, 3, 1])); // Expected: true
console.log(containsDuplicate([1, 2, 3, 4])); // Expected: false
console.log(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])); // Expected: true`,
      python: `def containsDuplicate(nums):
    # Write your solution here
    pass

# Test cases
print(containsDuplicate([1, 2, 3, 1]))  # Expected: True
print(containsDuplicate([1, 2, 3, 4]))  # Expected: False
print(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2]))  # Expected: True`,
      java: `import java.util.*;

class Main {
    public static boolean containsDuplicate(int[] nums) {
        // Write your solution here
        
        return false;
    }
    
    public static void main(String[] args) {
        System.out.println(containsDuplicate(new int[]{1, 2, 3, 1})); // Expected: true
        System.out.println(containsDuplicate(new int[]{1, 2, 3, 4})); // Expected: false
        System.out.println(containsDuplicate(new int[]{1, 1, 1, 3, 3, 4, 3, 2, 4, 2})); // Expected: true
    }
}`,
      c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

bool containsDuplicate(int* nums, int numsSize) {
    // Write your solution here
    
    return false;
}

int main() {
    int nums1[] = {1, 2, 3, 1};
    printf("%s\\n", containsDuplicate(nums1, 4) ? "true" : "false"); // Expected: true

    int nums2[] = {1, 2, 3, 4};
    printf("%s\\n", containsDuplicate(nums2, 4) ? "true" : "false"); // Expected: false

    int nums3[] = {1, 1, 1, 3, 3, 4, 3, 2, 4, 2};
    printf("%s\\n", containsDuplicate(nums3, 10) ? "true" : "false"); // Expected: true

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <unordered_set>
using namespace std;

bool containsDuplicate(vector<int>& nums) {
    // Write your solution here
    
    return false;
}

int main() {
    vector<int> nums1 = {1, 2, 3, 1};
    cout << (containsDuplicate(nums1) ? "true" : "false") << endl; // Expected: true

    vector<int> nums2 = {1, 2, 3, 4};
    cout << (containsDuplicate(nums2) ? "true" : "false") << endl; // Expected: false

    vector<int> nums3 = {1, 1, 1, 3, 3, 4, 3, 2, 4, 2};
    cout << (containsDuplicate(nums3) ? "true" : "false") << endl; // Expected: true

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "true\nfalse\ntrue",
      python: "True\nFalse\nTrue",
      java: "true\nfalse\ntrue",
      c: "true\nfalse\ntrue",
      cpp: "true\nfalse\ntrue",
    },
  },

  "climbing-stairs": {
    id: "climbing-stairs",
    title: "Climbing Stairs",
    difficulty: "Easy",
    category: "Math • Dynamic Programming",
    description: {
      text: "A staircase has n steps. Each move you climb either 1 or 2 steps. Return the number of distinct ways to reach the top.",
      notes: [],
    },
    examples: [
      {
        input: "n = 2",
        output: "2",
        explanation: "1 + 1, or 2.",
      },
      {
        input: "n = 3",
        output: "3",
        explanation: "1 + 1 + 1, 1 + 2, or 2 + 1.",
      },
      {
        input: "n = 5",
        output: "8",
      },
    ],
    constraints: [
      "1 ≤ n ≤ 45",
    ],
    starterCode: {
      javascript: `function climbStairs(n) {
  // Write your solution here
  
}

// Test cases
console.log(climbStairs(2)); // Expected: 2
console.log(climbStairs(3)); // Expected: 3
console.log(climbStairs(5)); // Expected: 8`,
      python: `def climbStairs(n):
    # Write your solution here
    pass

# Test cases
print(climbStairs(2))  # Expected: 2
print(climbStairs(3))  # Expected: 3
print(climbStairs(5))  # Expected: 8`,
      java: `import java.util.*;

class Main {
    public static int climbStairs(int n) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(climbStairs(2)); // Expected: 2
        System.out.println(climbStairs(3)); // Expected: 3
        System.out.println(climbStairs(5)); // Expected: 8
    }
}`,
      c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

int climbStairs(int n) {
    // Write your solution here
    
    return 0;
}

int main() {
    printf("%d\\n", climbStairs(2)); // Expected: 2
    printf("%d\\n", climbStairs(3)); // Expected: 3
    printf("%d\\n", climbStairs(5)); // Expected: 8

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int climbStairs(int n) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << climbStairs(2) << endl; // Expected: 2
    cout << climbStairs(3) << endl; // Expected: 3
    cout << climbStairs(5) << endl; // Expected: 8

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "2\n3\n8",
      python: "2\n3\n8",
      java: "2\n3\n8",
      c: "2\n3\n8",
      cpp: "2\n3\n8",
    },
  },

  "binary-search": {
    id: "binary-search",
    title: "Binary Search",
    difficulty: "Easy",
    category: "Array • Binary Search",
    description: {
      text: "Given an array nums sorted in ascending order and an integer target, return the index of target in nums, or -1 if it is not there.",
      notes: [
        "Your solution should run in O(log n) time.",
      ],
    },
    examples: [
      {
        input: "nums = [-1,0,3,5,9,12], target = 9",
        output: "4",
        explanation: "9 is at index 4.",
      },
      {
        input: "nums = [-1,0,3,5,9,12], target = 2",
        output: "-1",
        explanation: "2 is not in the array.",
      },
      {
        input: "nums = [5], target = 5",
        output: "0",
      },
    ],
    constraints: [
      "1 ≤ nums.length ≤ 10⁴",
      "All values in nums are distinct",
      "nums is sorted in ascending order",
    ],
    starterCode: {
      javascript: `function search(nums, target) {
  // Write your solution here
  
}

// Test cases
console.log(search([-1, 0, 3, 5, 9, 12], 9)); // Expected: 4
console.log(search([-1, 0, 3, 5, 9, 12], 2)); // Expected: -1
console.log(search([5], 5)); // Expected: 0`,
      python: `def search(nums, target):
    # Write your solution here
    pass

# Test cases
print(search([-1, 0, 3, 5, 9, 12], 9))  # Expected: 4
print(search([-1, 0, 3, 5, 9, 12], 2))  # Expected: -1
print(search([5], 5))  # Expected: 0`,
      java: `import java.util.*;

class Main {
    public static int search(int[] nums, int target) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(search(new int[]{-1, 0, 3, 5, 9, 12}, 9)); // Expected: 4
        System.out.println(search(new int[]{-1, 0, 3, 5, 9, 12}, 2)); // Expected: -1
        System.out.println(search(new int[]{5}, 5)); // Expected: 0
    }
}`,
      c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

int search(int* nums, int numsSize, int target) {
    // Write your solution here
    
    return 0;
}

int main() {
    int nums1[] = {-1, 0, 3, 5, 9, 12};
    printf("%d\\n", search(nums1, 6, 9)); // Expected: 4

    int nums2[] = {-1, 0, 3, 5, 9, 12};
    printf("%d\\n", search(nums2, 6, 2)); // Expected: -1

    int nums3[] = {5};
    printf("%d\\n", search(nums3, 1, 5)); // Expected: 0

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int search(vector<int>& nums, int target) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> nums1 = {-1, 0, 3, 5, 9, 12};
    cout << search(nums1, 9) << endl; // Expected: 4

    vector<int> nums2 = {-1, 0, 3, 5, 9, 12};
    cout << search(nums2, 2) << endl; // Expected: -1

    vector<int> nums3 = {5};
    cout << search(nums3, 5) << endl; // Expected: 0

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "4\n-1\n0",
      python: "4\n-1\n0",
      java: "4\n-1\n0",
      c: "4\n-1\n0",
      cpp: "4\n-1\n0",
    },
  },

  "longest-substring-without-repeating-characters": {
    id: "longest-substring-without-repeating-characters",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    category: "String • Sliding Window",
    description: {
      text: "Given a string s, return the length of the longest substring that contains no repeated character.",
      notes: [
        "A substring is a contiguous run of characters, not a subsequence.",
      ],
    },
    examples: [
      {
        input: "s = \"abcabcbb\"",
        output: "3",
        explanation: "The longest such substring is \"abc\".",
      },
      {
        input: "s = \"bbbbb\"",
        output: "1",
      },
      {
        input: "s = \"pwwkew\"",
        output: "3",
        explanation: "\"wke\" has length 3. \"pwke\" is a subsequence, not a substring.",
      },
    ],
    constraints: [
      "0 ≤ s.length ≤ 5 * 10⁴",
      "s consists of English letters, digits, symbols and spaces",
    ],
    starterCode: {
      javascript: `function lengthOfLongestSubstring(s) {
  // Write your solution here
  
}

// Test cases
console.log(lengthOfLongestSubstring("abcabcbb")); // Expected: 3
console.log(lengthOfLongestSubstring("bbbbb")); // Expected: 1
console.log(lengthOfLongestSubstring("pwwkew")); // Expected: 3`,
      python: `def lengthOfLongestSubstring(s):
    # Write your solution here
    pass

# Test cases
print(lengthOfLongestSubstring("abcabcbb"))  # Expected: 3
print(lengthOfLongestSubstring("bbbbb"))  # Expected: 1
print(lengthOfLongestSubstring("pwwkew"))  # Expected: 3`,
      java: `import java.util.*;

class Main {
    public static int lengthOfLongestSubstring(String s) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(lengthOfLongestSubstring("abcabcbb")); // Expected: 3
        System.out.println(lengthOfLongestSubstring("bbbbb")); // Expected: 1
        System.out.println(lengthOfLongestSubstring("pwwkew")); // Expected: 3
    }
}`,
      c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

int lengthOfLongestSubstring(char* s) {
    // Write your solution here
    
    return 0;
}

int main() {
    printf("%d\\n", lengthOfLongestSubstring("abcabcbb")); // Expected: 3
    printf("%d\\n", lengthOfLongestSubstring("bbbbb")); // Expected: 1
    printf("%d\\n", lengthOfLongestSubstring("pwwkew")); // Expected: 3

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int lengthOfLongestSubstring(string s) {
    // Write your solution here
    
    return 0;
}

int main() {
    cout << lengthOfLongestSubstring("abcabcbb") << endl; // Expected: 3
    cout << lengthOfLongestSubstring("bbbbb") << endl; // Expected: 1
    cout << lengthOfLongestSubstring("pwwkew") << endl; // Expected: 3

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "3\n1\n3",
      python: "3\n1\n3",
      java: "3\n1\n3",
      c: "3\n1\n3",
      cpp: "3\n1\n3",
    },
  },

  "product-of-array-except-self": {
    id: "product-of-array-except-self",
    title: "Product of Array Except Self",
    difficulty: "Medium",
    category: "Array • Prefix Sum",
    description: {
      text: "Given an integer array nums, return an array answer where answer[i] is the product of every element of nums except nums[i].",
      notes: [
        "Solve it in O(n) time without using division.",
        "Every product fits in a 32-bit integer.",
      ],
    },
    examples: [
      {
        input: "nums = [1,2,3,4]",
        output: "[24,12,8,6]",
        explanation: "answer[0] = 2 * 3 * 4 = 24, answer[1] = 1 * 3 * 4 = 12, and so on.",
      },
      {
        input: "nums = [2,3,4,5]",
        output: "[60,40,30,24]",
      },
      {
        input: "nums = [1,2,0,4]",
        output: "[0,0,8,0]",
      },
    ],
    constraints: [
      "2 ≤ nums.length ≤ 10⁵",
      "-30 ≤ nums[i] ≤ 30",
    ],
    starterCode: {
      javascript: `function productExceptSelf(nums) {
  // Write your solution here
  
}

// Test cases
console.log(productExceptSelf([1, 2, 3, 4])); // Expected: [24, 12, 8, 6]
console.log(productExceptSelf([2, 3, 4, 5])); // Expected: [60, 40, 30, 24]
console.log(productExceptSelf([1, 2, 0, 4])); // Expected: [0, 0, 8, 0]`,
      python: `def productExceptSelf(nums):
    # Write your solution here
    pass

# Test cases
print(productExceptSelf([1, 2, 3, 4]))  # Expected: [24, 12, 8, 6]
print(productExceptSelf([2, 3, 4, 5]))  # Expected: [60, 40, 30, 24]
print(productExceptSelf([1, 2, 0, 4]))  # Expected: [0, 0, 8, 0]`,
      java: `import java.util.*;

class Main {
    public static int[] productExceptSelf(int[] nums) {
        // Write your solution here
        
        return new int[0];
    }
    
    public static void main(String[] args) {
        System.out.println(Arrays.toString(productExceptSelf(new int[]{1, 2, 3, 4}))); // Expected: [24, 12, 8, 6]
        System.out.println(Arrays.toString(productExceptSelf(new int[]{2, 3, 4, 5}))); // Expected: [60, 40, 30, 24]
        System.out.println(Arrays.toString(productExceptSelf(new int[]{1, 2, 0, 4}))); // Expected: [0, 0, 8, 0]
    }
}`,
      c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

void printArray(int* arr, int size) {
    printf("[");
    for (int i = 0; i < size; i++) printf(i ? ", %d" : "%d", arr[i]);
    printf("]\\n");
}

// Returns a malloc'd array and sets *returnSize to its length; the caller frees it
int* productExceptSelf(int* nums, int numsSize, int* returnSize) {
    // Write your solution here
    *returnSize = 0;
    return NULL;
}

int main() {
    int nums1[] = {1, 2, 3, 4};
    int size1;
    int* result1 = productExceptSelf(nums1, 4, &size1);
    printArray(result1, size1); // Expected: [24, 12, 8, 6]
    free(result1);

    int nums2[] = {2, 3, 4, 5};
    int size2;
    int* result2 = productExceptSelf(nums2, 4, &size2);
    printArray(result2, size2); // Expected: [60, 40, 30, 24]
    free(result2);

    int nums3[] = {1, 2, 0, 4};
    int size3;
    int* result3 = productExceptSelf(nums3, 4, &size3);
    printArray(result3, size3); // Expected: [0, 0, 8, 0]
    free(result3);

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

void printVector(const vector<int>& v) {
    cout << "[";
    for (size_t i = 0; i < v.size(); i++) cout << (i ? ", " : "") << v[i];
    cout << "]" << endl;
}

vector<int> productExceptSelf(vector<int>& nums) {
    // Write your solution here
    
    return {};
}

int main() {
    vector<int> nums1 = {1, 2, 3, 4};
    printVector(productExceptSelf(nums1)); // Expected: [24, 12, 8, 6]

    vector<int> nums2 = {2, 3, 4, 5};
    printVector(productExceptSelf(nums2)); // Expected: [60, 40, 30, 24]

    vector<int> nums3 = {1, 2, 0, 4};
    printVector(productExceptSelf(nums3)); // Expected: [0, 0, 8, 0]

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[ 24, 12, 8, 6 ]\n[ 60, 40, 30, 24 ]\n[ 0, 0, 8, 0 ]",
      python: "[24, 12, 8, 6]\n[60, 40, 30, 24]\n[0, 0, 8, 0]",
      java: "[24, 12, 8, 6]\n[60, 40, 30, 24]\n[0, 0, 8, 0]",
      c: "[24, 12, 8, 6]\n[60, 40, 30, 24]\n[0, 0, 8, 0]",
      cpp: "[24, 12, 8, 6]\n[60, 40, 30, 24]\n[0, 0, 8, 0]",
    },
  },

  "coin-change": {
    id: "coin-change",
    title: "Coin Change",
    difficulty: "Medium",
    category: "Array • Dynamic Programming",
    description: {
      text: "You are given coin denominations coins and a target amount. Return the fewest coins needed to make up exactly that amount, or -1 if it cannot be done.",
      notes: [
        "You have an unlimited supply of each coin.",
      ],
    },
    examples: [
      {
        input: "coins = [1,2,5], amount = 11",
        output: "3",
        explanation: "11 = 5 + 5 + 1.",
      },
      {
        input: "coins = [2], amount = 3",
        output: "-1",
        explanation: "Coins of 2 can never add up to an odd amount.",
      },
      {
        input: "coins = [1], amount = 0",
        output: "0",
      },
    ],
    constraints: [
      "1 ≤ coins.length ≤ 12",
      "1 ≤ coins[i] ≤ 2³¹ - 1",
      "0 ≤ amount ≤ 10⁴",
    ],
    starterCode: {
      javascript: `function coinChange(coins, amount) {
  // Write your solution here
  
}

// Test cases
console.log(coinChange([1, 2, 5], 11)); // Expected: 3
console.log(coinChange([2], 3)); // Expected: -1
console.log(coinChange([1], 0)); // Expected: 0`,
      python: `def coinChange(coins, amount):
    # Write your solution here
    pass

# Test cases
print(coinChange([1, 2, 5], 11))  # Expected: 3
print(coinChange([2], 3))  # Expected: -1
print(coinChange([1], 0))  # Expected: 0`,
      java: `import java.util.*;

class Main {
    public static int coinChange(int[] coins, int amount) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(coinChange(new int[]{1, 2, 5}, 11)); // Expected: 3
        System.out.println(coinChange(new int[]{2}, 3)); // Expected: -1
        System.out.println(coinChange(new int[]{1}, 0)); // Expected: 0
    }
}`,
      c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

int coinChange(int* coins, int coinsSize, int amount) {
    // Write your solution here
    
    return 0;
}

int main() {
    int coins1[] = {1, 2, 5};
    printf("%d\\n", coinChange(coins1, 3, 11)); // Expected: 3

    int coins2[] = {2};
    printf("%d\\n", coinChange(coins2, 1, 3)); // Expected: -1

    int coins3[] = {1};
    printf("%d\\n", coinChange(coins3, 1, 0)); // Expected: 0

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int coinChange(vector<int>& coins, int amount) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> coins1 = {1, 2, 5};
    cout << coinChange(coins1, 11) << endl; // Expected: 3

    vector<int> coins2 = {2};
    cout << coinChange(coins2, 3) << endl; // Expected: -1

    vector<int> coins3 = {1};
    cout << coinChange(coins3, 0) << endl; // Expected: 0

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "3\n-1\n0",
      python: "3\n-1\n0",
      java: "3\n-1\n0",
      c: "3\n-1\n0",
      cpp: "3\n-1\n0",
    },
  },

  "trapping-rain-water": {
    id: "trapping-rain-water",
    title: "Trapping Rain Water",
    difficulty: "Hard",
    category: "Array • Two Pointers",
    description: {
      text: "Given n non-negative integers describing an elevation map where every bar has width 1, return how many units of rain water the map can hold after it rains.",
      notes: [
        "Water above a bar is limited by the shorter of the tallest bars on its left and right.",
      ],
    },
    examples: [
      {
        input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
        output: "6",
        explanation: "Six units of water settle in the dips between the taller bars.",
      },
      {
        input: "height = [4,2,0,3,2,5]",
        output: "9",
      },
    ],
    constraints: [
      "1 ≤ height.length ≤ 2 * 10⁴",
      "0 ≤ height[i] ≤ 10⁵",
    ],
    starterCode: {
      javascript: `function trap(height) {
  // Write your solution here
  
}

// Test cases
console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])); // Expected: 6
console.log(trap([4, 2, 0, 3, 2, 5])); // Expected: 9`,
      python: `def trap(height):
    # Write your solution here
    pass

# Test cases
print(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]))  # Expected: 6
print(trap([4, 2, 0, 3, 2, 5]))  # Expected: 9`,
      java: `import java.util.*;

class Main {
    public static int trap(int[] height) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(trap(new int[]{0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1})); // Expected: 6
        System.out.println(trap(new int[]{4, 2, 0, 3, 2, 5})); // Expected: 9
    }
}`,
      c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

int trap(int* height, int heightSize) {
    // Write your solution here
    
    return 0;
}

int main() {
    int height1[] = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};
    printf("%d\\n", trap(height1, 12)); // Expected: 6

    int height2[] = {4, 2, 0, 3, 2, 5};
    printf("%d\\n", trap(height2, 6)); // Expected: 9

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int trap(vector<int>& height) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> height1 = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};
    cout << trap(height1) << endl; // Expected: 6

    vector<int> height2 = {4, 2, 0, 3, 2, 5};
    cout << trap(height2) << endl; // Expected: 9

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "6\n9",
      python: "6\n9",
      java: "6\n9",
      c: "6\n9",
      cpp: "6\n9",
    },
  },

  "first-missing-positive": {
    id: "first-missing-positive",
    title: "First Missing Positive",
    difficulty: "Hard",
    category: "Array • Hash Table",
    description: {
      text: "Given an unsorted integer array nums, return the smallest positive integer that does not appear in it.",
      notes: [
        "Aim for O(n) time and O(1) extra space; you may rearrange nums in place.",
      ],
    },
    examples: [
      {
        input: "nums = [1,2,0]",
        output: "3",
        explanation: "1 and 2 are present, so 3 is the first one missing.",
      },
      {
        input: "nums = [3,4,-1,1]",
        output: "2",
      },
      {
        input: "nums = [7,8,9,11,12]",
        output: "1",
        explanation: "1 is missing.",
      },
    ],
    constraints: [
      "1 ≤ nums.length ≤ 10⁵",
      "-2³¹ ≤ nums[i] ≤ 2³¹ - 1",
    ],
    starterCode: {
      javascript: `function firstMissingPositive(nums) {
  // Write your solution here
  
}

// Test cases
console.log(firstMissingPositive([1, 2, 0])); // Expected: 3
console.log(firstMissingPositive([3, 4, -1, 1])); // Expected: 2
console.log(firstMissingPositive([7, 8, 9, 11, 12])); // Expected: 1`,
      python: `def firstMissingPositive(nums):
    # Write your solution here
    pass

# Test cases
print(firstMissingPositive([1, 2, 0]))  # Expected: 3
print(firstMissingPositive([3, 4, -1, 1]))  # Expected: 2
print(firstMissingPositive([7, 8, 9, 11, 12]))  # Expected: 1`,
      java: `import java.util.*;

class Main {
    public static int firstMissingPositive(int[] nums) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(firstMissingPositive(new int[]{1, 2, 0})); // Expected: 3
        System.out.println(firstMissingPositive(new int[]{3, 4, -1, 1})); // Expected: 2
        System.out.println(firstMissingPositive(new int[]{7, 8, 9, 11, 12})); // Expected: 1
    }
}`,
      c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

int firstMissingPositive(int* nums, int numsSize) {
    // Write your solution here
    
    return 0;
}

int main() {
    int nums1[] = {1, 2, 0};
    printf("%d\\n", firstMissingPositive(nums1, 3)); // Expected: 3

    int nums2[] = {3, 4, -1, 1};
    printf("%d\\n", firstMissingPositive(nums2, 4)); // Expected: 2

    int nums3[] = {7, 8, 9, 11, 12};
    printf("%d\\n", firstMissingPositive(nums3, 5)); // Expected: 1

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int firstMissingPositive(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> nums1 = {1, 2, 0};
    cout << firstMissingPositive(nums1) << endl; // Expected: 3

    vector<int> nums2 = {3, 4, -1, 1};
    cout << firstMissingPositive(nums2) << endl; // Expected: 2

    vector<int> nums3 = {7, 8, 9, 11, 12};
    cout << firstMissingPositive(nums3) << endl; // Expected: 1

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "3\n2\n1",
      python: "3\n2\n1",
      java: "3\n2\n1",
      c: "3\n2\n1",
      cpp: "3\n2\n1",
    },
  },

  "largest-rectangle-in-histogram": {
    id: "largest-rectangle-in-histogram",
    title: "Largest Rectangle in Histogram",
    difficulty: "Hard",
    category: "Array • Monotonic Stack",
    description: {
      text: "Given an array heights describing a histogram where every bar has width 1, return the area of the largest rectangle that fits entirely inside the histogram.",
      notes: [
        "The rectangle's height is limited by the shortest bar it spans.",
      ],
    },
    examples: [
      {
        input: "heights = [2,1,5,6,2,3]",
        output: "10",
        explanation: "The bars of height 5 and 6 form a 5 × 2 rectangle with area 10.",
      },
      {
        input: "heights = [2,4]",
        output: "4",
      },
      {
        input: "heights = [6,2,5,4,5,1,6]",
        output: "12",
      },
    ],
    constraints: [
      "1 ≤ heights.length ≤ 10⁵",
      "0 ≤ heights[i] ≤ 10⁴",
    ],
    starterCode: {
      javascript: `function largestRectangleArea(heights) {
  // Write your solution here
  
}

// Test cases
console.log(largestRectangleArea([2, 1, 5, 6, 2, 3])); // Expected: 10
console.log(largestRectangleArea([2, 4])); // Expected: 4
console.log(largestRectangleArea([6, 2, 5, 4, 5, 1, 6])); // Expected: 12`,
      python: `def largestRectangleArea(heights):
    # Write your solution here
    pass

# Test cases
print(largestRectangleArea([2, 1, 5, 6, 2, 3]))  # Expected: 10
print(largestRectangleArea([2, 4]))  # Expected: 4
print(largestRectangleArea([6, 2, 5, 4, 5, 1, 6]))  # Expected: 12`,
      java: `import java.util.*;

class Main {
    public static int largestRectangleArea(int[] heights) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(largestRectangleArea(new int[]{2, 1, 5, 6, 2, 3})); // Expected: 10
        System.out.println(largestRectangleArea(new int[]{2, 4})); // Expected: 4
        System.out.println(largestRectangleArea(new int[]{6, 2, 5, 4, 5, 1, 6})); // Expected: 12
    }
}`,
      c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

int largestRectangleArea(int* heights, int heightsSize) {
    // Write your solution here
    
    return 0;
}

int main() {
    int heights1[] = {2, 1, 5, 6, 2, 3};
    printf("%d\\n", largestRectangleArea(heights1, 6)); // Expected: 10

    int heights2[] = {2, 4};
    printf("%d\\n", largestRectangleArea(heights2, 2)); // Expected: 4

    int heights3[] = {6, 2, 5, 4, 5, 1, 6};
    printf("%d\\n", largestRectangleArea(heights3, 7)); // Expected: 12

    return 0;
}`,
      cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int largestRectangleArea(vector<int>& heights) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> heights1 = {2, 1, 5, 6, 2, 3};
    cout << largestRectangleArea(heights1) << endl; // Expected: 10

    vector<int> heights2 = {2, 4};
    cout << largestRectangleArea(heights2) << endl; // Expected: 4

    vector<int> heights3 = {6, 2, 5, 4, 5, 1, 6};
    cout << largestRectangleArea(heights3) << endl; // Expected: 12

    return 0;
}`,
    },
    expectedOutput: {
      javascript: "10\n4\n12",
      python: "10\n4\n12",
      java: "10\n4\n12",
      c: "10\n4\n12",
      cpp: "10\n4\n12",
    },
  },
};

export const LANGUAGE_CONFIG = {
  javascript: {
    name: "JavaScript",
    icon: "/javascript.png",
    monacoLang: "javascript",
  },
  python: {
    name: "Python",
    icon: "/python.png",
    monacoLang: "python",
  },
  java: {
    name: "Java",
    icon: "/java.png",
    monacoLang: "java",
  },
  c: {
    name: "C",
    icon: "/c.png",
    monacoLang: "c",
  },
  cpp: {
    name: "C++",
    icon: "/cpp.png",
    monacoLang: "cpp",
  },
};