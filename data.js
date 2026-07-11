const DATA = {
  "python": [
    {
      "difficulty": "easy",
      "q": "What is the difference between a list and a tuple in Python?",
      "a": "Lists are mutable and defined with square brackets <code>[]</code>; tuples are immutable and defined with parentheses <code>()</code>. Because tuples can't change, they're hashable and can be used as dictionary keys or set members, and are slightly faster to iterate over.",
      "id": "PY-E-001"
    },
    {
      "difficulty": "easy",
      "q": "What is PEP 8?",
      "a": "PEP 8 is Python's official style guide. It covers naming conventions, indentation (4 spaces), line length (79 chars), and whitespace rules so code stays readable and consistent across projects.",
      "id": "PY-E-002"
    },
    {
      "difficulty": "easy",
      "q": "Explain the difference between <code>is</code> and <code>==</code>.",
      "a": "<code>==</code> compares values for equality, while <code>is</code> compares object identity (whether two references point to the same object in memory). Two equal-valued lists can be <code>==</code> but not <code>is</code>.",
      "id": "PY-E-003"
    },
    {
      "difficulty": "easy",
      "q": "What are Python's built-in data types?",
      "a": "Numeric types (int, float, complex), sequence types (str, list, tuple, range), mapping type (dict), set types (set, frozenset), and boolean (bool). None represents the absence of a value.",
      "id": "PY-E-004"
    },
    {
      "difficulty": "easy",
      "q": "What is a Python dictionary and how is it implemented?",
      "a": "A dictionary is a mutable, unordered (insertion-ordered since 3.7) collection of key-value pairs implemented as a hash table. Keys must be hashable, giving average O(1) lookup, insert, and delete.",
      "id": "PY-E-005"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between <code>append()</code> and <code>extend()</code> on a list?",
      "a": "<code>append()</code> adds a single object to the end of the list, even if it's another list (nested). <code>extend()</code> iterates over its argument and adds each element individually, flattening one level.",
      "id": "PY-E-006"
    },
    {
      "difficulty": "easy",
      "q": "What does the <code>len()</code> function do and what types can it be used on?",
      "a": "<code>len()</code> returns the number of items in a container. It works on any object implementing <code>__len__</code>, including strings, lists, tuples, dicts, and sets.",
      "id": "PY-E-007"
    },
    {
      "difficulty": "easy",
      "q": "What is slicing in Python?",
      "a": "Slicing extracts a subsequence using <code>sequence[start:stop:step]</code>. Omitting start/stop defaults to the beginning/end, and a negative step reverses the sequence, e.g. <code>s[::-1]</code>.",
      "id": "PY-E-008"
    },
    {
      "difficulty": "easy",
      "q": "What is the purpose of the <code>self</code> keyword?",
      "a": "<code>self</code> refers to the instance calling a method, giving access to its attributes and other methods. It's passed automatically when you call <code>instance.method()</code>, though it must be declared explicitly as the first parameter.",
      "id": "PY-E-009"
    },
    {
      "difficulty": "easy",
      "q": "What are Python modules and packages?",
      "a": "A module is a single <code>.py</code> file containing reusable code. A package is a directory of modules containing an <code>__init__.py</code> file, letting you organize related modules under a common namespace.",
      "id": "PY-E-010"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between <code>None</code>, <code>False</code>, and an empty string?",
      "a": "<code>None</code> represents 'no value' (a distinct singleton object), <code>False</code> is a boolean value, and <code>''</code> is an empty string. All three are falsy in a boolean context but are different objects with different types.",
      "id": "PY-E-011"
    },
    {
      "difficulty": "easy",
      "q": "How do you handle exceptions in Python?",
      "a": "With <code>try/except</code> blocks; you can catch specific exception types, use <code>else</code> for code that runs if no exception occurs, and <code>finally</code> for cleanup code that always runs.",
      "id": "PY-E-012"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between a shallow copy and a deep copy?",
      "a": "A shallow copy (<code>copy.copy()</code>) creates a new object but inserts references to the same nested objects. A deep copy (<code>copy.deepcopy()</code>) recursively copies nested objects too, so changes to nested data don't affect the original.",
      "id": "PY-E-013"
    },
    {
      "difficulty": "easy",
      "q": "What are f-strings?",
      "a": "F-strings (formatted string literals, introduced in Python 3.6) let you embed expressions inside string literals using curly braces, e.g. <code>f'{name} is {age} years old'</code>, offering cleaner syntax than <code>.format()</code>.",
      "id": "PY-E-014"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between <code>range()</code> and a list?",
      "a": "<code>range()</code> returns a lazy, memory-efficient sequence object that generates numbers on demand, while a list stores all its elements in memory at once. <code>range()</code> is preferred for large loops.",
      "id": "PY-E-015"
    },
    {
      "difficulty": "medium",
      "q": "Explain Python's GIL (Global Interpreter Lock).",
      "a": "The GIL is a mutex in CPython that allows only one thread to execute Python bytecode at a time, even on multi-core machines. It simplifies memory management but limits true parallelism for CPU-bound threads \u2014 multiprocessing or C-extensions releasing the GIL are common workarounds.",
      "id": "PY-M-001"
    },
    {
      "difficulty": "medium",
      "q": "What are decorators and how do they work?",
      "a": "A decorator is a function that wraps another function to extend its behavior without modifying its source code. It takes a function as input and returns a new function, commonly applied with <code>@decorator_name</code> syntax.",
      "code": "def timer(func):\n    def wrapper(*args, **kwargs):\n        import time\n        start = time.time()\n        result = func(*args, **kwargs)\n        print(f\"{func.__name__} took {time.time()-start:.4f}s\")\n        return result\n    return wrapper\n\n@timer\ndef slow_add(a, b):\n    return a + b",
      "id": "PY-M-002"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between <code>*args</code> and <code>**kwargs</code>?",
      "a": "<code>*args</code> collects extra positional arguments into a tuple; <code>**kwargs</code> collects extra keyword arguments into a dictionary. Both let a function accept a variable number of arguments.",
      "id": "PY-M-003"
    },
    {
      "difficulty": "medium",
      "q": "Explain generators and the <code>yield</code> keyword.",
      "a": "A generator is a function that returns an iterator lazily producing values with <code>yield</code>, pausing its state between calls instead of computing and storing the whole sequence in memory. This makes them memory-efficient for large or infinite sequences.",
      "code": "def fibonacci(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n\nlist(fibonacci(5))  # [0, 1, 1, 2, 3]",
      "id": "PY-M-004"
    },
    {
      "difficulty": "medium",
      "q": "What is list comprehension and when should you avoid it?",
      "a": "List comprehension builds a list in a single, concise expression: <code>[x**2 for x in range(10) if x % 2 == 0]</code>. Avoid it when the logic is complex or has side effects \u2014 a regular loop is more readable, and for very large data a generator expression avoids building the whole list in memory.",
      "id": "PY-M-005"
    },
    {
      "difficulty": "medium",
      "q": "What are Python's mutable default argument pitfalls?",
      "a": "Using a mutable object like a list or dict as a default argument is dangerous because the default is created once at function definition time and shared across all calls, causing unexpected accumulation of state. The fix is to default to <code>None</code> and create the mutable object inside the function body.",
      "id": "PY-M-006"
    },
    {
      "difficulty": "medium",
      "q": "Explain the difference between <code>@staticmethod</code>, <code>@classmethod</code>, and instance methods.",
      "a": "An instance method takes <code>self</code> and operates on instance state. A <code>@classmethod</code> takes <code>cls</code> and operates on the class itself (useful for alternate constructors). A <code>@staticmethod</code> takes neither \u2014 it's a regular function namespaced inside the class for organizational purposes.",
      "id": "PY-M-007"
    },
    {
      "difficulty": "medium",
      "q": "What is duck typing?",
      "a": "Duck typing means Python cares about whether an object supports the required methods/behavior, not its actual type ('if it walks like a duck and quacks like a duck...'). It enables flexible, polymorphic code without explicit interface declarations.",
      "id": "PY-M-008"
    },
    {
      "difficulty": "medium",
      "q": "How does Python's memory management and garbage collection work?",
      "a": "CPython uses reference counting as the primary mechanism \u2014 objects are freed when their reference count hits zero \u2014 supplemented by a generational garbage collector that detects and cleans up reference cycles that counting alone can't catch.",
      "id": "PY-M-009"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between <code>__str__</code> and <code>__repr__</code>?",
      "a": "<code>__str__</code> returns a readable, user-facing string representation (used by <code>print()</code>), while <code>__repr__</code> returns an unambiguous, developer-facing representation ideally valid Python code to recreate the object. If <code>__str__</code> is missing, Python falls back to <code>__repr__</code>.",
      "id": "PY-M-010"
    },
    {
      "difficulty": "medium",
      "q": "Explain context managers and the <code>with</code> statement.",
      "a": "A context manager defines setup and teardown logic via <code>__enter__</code> and <code>__exit__</code> methods, guaranteeing cleanup (like closing a file) even if an exception occurs. The <code>with</code> statement is syntactic sugar for using one.",
      "code": "class Timer:\n    def __enter__(self):\n        import time; self.t = time.time(); return self\n    def __exit__(self, *exc):\n        print(f\"Elapsed: {time.time()-self.t:.3f}s\")\n\nwith Timer():\n    sum(range(10**6))",
      "id": "PY-M-011"
    },
    {
      "difficulty": "medium",
      "q": "What are Python namespaces and scope resolution (LEGB)?",
      "a": "LEGB defines the order Python searches for a name: Local (current function), Enclosing (any outer function), Global (module level), Built-in (Python's built-ins). The first match wins, and <code>global</code>/<code>nonlocal</code> keywords let you modify outer-scope variables from inside a function.",
      "id": "PY-M-012"
    },
    {
      "difficulty": "medium",
      "q": "What's the difference between multithreading and multiprocessing in Python?",
      "a": "Multithreading runs threads within one process sharing memory, but is limited by the GIL for CPU-bound work \u2014 good for I/O-bound tasks. Multiprocessing spawns separate processes with independent memory and interpreters, bypassing the GIL, so it's better for CPU-bound parallel work.",
      "id": "PY-M-013"
    },
    {
      "difficulty": "medium",
      "q": "What is monkey patching?",
      "a": "Monkey patching is dynamically modifying or extending a class or module at runtime, e.g. reassigning a method on an existing object. It's powerful for testing (mocking) but risky in production because it can create hard-to-trace, implicit behavior changes.",
      "id": "PY-M-014"
    },
    {
      "difficulty": "medium",
      "q": "Explain how Python handles pass-by-value vs pass-by-reference.",
      "a": "Python is technically 'pass-by-object-reference': the reference to the object is passed by value. If the object is mutable (list, dict) modifications inside the function are visible outside; if immutable (int, str, tuple) reassignment inside the function doesn't affect the caller's variable.",
      "id": "PY-M-015"
    },
    {
      "difficulty": "medium",
      "q": "What are metaclasses?",
      "a": "A metaclass is the 'class of a class' \u2014 it defines how classes themselves are constructed, with <code>type</code> being the default metaclass. Custom metaclasses (via <code>__new__</code>/<code>__init__</code> or <code>class Meta(type)</code>) let you control class creation, commonly used in frameworks like Django's ORM.",
      "id": "PY-M-016"
    },
    {
      "difficulty": "hard",
      "q": "How would you optimize a Python function that's running too slowly on a large dataset?",
      "a": "Profile first with <code>cProfile</code>/<code>line_profiler</code> to find the actual bottleneck rather than guessing. Common fixes: vectorize with NumPy/pandas instead of Python loops, use built-in functions and comprehensions (implemented in C), cache repeated computations with <code>functools.lru_cache</code>, use generators to reduce memory pressure, or drop to multiprocessing/Cython for CPU-bound work that can't be vectorized.",
      "id": "PY-H-001"
    },
    {
      "difficulty": "hard",
      "q": "Explain how Python's <code>asyncio</code> event loop works.",
      "a": "Asyncio runs a single-threaded event loop that schedules coroutines cooperatively: when a coroutine hits an <code>await</code> on an I/O operation, it yields control back to the loop, which runs other ready coroutines until the I/O completes. This gives high concurrency for I/O-bound work without the overhead of threads, but it's still limited to one CPU core and any blocking (non-async) call stalls the whole loop.",
      "id": "PY-H-002"
    },
    {
      "difficulty": "hard",
      "q": "What is the difference between deep learning framework tensors and NumPy arrays under the hood, memory-wise?",
      "a": "NumPy arrays are contiguous blocks of CPU memory with a fixed dtype and shape metadata (strides) enabling zero-copy views/slicing. Tensors (PyTorch/TensorFlow) add a computation graph, gradient tracking (autograd), and can live on GPU memory, with operations dispatched to optimized CUDA/CPU kernels \u2014 conceptually similar layout, but with an execution/backprop layer on top.",
      "id": "PY-H-003"
    },
    {
      "difficulty": "hard",
      "q": "Design a thread-safe singleton in Python.",
      "a": "Use a metaclass or module-level instance combined with a lock to avoid race conditions during first creation in a multithreaded context.",
      "code": "import threading\n\nclass SingletonMeta(type):\n    _instances = {}\n    _lock = threading.Lock()\n    def __call__(cls, *args, **kwargs):\n        if cls not in cls._instances:\n            with cls._lock:\n                if cls not in cls._instances:\n                    cls._instances[cls] = super().__call__(*args, **kwargs)\n        return cls._instances[cls]\n\nclass Config(metaclass=SingletonMeta):\n    pass",
      "id": "PY-H-004"
    },
    {
      "difficulty": "hard",
      "q": "How does Python's <code>__slots__</code> improve memory usage, and what are the trade-offs?",
      "a": "By default instances store attributes in a per-object <code>__dict__</code>, which has memory overhead. <code>__slots__</code> tells Python to pre-allocate fixed storage slots for a defined set of attributes instead, cutting memory use significantly for classes with many instances. The trade-off is you lose dynamic attribute assignment and can't easily use multiple inheritance with conflicting slots.",
      "id": "PY-H-005"
    },
    {
      "difficulty": "hard",
      "q": "Explain how Python resolves method calls in multiple inheritance (MRO).",
      "a": "Python uses the C3 linearization algorithm to compute the Method Resolution Order, producing a consistent, monotonic list of classes to search. You can inspect it with <code>ClassName.__mro__</code>, and <code>super()</code> follows this order rather than jumping straight to the immediate parent, which is what makes cooperative multiple inheritance work correctly.",
      "id": "PY-H-006"
    },
    {
      "difficulty": "hard",
      "q": "How would you detect and fix a memory leak in a long-running Python service?",
      "a": "Use <code>tracemalloc</code> or <code>objgraph</code> to snapshot memory over time and find growing object counts, check for reference cycles involving <code>__del__</code> methods (which the GC historically struggled with), watch for unbounded caches/global lists, and ensure resources like file handles, DB connections, and thread pools are properly closed via context managers.",
      "id": "PY-H-007"
    },
    {
      "difficulty": "hard",
      "q": "What's the difference between <code>concurrent.futures.ThreadPoolExecutor</code> and <code>ProcessPoolExecutor</code>, and when would you choose each?",
      "a": "Both expose the same high-level <code>Executor</code> API, but <code>ThreadPoolExecutor</code> runs tasks in threads sharing memory \u2014 best for I/O-bound work limited by the GIL for CPU work \u2014 while <code>ProcessPoolExecutor</code> spawns separate processes (with pickling overhead for arguments/results) that truly parallelize CPU-bound work across cores.",
      "id": "PY-H-008"
    },
    {
      "difficulty": "hard",
      "q": "How does Python implement dictionaries internally to achieve O(1) average lookup?",
      "a": "Dicts use open-addressing hash tables: a key's hash determines a bucket index, with collision resolution via probing. Since Python 3.6+ they also maintain a compact, insertion-ordered array alongside the hash table, which is why iteration order matches insertion order without giving up O(1) average performance.",
      "id": "PY-H-009"
    },
    {
      "difficulty": "problem",
      "q": "Write a function to check if a string is a palindrome, ignoring case and spaces.",
      "a": "Normalize the string by lowercasing and stripping non-alphanumeric characters, then compare it to its reverse.",
      "code": "def is_palindrome(s: str) -> bool:\n    cleaned = [c.lower() for c in s if c.isalnum()]\n    return cleaned == cleaned[::-1]\n\nis_palindrome(\"A man, a plan, a canal: Panama\")  # True",
      "id": "PY-P-001"
    },
    {
      "difficulty": "problem",
      "q": "Given a list of integers, find the two numbers that sum to a target value (Two Sum).",
      "a": "Use a hash map to store numbers seen so far and their indices, checking in a single pass whether the complement (target - current number) has already been seen \u2014 this gives O(n) time instead of O(n\u00b2).",
      "code": "def two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        complement = target - n\n        if complement in seen:\n            return [seen[complement], i]\n        seen[n] = i\n    return []\n\ntwo_sum([2, 7, 11, 15], 9)  # [0, 1]",
      "id": "PY-P-002"
    },
    {
      "difficulty": "problem",
      "q": "Write a function to find the most frequent element in a list.",
      "a": "Use <code>collections.Counter</code> to count occurrences, then find the max by count.",
      "code": "from collections import Counter\n\ndef most_frequent(lst):\n    return Counter(lst).most_common(1)[0][0]\n\nmost_frequent([1,3,2,3,4,3,2])  # 3",
      "id": "PY-P-003"
    },
    {
      "difficulty": "problem",
      "q": "Implement a function to flatten a nested list of arbitrary depth.",
      "a": "Recurse into any element that's itself a list, otherwise yield the element directly.",
      "code": "def flatten(nested):\n    result = []\n    for item in nested:\n        if isinstance(item, list):\n            result.extend(flatten(item))\n        else:\n            result.append(item)\n    return result\n\nflatten([1, [2, [3, 4], 5], 6])  # [1, 2, 3, 4, 5, 6]",
      "id": "PY-P-004"
    },
    {
      "difficulty": "problem",
      "q": "Write a function that returns the nth Fibonacci number efficiently.",
      "a": "A naive recursive solution is O(2^n). Use memoization or an iterative approach for O(n) time and O(1) space.",
      "code": "def fib(n, memo={}):\n    if n <= 1:\n        return n\n    if n not in memo:\n        memo[n] = fib(n-1, memo) + fib(n-2, memo)\n    return memo[n]\n\nfib(30)  # 832040",
      "id": "PY-P-005"
    },
    {
      "difficulty": "problem",
      "q": "Given two strings, determine if one is an anagram of the other.",
      "a": "Anagrams have identical character counts. Sort both strings and compare, or compare Counter objects \u2014 both O(n log n) or O(n) respectively.",
      "code": "from collections import Counter\n\ndef is_anagram(a, b):\n    return Counter(a.replace(' ','').lower()) == Counter(b.replace(' ','').lower())\n\nis_anagram(\"listen\", \"silent\")  # True",
      "id": "PY-P-006"
    },
    {
      "difficulty": "problem",
      "q": "Write a function to remove duplicates from a list while preserving order.",
      "a": "Iterate through the list, tracking seen elements in a set, and only keep the first occurrence of each.",
      "code": "def dedupe(lst):\n    seen = set()\n    result = []\n    for x in lst:\n        if x not in seen:\n            seen.add(x)\n            result.append(x)\n    return result\n\ndedupe([3,1,2,3,1,4])  # [3, 1, 2, 4]",
      "id": "PY-P-007"
    },
    {
      "difficulty": "problem",
      "q": "Implement a basic LRU (Least Recently Used) cache.",
      "a": "Use <code>collections.OrderedDict</code>: on access, move the key to the end (most recently used); when the cache exceeds capacity, pop the item from the front (least recently used).",
      "code": "from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.cache = OrderedDict()\n        self.capacity = capacity\n    def get(self, key):\n        if key not in self.cache:\n            return -1\n        self.cache.move_to_end(key)\n        return self.cache[key]\n    def put(self, key, value):\n        if key in self.cache:\n            self.cache.move_to_end(key)\n        self.cache[key] = value\n        if len(self.cache) > self.capacity:\n            self.cache.popitem(last=False)",
      "id": "PY-P-008"
    }
  ],
  "sql": [
    {
      "difficulty": "easy",
      "q": "What is the difference between <code>WHERE</code> and <code>HAVING</code>?",
      "a": "<code>WHERE</code> filters individual rows before any grouping happens, and cannot reference aggregate functions. <code>HAVING</code> filters groups after <code>GROUP BY</code> has been applied, and can reference aggregates like <code>COUNT()</code> or <code>SUM()</code>.",
      "id": "SQ-E-001"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between <code>DELETE</code>, <code>TRUNCATE</code>, and <code>DROP</code>?",
      "a": "<code>DELETE</code> removes rows one at a time (can be filtered with WHERE, is logged, can be rolled back), <code>TRUNCATE</code> removes all rows at once by deallocating pages (faster, minimally logged, resets identity), and <code>DROP</code> removes the entire table structure along with its data.",
      "id": "SQ-E-002"
    },
    {
      "difficulty": "easy",
      "q": "What is a primary key vs a foreign key?",
      "a": "A primary key uniquely identifies each row in a table and cannot be NULL. A foreign key is a column (or set of columns) in one table that references the primary key of another table, enforcing referential integrity between them.",
      "id": "SQ-E-003"
    },
    {
      "difficulty": "easy",
      "q": "What are the different types of SQL joins?",
      "a": "INNER JOIN returns matching rows from both tables; LEFT JOIN returns all rows from the left table plus matches from the right (NULL if none); RIGHT JOIN is the mirror of LEFT; FULL OUTER JOIN returns all rows from both sides; CROSS JOIN returns the Cartesian product.",
      "id": "SQ-E-004"
    },
    {
      "difficulty": "easy",
      "q": "What is normalization?",
      "a": "Normalization is organizing tables to reduce data redundancy and improve integrity by splitting data into related tables following normal forms (1NF, 2NF, 3NF, etc.), each addressing a specific type of redundancy or dependency issue.",
      "id": "SQ-E-005"
    },
    {
      "difficulty": "easy",
      "q": "What does the <code>GROUP BY</code> clause do?",
      "a": "<code>GROUP BY</code> collapses rows sharing the same values in specified columns into summary rows, typically used alongside aggregate functions like <code>COUNT</code>, <code>SUM</code>, <code>AVG</code> to compute per-group statistics.",
      "id": "SQ-E-006"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between <code>UNION</code> and <code>UNION ALL</code>?",
      "a": "<code>UNION</code> combines result sets from two queries and removes duplicate rows (requiring a sort/dedup step). <code>UNION ALL</code> combines them without removing duplicates, which makes it faster since no dedup is needed.",
      "id": "SQ-E-007"
    },
    {
      "difficulty": "easy",
      "q": "What is a SQL constraint? Name a few types.",
      "a": "Constraints enforce rules on table data: <code>NOT NULL</code> (no missing value), <code>UNIQUE</code> (no duplicates), <code>PRIMARY KEY</code>, <code>FOREIGN KEY</code>, <code>CHECK</code> (custom condition), and <code>DEFAULT</code> (fallback value).",
      "id": "SQ-E-008"
    },
    {
      "difficulty": "easy",
      "q": "What does <code>DISTINCT</code> do?",
      "a": "<code>DISTINCT</code> removes duplicate rows from the result set, considering all selected columns together when determining uniqueness.",
      "id": "SQ-E-009"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between <code>CHAR</code> and <code>VARCHAR</code>?",
      "a": "<code>CHAR(n)</code> is fixed-length and pads with spaces to the specified length; <code>VARCHAR(n)</code> is variable-length and only uses as much storage as the actual string needs (plus a small length header), making it more space-efficient for variable data.",
      "id": "SQ-E-010"
    },
    {
      "difficulty": "easy",
      "q": "What is an SQL alias?",
      "a": "An alias gives a table or column a temporary name for the duration of a query using <code>AS</code> (often optional), improving readability and enabling self-joins, e.g. <code>SELECT e.name AS employee_name FROM employees e</code>.",
      "id": "SQ-E-011"
    },
    {
      "difficulty": "easy",
      "q": "What does <code>ORDER BY</code> do and what's its default sort direction?",
      "a": "<code>ORDER BY</code> sorts the result set by one or more columns; the default direction is ascending (<code>ASC</code>), and <code>DESC</code> reverses it. Multiple columns can be specified with different directions for tie-breaking.",
      "id": "SQ-E-012"
    },
    {
      "difficulty": "easy",
      "q": "What is a NULL value in SQL?",
      "a": "NULL represents an unknown or missing value \u2014 it is not the same as zero or an empty string. Any arithmetic or comparison involving NULL (except <code>IS NULL</code>/<code>IS NOT NULL</code>) evaluates to NULL/unknown rather than true or false.",
      "id": "SQ-E-013"
    },
    {
      "difficulty": "easy",
      "q": "What is the purpose of the <code>LIMIT</code> clause (or <code>TOP</code> in SQL Server)?",
      "a": "<code>LIMIT</code> restricts the number of rows returned by a query, commonly used with <code>ORDER BY</code> to get, say, the top 10 highest-paid employees.",
      "id": "SQ-E-014"
    },
    {
      "difficulty": "easy",
      "q": "What is an index and why is it useful?",
      "a": "An index is a separate data structure (usually a B-tree) that stores a sorted reference to column values and their row locations, allowing the database to find rows much faster than scanning the whole table \u2014 at the cost of extra storage and slower writes.",
      "id": "SQ-E-015"
    },
    {
      "difficulty": "medium",
      "q": "Write a query to find the second-highest salary in an employees table.",
      "a": "Use <code>LIMIT</code>/<code>OFFSET</code> after sorting descending, or a subquery excluding the max \u2014 the subquery approach avoids issues if there are ties for the top salary.",
      "code": "SELECT MAX(salary) AS second_highest\nFROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);",
      "id": "SQ-M-001"
    },
    {
      "difficulty": "medium",
      "q": "What is a window function and how does it differ from GROUP BY?",
      "a": "A window function (using <code>OVER()</code>) performs a calculation across a set of related rows without collapsing them into one row per group, unlike <code>GROUP BY</code> which aggregates rows into fewer rows. This lets you show a running total or rank alongside the original row detail.",
      "code": "SELECT name, department, salary,\n  RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank\nFROM employees;",
      "id": "SQ-M-002"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between <code>RANK()</code>, <code>DENSE_RANK()</code>, and <code>ROW_NUMBER()</code>?",
      "a": "<code>ROW_NUMBER()</code> assigns a unique sequential number to every row regardless of ties. <code>RANK()</code> assigns the same rank to ties but skips subsequent ranks (1,1,3). <code>DENSE_RANK()</code> assigns the same rank to ties without skipping (1,1,2).",
      "id": "SQ-M-003"
    },
    {
      "difficulty": "medium",
      "q": "What is a correlated subquery?",
      "a": "A correlated subquery references a column from the outer query, so it must be re-evaluated once per outer row (unlike an independent subquery that runs once). They're powerful but can be slow on large tables since they behave like a nested loop.",
      "code": "SELECT e.name, e.salary\nFROM employees e\nWHERE e.salary > (\n  SELECT AVG(salary) FROM employees WHERE department = e.department\n);",
      "id": "SQ-M-004"
    },
    {
      "difficulty": "medium",
      "q": "Explain the difference between a clustered and non-clustered index.",
      "a": "A clustered index determines the physical storage order of table rows \u2014 there can only be one per table (often the primary key). A non-clustered index is a separate structure holding sorted key values with pointers back to the actual rows, so a table can have many of them.",
      "id": "SQ-M-005"
    },
    {
      "difficulty": "medium",
      "q": "What is a Common Table Expression (CTE) and why use one?",
      "a": "A CTE, defined with <code>WITH</code>, creates a named, temporary result set scoped to a single query, improving readability over nested subqueries and enabling recursive queries.",
      "code": "WITH dept_avg AS (\n  SELECT department, AVG(salary) AS avg_sal\n  FROM employees GROUP BY department\n)\nSELECT e.name, e.salary, d.avg_sal\nFROM employees e\nJOIN dept_avg d ON e.department = d.department\nWHERE e.salary > d.avg_sal;",
      "id": "SQ-M-006"
    },
    {
      "difficulty": "medium",
      "q": "What's the difference between a subquery and a JOIN, and when would you prefer one over the other?",
      "a": "A JOIN combines columns from multiple tables into one result set and is usually optimized more efficiently by the query planner. A subquery is a nested query used to filter or compute a value used by the outer query \u2014 sometimes more readable for existence checks (<code>EXISTS</code>) or single-value comparisons, but can be less performant for large datasets than an equivalent JOIN.",
      "id": "SQ-M-007"
    },
    {
      "difficulty": "medium",
      "q": "How would you find duplicate rows in a table?",
      "a": "Group by the columns that define a 'duplicate' and filter groups with a count greater than one using <code>HAVING</code>.",
      "code": "SELECT email, COUNT(*) AS cnt\nFROM users\nGROUP BY email\nHAVING COUNT(*) > 1;",
      "id": "SQ-M-008"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between <code>INNER JOIN</code> and <code>EXISTS</code> for filtering related rows?",
      "a": "<code>INNER JOIN</code> returns combined columns from both tables and can produce duplicate rows if there are multiple matches. <code>EXISTS</code> only checks for the presence of a matching row (stopping at the first match) and doesn't duplicate rows, often making it faster for pure existence checks.",
      "id": "SQ-M-009"
    },
    {
      "difficulty": "medium",
      "q": "What is query execution order in SQL (logical processing order)?",
      "a": "Logically: <code>FROM</code> \u2192 <code>JOIN</code> \u2192 <code>WHERE</code> \u2192 <code>GROUP BY</code> \u2192 <code>HAVING</code> \u2192 <code>SELECT</code> \u2192 <code>DISTINCT</code> \u2192 <code>ORDER BY</code> \u2192 <code>LIMIT</code>. This is why you can't reference a <code>SELECT</code> alias in the <code>WHERE</code> clause but can in <code>ORDER BY</code>.",
      "id": "SQ-M-010"
    },
    {
      "difficulty": "medium",
      "q": "What is database transaction isolation, and name the isolation levels.",
      "a": "Isolation levels control how much one transaction's uncommitted changes are visible to others, trading consistency for concurrency: Read Uncommitted, Read Committed, Repeatable Read, and Serializable (strictest, fully isolated but least concurrent).",
      "id": "SQ-M-011"
    },
    {
      "difficulty": "medium",
      "q": "How would you calculate a running total in SQL?",
      "a": "Use a window function with <code>SUM() OVER (ORDER BY ... ROWS UNBOUNDED PRECEDING)</code>.",
      "code": "SELECT order_date, amount,\n  SUM(amount) OVER (ORDER BY order_date) AS running_total\nFROM orders;",
      "id": "SQ-M-012"
    },
    {
      "difficulty": "medium",
      "q": "What is the purpose of the <code>COALESCE()</code> function?",
      "a": "<code>COALESCE()</code> returns the first non-NULL value from a list of expressions, commonly used to provide a default/fallback value when a column might be NULL, e.g. <code>COALESCE(phone, 'N/A')</code>.",
      "id": "SQ-M-013"
    },
    {
      "difficulty": "medium",
      "q": "What's the difference between a view and a materialized view?",
      "a": "A regular view is a stored query that runs live against the underlying tables every time it's queried \u2014 no data is stored. A materialized view stores the actual result set physically and must be refreshed periodically, trading storage and staleness for much faster read performance.",
      "id": "SQ-M-014"
    },
    {
      "difficulty": "hard",
      "q": "How would you optimize a slow SQL query on a large table?",
      "a": "Start by checking the execution plan (<code>EXPLAIN</code>/<code>EXPLAIN ANALYZE</code>) to see whether it's doing full table scans. Common fixes: add indexes on columns used in WHERE/JOIN/ORDER BY, avoid functions on indexed columns (which prevent index use), rewrite correlated subqueries as JOINs, filter early, avoid SELECT *, partition very large tables, and update table statistics so the optimizer has accurate cardinality estimates.",
      "id": "SQ-H-001"
    },
    {
      "difficulty": "hard",
      "q": "Explain how a B-tree index actually speeds up lookups, and when an index might NOT be used.",
      "a": "A B-tree keeps keys sorted in a balanced tree so lookups, range scans, and ordered retrieval are O(log n) instead of O(n). The optimizer may skip an index if the table is small, if the query returns a large fraction of rows (a full scan is cheaper), if a function/type-cast is applied to the indexed column, or if statistics are stale and mis-estimate selectivity.",
      "id": "SQ-H-002"
    },
    {
      "difficulty": "hard",
      "q": "Write a query to find, for each department, the employee with the highest salary (handle ties).",
      "a": "Use a window function to rank employees within each department, then filter for rank 1, using <code>RANK()</code> (not ROW_NUMBER) so genuine ties are all included.",
      "code": "WITH ranked AS (\n  SELECT name, department, salary,\n    RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk\n  FROM employees\n)\nSELECT name, department, salary FROM ranked WHERE rnk = 1;",
      "id": "SQ-H-003"
    },
    {
      "difficulty": "hard",
      "q": "What are the trade-offs of denormalizing a database schema?",
      "a": "Denormalization duplicates data to reduce expensive joins, improving read performance for analytics/reporting workloads. The trade-offs are increased storage, risk of data inconsistency (updates must touch multiple places), and more complex write logic \u2014 generally a deliberate choice for OLAP systems while OLTP systems favor normalization.",
      "id": "SQ-H-004"
    },
    {
      "difficulty": "hard",
      "q": "How do you handle deadlocks in a database, and how would you diagnose one?",
      "a": "A deadlock occurs when two transactions each hold a lock the other needs. Databases typically detect the cycle and kill one transaction (the 'victim') automatically. To reduce them: always acquire locks in a consistent order across transactions, keep transactions short, use appropriate isolation levels, and add proper indexing so transactions lock fewer rows. Diagnosing usually involves reading deadlock graphs/logs the database engine outputs.",
      "id": "SQ-H-005"
    },
    {
      "difficulty": "hard",
      "q": "Explain the difference between OLTP and OLAP systems and how it affects schema design.",
      "a": "OLTP (Online Transaction Processing) systems handle many small, fast read/write transactions (e.g. an order system) and favor normalized schemas to keep writes consistent and cheap. OLAP (Online Analytical Processing) systems handle complex analytical queries over large historical data and favor denormalized star/snowflake schemas that minimize joins for faster aggregate reads.",
      "id": "SQ-H-006"
    },
    {
      "difficulty": "hard",
      "q": "How would you design an efficient pagination strategy for a table with millions of rows?",
      "a": "Offset-based pagination (<code>LIMIT/OFFSET</code>) gets slower as the offset grows because the database still has to scan and discard all preceding rows. Keyset (cursor-based) pagination \u2014 filtering on the last seen sorted value, e.g. <code>WHERE id > last_id ORDER BY id LIMIT n</code> \u2014 avoids that scan and stays fast at any depth, provided there's an index on the sort column.",
      "id": "SQ-H-007"
    },
    {
      "difficulty": "hard",
      "q": "What is a covering index, and why does it matter for performance?",
      "a": "A covering index includes all the columns a query needs (in the SELECT, WHERE, and ORDER BY), so the database can satisfy the query entirely from the index without a second lookup ('bookmark lookup') into the base table, significantly reducing I/O.",
      "id": "SQ-H-008"
    },
    {
      "difficulty": "problem",
      "q": "Write a query to find customers who have never placed an order.",
      "a": "Use a LEFT JOIN from customers to orders and filter for NULL on the order side, or equivalently a NOT EXISTS subquery.",
      "code": "SELECT c.customer_id, c.name\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nWHERE o.order_id IS NULL;",
      "id": "SQ-P-001"
    },
    {
      "difficulty": "problem",
      "q": "Write a query to find the top 3 highest-spending customers.",
      "a": "Aggregate order totals per customer, then sort descending and limit to 3.",
      "code": "SELECT c.name, SUM(o.amount) AS total_spent\nFROM customers c\nJOIN orders o ON c.customer_id = o.customer_id\nGROUP BY c.name\nORDER BY total_spent DESC\nLIMIT 3;",
      "id": "SQ-P-002"
    },
    {
      "difficulty": "problem",
      "q": "Write a query to calculate month-over-month percentage growth in revenue.",
      "a": "Use LAG() to pull the previous month's revenue into the same row, then compute the percentage change.",
      "code": "WITH monthly AS (\n  SELECT DATE_TRUNC('month', order_date) AS month, SUM(amount) AS revenue\n  FROM orders GROUP BY 1\n)\nSELECT month, revenue,\n  (revenue - LAG(revenue) OVER (ORDER BY month)) * 100.0\n    / LAG(revenue) OVER (ORDER BY month) AS pct_growth\nFROM monthly;",
      "id": "SQ-P-003"
    },
    {
      "difficulty": "problem",
      "q": "Write a query to find employees who earn more than their manager.",
      "a": "Self-join the employees table to compare each employee's salary against their manager's salary.",
      "code": "SELECT e.name AS employee, m.name AS manager\nFROM employees e\nJOIN employees m ON e.manager_id = m.employee_id\nWHERE e.salary > m.salary;",
      "id": "SQ-P-004"
    },
    {
      "difficulty": "problem",
      "q": "Write a query to pivot rows into columns (e.g. yearly sales by product as separate columns).",
      "a": "Use conditional aggregation with CASE inside SUM/MAX, one expression per target column.",
      "code": "SELECT product,\n  SUM(CASE WHEN year = 2023 THEN sales ELSE 0 END) AS sales_2023,\n  SUM(CASE WHEN year = 2024 THEN sales ELSE 0 END) AS sales_2024\nFROM sales\nGROUP BY product;",
      "id": "SQ-P-005"
    },
    {
      "difficulty": "problem",
      "q": "Write a query to identify gaps in a sequence of order IDs.",
      "a": "Compare each ID to the previous one (via LAG or a self-join) and flag rows where the difference is greater than 1.",
      "code": "SELECT order_id AS gap_start_after,\n  LEAD(order_id) OVER (ORDER BY order_id) AS next_id\nFROM orders o\nWHERE LEAD(order_id) OVER (ORDER BY order_id) - order_id > 1;",
      "id": "SQ-P-006"
    },
    {
      "difficulty": "problem",
      "q": "Write a query to find the median value of a numeric column.",
      "a": "Use PERCENTILE_CONT(0.5) if supported, or a fallback using ROW_NUMBER/COUNT for databases without it.",
      "code": "SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY salary) AS median_salary\nFROM employees;",
      "id": "SQ-P-007"
    }
  ],
  "excel": [
    {
      "difficulty": "easy",
      "q": "What is the difference between <code>relative</code> and <code>absolute</code> cell references?",
      "a": "A relative reference (e.g. <code>A1</code>) changes automatically when copied to another cell. An absolute reference (<code>$A$1</code>) stays fixed regardless of where it's copied \u2014 the <code>$</code> can lock the column, row, or both.",
      "id": "EX-E-001"
    },
    {
      "difficulty": "easy",
      "q": "What does the <code>VLOOKUP</code> function do?",
      "a": "<code>VLOOKUP(lookup_value, table_array, col_index, [range_lookup])</code> searches for a value in the first column of a range and returns a value from a specified column in the same row. It only searches left-to-right and returns the first match.",
      "id": "EX-E-002"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between <code>COUNT</code>, <code>COUNTA</code>, and <code>COUNTBLANK</code>?",
      "a": "<code>COUNT</code> counts cells containing numbers only, <code>COUNTA</code> counts all non-empty cells (numbers, text, dates), and <code>COUNTBLANK</code> counts empty cells in a range.",
      "id": "EX-E-003"
    },
    {
      "difficulty": "easy",
      "q": "What is conditional formatting?",
      "a": "Conditional formatting automatically changes a cell's appearance (color, icon, bar) based on rules or formulas applied to its value, making it easy to visually flag outliers, duplicates, or thresholds.",
      "id": "EX-E-004"
    },
    {
      "difficulty": "easy",
      "q": "What is the purpose of the <code>IF</code> function?",
      "a": "<code>IF(condition, value_if_true, value_if_false)</code> returns one value if a condition is true and another if false, and can be nested for multiple conditions.",
      "id": "EX-E-005"
    },
    {
      "difficulty": "easy",
      "q": "How do you freeze panes in Excel?",
      "a": "Freeze Panes (View tab) locks specified rows and/or columns in place so they stay visible while scrolling through the rest of a large sheet \u2014 commonly used to keep header rows visible.",
      "id": "EX-E-006"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between a formula and a function?",
      "a": "A formula is any expression starting with <code>=</code> that performs a calculation (e.g. <code>=A1+B1</code>). A function is a predefined, named formula (like <code>SUM</code> or <code>AVERAGE</code>) that performs a specific operation and can be used within formulas.",
      "id": "EX-E-007"
    },
    {
      "difficulty": "easy",
      "q": "What does <code>CONCATENATE</code> (or <code>&</code>) do?",
      "a": "It joins two or more text strings into one, e.g. <code>=A1&\" \"&B1</code> combines first and last names with a space between them.",
      "id": "EX-E-008"
    },
    {
      "difficulty": "easy",
      "q": "What is a PivotTable?",
      "a": "A PivotTable is an interactive tool that summarizes, groups, and aggregates large datasets by dragging fields into rows, columns, values, and filters \u2014 without writing formulas \u2014 to quickly answer questions like totals by category.",
      "id": "EX-E-009"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between <code>SUM</code> and <code>SUMIF</code>?",
      "a": "<code>SUM</code> adds all numbers in a range unconditionally. <code>SUMIF(range, criteria, [sum_range])</code> adds only the numbers that meet a specified condition.",
      "id": "EX-E-010"
    },
    {
      "difficulty": "easy",
      "q": "How do you remove duplicate rows in Excel?",
      "a": "Select the data range, go to Data \u2192 Remove Duplicates, and choose which columns should be checked for duplicate values; Excel keeps the first occurrence and deletes the rest.",
      "id": "EX-E-011"
    },
    {
      "difficulty": "easy",
      "q": "What is data validation used for?",
      "a": "Data Validation restricts what can be entered into a cell (e.g. a dropdown list, a number range, a date range), reducing input errors and enforcing consistent data entry.",
      "id": "EX-E-012"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between <code>VLOOKUP</code> and <code>INDEX/MATCH</code>?",
      "a": "<code>VLOOKUP</code> only searches left-to-right and breaks if columns are inserted/reordered since it relies on a hardcoded column index. <code>INDEX(MATCH())</code> can look in any direction, is more resilient to column changes, and is generally faster on large datasets \u2014 making it the more robust choice.",
      "code": "=INDEX(C:C, MATCH(A2, B:B, 0))",
      "id": "EX-M-001"
    },
    {
      "difficulty": "medium",
      "q": "Explain <code>XLOOKUP</code> and how it improves on <code>VLOOKUP</code>.",
      "a": "<code>XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found])</code> can search in any direction, doesn't break when columns move, defaults to exact match (safer than VLOOKUP's default), and has a built-in 'not found' argument instead of needing IFERROR wrapping.",
      "id": "EX-M-002"
    },
    {
      "difficulty": "medium",
      "q": "What are array formulas, and how do dynamic arrays differ?",
      "a": "An array formula performs multiple calculations on one or more items and returns either a single or multiple results, traditionally entered with Ctrl+Shift+Enter. Modern Excel's dynamic arrays 'spill' results automatically into neighboring cells without needing that keystroke, using functions like <code>FILTER</code>, <code>SORT</code>, and <code>UNIQUE</code>.",
      "id": "EX-M-003"
    },
    {
      "difficulty": "medium",
      "q": "How would you use <code>SUMIFS</code> and <code>COUNTIFS</code> with multiple conditions?",
      "a": "Both extend their single-condition counterparts to support several AND-combined criteria ranges.",
      "code": "=SUMIFS(SalesAmount, Region, \"West\", Quarter, \"Q1\")\n=COUNTIFS(Status, \"Active\", Region, \"West\")",
      "id": "EX-M-004"
    },
    {
      "difficulty": "medium",
      "q": "What is the purpose of <code>OFFSET</code> and why can it be risky?",
      "a": "<code>OFFSET(reference, rows, cols, [height], [width])</code> returns a reference shifted from a starting cell, useful for dynamic ranges. It's volatile \u2014 it recalculates on every sheet change regardless of dependency \u2014 which can slow down large workbooks; INDEX is usually a non-volatile alternative.",
      "id": "EX-M-005"
    },
    {
      "difficulty": "medium",
      "q": "How do calculated fields differ from calculated columns in a PivotTable / Power Pivot?",
      "a": "A calculated column computes a value row-by-row in the underlying table (stored, takes memory). A calculated field/measure computes an aggregation on the fly at query time based on the current filter context, without being stored per-row \u2014 more flexible for dynamic aggregation logic.",
      "id": "EX-M-006"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between <code>TEXT</code> and <code>VALUE</code> functions?",
      "a": "<code>TEXT(value, format)</code> converts a number into a formatted text string (e.g. dates or currency display). <code>VALUE(text)</code> does the reverse \u2014 converting a text string that looks like a number into an actual numeric value Excel can calculate with.",
      "id": "EX-M-007"
    },
    {
      "difficulty": "medium",
      "q": "How do you handle circular references, and when might you want one intentionally?",
      "a": "A circular reference occurs when a formula refers back to its own cell, directly or indirectly, which Excel flags with a warning by default. They're occasionally used intentionally with iterative calculation enabled (Options \u2192 Formulas) for things like goal-seeking convergence models, but usually indicate a formula mistake.",
      "id": "EX-M-008"
    },
    {
      "difficulty": "medium",
      "q": "What is Power Query and what problem does it solve?",
      "a": "Power Query is Excel's ETL (Extract, Transform, Load) tool for connecting to, cleaning, reshaping, and combining data from multiple sources through a repeatable, recorded set of steps, refreshable with one click rather than manually redoing cleanup every time new data arrives.",
      "id": "EX-M-009"
    },
    {
      "difficulty": "medium",
      "q": "What's the difference between a Table (Ctrl+T) and a regular range?",
      "a": "An Excel Table auto-expands formulas and formatting as new rows/columns are added, supports structured references (e.g. <code>Table1[Sales]</code>), enables built-in filtering/sorting, and integrates cleanly with PivotTables and Power Query \u2014 a plain range does none of this automatically.",
      "id": "EX-M-010"
    },
    {
      "difficulty": "hard",
      "q": "How would you build a dynamic dashboard that updates automatically as new data is added?",
      "a": "Structure source data as an Excel Table (or load through Power Query) so ranges auto-expand, build PivotTables/PivotCharts on top of that table or a Power Pivot data model, add slicers/timelines for interactivity, and use dynamic array formulas (FILTER, UNIQUE) for any custom KPI cards \u2014 then a simple 'Refresh All' updates every visual without manual range edits.",
      "id": "EX-H-001"
    },
    {
      "difficulty": "hard",
      "q": "Explain how the Excel Data Model (Power Pivot) and DAX-like measures let you go beyond normal PivotTable limits.",
      "a": "The Data Model lets you load multiple tables and define relationships between them (like a mini relational database) instead of relying on VLOOKUPs to flatten everything into one sheet, avoiding duplication and the classic 65,536+ row limits of legacy pivot approaches. Measures (using DAX) compute aggregations dynamically based on filter context across related tables, enabling things like distinct counts and time-intelligence calculations that plain PivotTables can't do natively.",
      "id": "EX-H-002"
    },
    {
      "difficulty": "hard",
      "q": "How do you optimize a very large, slow Excel workbook?",
      "a": "Convert volatile functions (OFFSET, INDIRECT, TODAY, NOW) to non-volatile equivalents where possible, avoid whole-column references in formulas, replace array formulas over huge ranges with helper columns or Power Query transformations done once, minimize conditional formatting rules, switch to manual calculation mode while editing, and move heavy lookups to INDEX/MATCH or the Data Model instead of nested VLOOKUPs.",
      "id": "EX-H-003"
    },
    {
      "difficulty": "hard",
      "q": "Design a formula to allocate a bonus pool proportionally to each employee's performance score, with a cap.",
      "a": "Compute each employee's share of total score, multiply by the pool, then cap and redistribute any capped excess \u2014 often solved iteratively, but a single-pass approximation uses MIN against the cap and a second pass to redistribute leftover.",
      "code": "// share before cap\n=MIN(pool * score / SUM(all_scores), cap)\n// then a second column sums the capped shortfall and redistributes\n// proportionally among employees not yet at the cap",
      "id": "EX-H-004"
    },
    {
      "difficulty": "hard",
      "q": "How would you audit a complex inherited workbook full of formulas for errors?",
      "a": "Use Formulas \u2192 Trace Precedents/Dependents to map dependencies, Show Formulas (Ctrl+`) to see all formulas at once, Error Checking to flag inconsistent formulas, Evaluate Formula to step through calculation logic, and cross-check totals with independent SUMIFS/COUNTIFS built from scratch rather than trusting existing chains blindly.",
      "id": "EX-H-005"
    },
    {
      "difficulty": "problem",
      "q": "Write a formula to extract the domain name from an email address in column A.",
      "a": "Use MID and FIND to locate the '@' symbol and pull everything after it.",
      "code": "=MID(A2, FIND(\"@\", A2)+1, LEN(A2))",
      "id": "EX-P-001"
    },
    {
      "difficulty": "problem",
      "q": "Write a formula to rank sales reps by total sales, handling ties by giving the same rank.",
      "a": "Use RANK.EQ against the full sales range.",
      "code": "=RANK.EQ(B2, $B$2:$B$100, 0)",
      "id": "EX-P-002"
    },
    {
      "difficulty": "problem",
      "q": "Write a formula to flag rows as duplicates based on two columns (Name and Date).",
      "a": "Use COUNTIFS to count how many times the combination appears up to and including the current row.",
      "code": "=IF(COUNTIFS($A$2:A2, A2, $B$2:B2, B2) > 1, \"Duplicate\", \"Unique\")",
      "id": "EX-P-003"
    },
    {
      "difficulty": "problem",
      "q": "Write a formula to calculate the number of working days between two dates, excluding weekends and holidays.",
      "a": "Use NETWORKDAYS with an optional holiday range.",
      "code": "=NETWORKDAYS(A2, B2, HolidayRange)",
      "id": "EX-P-004"
    },
    {
      "difficulty": "problem",
      "q": "Given a column of full names, write formulas to split them into first and last name.",
      "a": "Use LEFT/FIND for the first name and MID/FIND (or RIGHT/LEN) for the last name, assuming a single space separator.",
      "code": "=LEFT(A2, FIND(\" \", A2)-1)\n=MID(A2, FIND(\" \", A2)+1, LEN(A2))",
      "id": "EX-P-005"
    }
  ],
  "powerbi": [
    {
      "difficulty": "easy",
      "q": "What is Power BI and what are its main components?",
      "a": "Power BI is Microsoft's business intelligence platform for connecting to data, transforming it, modeling relationships, and building interactive visuals/dashboards. Main components: Power Query (data prep), Power Pivot/Data Model (relationships and DAX), Power View/Report canvas (visuals), and the Power BI Service (cloud publishing and sharing).",
      "id": "PO-E-001"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between Power BI Desktop and Power BI Service?",
      "a": "Power BI Desktop is the free Windows application used to build reports, models, and visuals locally. Power BI Service is the cloud platform where finished reports are published, shared, scheduled to refresh, and consumed via dashboards on the web or mobile.",
      "id": "PO-E-002"
    },
    {
      "difficulty": "easy",
      "q": "What is a dataset in Power BI?",
      "a": "A dataset is the data model \u2014 the tables, relationships, and measures \u2014 that has been loaded and shaped in Power BI, which one or more reports can then be built on top of.",
      "id": "PO-E-003"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between a report and a dashboard?",
      "a": "A report is a multi-page, fully interactive set of visuals built on one dataset with filtering/drill-down. A dashboard is a single-page, curated collection of pinned visuals \u2014 potentially from multiple reports/datasets \u2014 meant for a quick, high-level view.",
      "id": "PO-E-004"
    },
    {
      "difficulty": "easy",
      "q": "What are the different types of filters in Power BI?",
      "a": "Visual-level filters (apply to one visual), Page-level filters (apply to all visuals on a page), Report-level filters (apply across the whole report), and Drillthrough filters (pass context when navigating to a detail page).",
      "id": "PO-E-005"
    },
    {
      "difficulty": "easy",
      "q": "What is a slicer?",
      "a": "A slicer is a visual filter control placed directly on the report canvas, letting users interactively filter all connected visuals by clicking a value, e.g. a slicer of Year or Region.",
      "id": "PO-E-006"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between DAX and M language (Power Query)?",
      "a": "M is the functional language used in Power Query for extracting, transforming, and shaping data before it's loaded into the model. DAX (Data Analysis Expressions) is used after loading, to define calculated columns, measures, and calculated tables within the data model.",
      "id": "PO-E-007"
    },
    {
      "difficulty": "easy",
      "q": "What is Row-Level Security (RLS)?",
      "a": "RLS restricts what data individual users can see within the same report by defining roles with DAX filter expressions, so different users see only rows relevant to them (e.g. a regional manager sees only their region's data).",
      "id": "PO-E-008"
    },
    {
      "difficulty": "easy",
      "q": "What are the main types of visuals available in Power BI?",
      "a": "Common types include bar/column charts, line charts, pie/donut charts, tables and matrices, cards (KPIs), maps, scatter plots, and treemaps, plus custom visuals importable from the marketplace.",
      "id": "PO-E-009"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between a calculated column and a measure?",
      "a": "A calculated column is computed row-by-row at data refresh time and stored physically in the table (adding to model size). A measure is computed dynamically at query time based on the current filter/visual context and isn't stored per row \u2014 generally preferred for aggregations.",
      "id": "PO-E-010"
    },
    {
      "difficulty": "medium",
      "q": "Explain the difference between Import mode, DirectQuery, and Live Connection.",
      "a": "Import mode loads a compressed copy of the data into Power BI's in-memory engine \u2014 fastest performance but data is only as fresh as the last refresh. DirectQuery sends queries live to the source on every interaction \u2014 always current but slower and dependent on source performance. Live Connection connects directly to an existing Analysis Services/Power BI dataset model without importing or duplicating it.",
      "id": "PO-M-001"
    },
    {
      "difficulty": "medium",
      "q": "What is the DAX <code>CALCULATE</code> function and why is it considered the most important DAX function?",
      "a": "<code>CALCULATE</code> evaluates an expression in a modified filter context, letting you override or add filters \u2014 it's the mechanism behind most advanced DAX patterns like year-over-year comparisons or percent-of-total calculations, since almost every other filter-modifying function is really syntax sugar built on top of it.",
      "code": "Total Sales LY = CALCULATE(\n  SUM(Sales[Amount]),\n  SAMEPERIODLASTYEAR(Calendar[Date])\n)",
      "id": "PO-M-002"
    },
    {
      "difficulty": "medium",
      "q": "What is context transition in DAX?",
      "a": "Context transition happens when row context is converted into an equivalent filter context, which occurs automatically whenever <code>CALCULATE</code> is used inside a row context (e.g. inside a calculated column) \u2014 it's why measures behave differently when referenced from a row-context expression versus a plain filter context.",
      "id": "PO-M-003"
    },
    {
      "difficulty": "medium",
      "q": "Explain the difference between filter context and row context.",
      "a": "Row context exists when iterating row-by-row (like in a calculated column or iterator function such as SUMX), giving access to values in the current row. Filter context is the set of filters applied by slicers, visual axes, or CALCULATE that determines which rows are visible when an aggregation is evaluated.",
      "id": "PO-M-004"
    },
    {
      "difficulty": "medium",
      "q": "What is a star schema and why is it recommended for Power BI models?",
      "a": "A star schema has a central fact table (transactional data, e.g. Sales) connected to surrounding dimension tables (descriptive data, e.g. Date, Product, Customer) via one-to-many relationships. It's recommended because it minimizes ambiguous relationship paths, improves DAX performance, and matches how Power BI's VertiPaq engine compresses and queries data most efficiently, compared to a flat or snowflake structure.",
      "id": "PO-M-005"
    },
    {
      "difficulty": "medium",
      "q": "What's the difference between a one-to-many and many-to-many relationship in the data model, and what risk does many-to-many introduce?",
      "a": "One-to-many is the standard, unambiguous relationship type (e.g. one Customer to many Orders). Many-to-many relationships (both sides have duplicate keys) can cause ambiguous filter propagation and double-counting if not modeled carefully \u2014 often better resolved with a bridge table.",
      "id": "PO-M-006"
    },
    {
      "difficulty": "medium",
      "q": "How do time intelligence functions like <code>TOTALYTD</code> or <code>SAMEPERIODLASTYEAR</code> work?",
      "a": "They rely on a proper Date table (marked as a date table, containing every contiguous date) to internally manipulate the filter context over date ranges \u2014 e.g. <code>TOTALYTD</code> filters from the start of the year to the current date in context \u2014 which is why a dedicated calendar table is a best practice for any time-based DAX.",
      "id": "PO-M-007"
    },
    {
      "difficulty": "medium",
      "q": "What is the purpose of bookmarks in Power BI?",
      "a": "Bookmarks capture the current state of a report page (filters, visual visibility, slicer selections) so you can build interactive navigation, toggle between views (like different chart types), or create guided storytelling walkthroughs with buttons.",
      "id": "PO-M-008"
    },
    {
      "difficulty": "medium",
      "q": "Explain what 'query folding' means in Power Query and why it matters.",
      "a": "Query folding is when Power Query translates its transformation steps back into native queries (e.g. SQL) executed at the data source instead of pulling all raw data into Power BI and transforming it locally. It matters because it dramatically improves refresh performance \u2014 steps that break folding (like custom M functions) force the rest of the pipeline to run locally and can slow refreshes significantly.",
      "id": "PO-M-009"
    },
    {
      "difficulty": "hard",
      "q": "How would you design a Power BI data model for a company with sales across multiple fact tables (e.g. Orders, Returns, Budget) sharing common dimensions?",
      "a": "Build a star schema with shared conformed dimension tables (Date, Product, Region, Customer) each connected once to every fact table, avoiding duplicated dimension logic. Where fact tables have different granularities (e.g. Budget is monthly, Orders is daily), use a separate relationship strategy or bridge table so filter propagation stays correct, and keep fact-to-fact relationships indirect (through shared dimensions) rather than direct, to avoid ambiguity.",
      "id": "PO-H-001"
    },
    {
      "difficulty": "hard",
      "q": "Explain how the VertiPaq engine compresses data and why column cardinality matters for model performance.",
      "a": "VertiPaq is a columnar, in-memory storage engine that compresses each column independently using techniques like dictionary encoding (mapping distinct values to integers) and run-length encoding. High-cardinality columns (like GUIDs or exact timestamps) compress poorly and bloat model size/slow queries, which is why best practice is to reduce cardinality \u2014 e.g. splitting date and time into separate columns, or rounding unnecessary precision \u2014 wherever it won't hurt analysis.",
      "id": "PO-H-002"
    },
    {
      "difficulty": "hard",
      "q": "How would you troubleshoot a Power BI report that has become slow to load or interact with?",
      "a": "Use Performance Analyzer to see which visuals and DAX queries are the bottleneck, check for overly complex measures (especially heavy iterators like SUMX over large tables or nested CALCULATE), reduce the number of visuals per page, avoid bidirectional relationships and unnecessary many-to-many joins, ensure query folding isn't broken in Power Query, and consider aggregation tables or reducing imported column cardinality for very large fact tables.",
      "id": "PO-H-003"
    },
    {
      "difficulty": "hard",
      "q": "What's the difference between using a bidirectional relationship versus a DAX-only solution (like CROSSFILTER or TREATAS) to solve a cross-filtering requirement?",
      "a": "Bidirectional relationships change the model globally for every visual/measure that touches that relationship, which can introduce ambiguous filter paths and unintended results in unrelated visuals. Handling the cross-filtering need inside a specific measure with <code>CROSSFILTER</code> or virtual relationships via <code>TREATAS</code> keeps the model's default relationships single-directional (safer, more predictable) while still achieving the needed behavior exactly where it's required.",
      "id": "PO-H-004"
    },
    {
      "difficulty": "hard",
      "q": "Design a DAX measure to calculate a rolling 3-month average that correctly respects existing report filters.",
      "a": "Use CALCULATE with a date range filter built from the current filter context's last date, wrapped in DATESINPERIOD, and AVERAGEX or a divide of a rolling sum by a rolling day/month count so it still respects other slicers like Product or Region.",
      "code": "Rolling 3M Avg Sales =\nVAR LastDate = MAX(Calendar[Date])\nRETURN\nCALCULATE(\n  AVERAGE(Sales[Amount]),\n  DATESINPERIOD(Calendar[Date], LastDate, -3, MONTH)\n)",
      "id": "PO-H-005"
    },
    {
      "difficulty": "problem",
      "q": "Write a DAX measure for year-over-year sales growth percentage.",
      "a": "Compute current sales and last year's sales via SAMEPERIODLASTYEAR, then take the percentage difference, guarding against divide-by-zero with DIVIDE.",
      "code": "YoY Growth % =\nVAR CurrentSales = [Total Sales]\nVAR PriorSales = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(Calendar[Date]))\nRETURN DIVIDE(CurrentSales - PriorSales, PriorSales)",
      "id": "PO-P-001"
    },
    {
      "difficulty": "problem",
      "q": "Write a DAX measure to show each product's sales as a percentage of total sales (percent of grand total).",
      "a": "Divide the filtered sales by the sales with all filters on Product removed using ALL.",
      "code": "% of Total Sales =\nDIVIDE(\n  [Total Sales],\n  CALCULATE([Total Sales], ALL(Product))\n)",
      "id": "PO-P-002"
    },
    {
      "difficulty": "problem",
      "q": "Write a DAX measure to count distinct customers who purchased in the current filter context.",
      "a": "Use DISTINCTCOUNT on the customer key column from the fact table.",
      "code": "Distinct Customers = DISTINCTCOUNT(Sales[CustomerID])",
      "id": "PO-P-003"
    },
    {
      "difficulty": "problem",
      "q": "Write a DAX measure to classify customers into 'New' vs 'Returning' based on whether they had any orders before the current period.",
      "a": "Compare the customer's first purchase date (via CALCULATE/MIN ignoring current filters) to the start of the current filter period.",
      "code": "Customer Type =\nVAR FirstPurchase = CALCULATE(MIN(Sales[OrderDate]), ALL(Calendar))\nVAR PeriodStart = MIN(Calendar[Date])\nRETURN IF(FirstPurchase >= PeriodStart, \"New\", \"Returning\")",
      "id": "PO-P-004"
    },
    {
      "difficulty": "problem",
      "q": "Design a measure to show the top N products by sales, with an 'Others' bucket for the rest.",
      "a": "Rank products by sales, then use SWITCH/IF with RANKX to bucket anything beyond the top N as 'Others', typically applied via a calculated column on a disconnected table or dynamic parameter for the N value.",
      "id": "PO-P-005"
    }
  ],
  "ml": [
    {
      "difficulty": "easy",
      "q": "What is the difference between supervised and unsupervised learning?",
      "a": "Supervised learning trains on labeled data (input-output pairs) to predict outputs for new inputs, e.g. classification and regression. Unsupervised learning works on unlabeled data to find structure, like clusters or dimensionality reduction, without predefined outputs.",
      "id": "ML-E-001"
    },
    {
      "difficulty": "easy",
      "q": "What is overfitting and underfitting?",
      "a": "Overfitting is when a model learns the training data too well, including its noise, and performs poorly on new data (high variance, low bias). Underfitting is when a model is too simple to capture the underlying pattern, performing poorly on both training and test data (high bias).",
      "id": "ML-E-002"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between classification and regression?",
      "a": "Classification predicts a discrete category or class label (e.g. spam or not spam). Regression predicts a continuous numeric value (e.g. house price).",
      "id": "ML-E-003"
    },
    {
      "difficulty": "easy",
      "q": "What is a training set, validation set, and test set?",
      "a": "The training set is used to fit the model's parameters. The validation set is used to tune hyperparameters and select between models during development. The test set is held out entirely until the end to give an unbiased estimate of final performance on unseen data.",
      "id": "ML-E-004"
    },
    {
      "difficulty": "easy",
      "q": "What is cross-validation?",
      "a": "Cross-validation splits the data into multiple folds, training on some and validating on others across several rounds, then averaging performance \u2014 giving a more robust estimate of generalization than a single train/test split, especially with limited data.",
      "id": "ML-E-005"
    },
    {
      "difficulty": "easy",
      "q": "What is a confusion matrix?",
      "a": "A confusion matrix is a table showing counts of true positives, true negatives, false positives, and false negatives for a classification model, letting you compute metrics like precision, recall, and accuracy beyond a single overall score.",
      "id": "ML-E-006"
    },
    {
      "difficulty": "easy",
      "q": "What is the bias-variance tradeoff?",
      "a": "Bias is error from overly simplistic assumptions (underfitting); variance is error from sensitivity to small fluctuations in training data (overfitting). Reducing one often increases the other, so model selection aims to find the sweet spot minimizing total error.",
      "id": "ML-E-007"
    },
    {
      "difficulty": "easy",
      "q": "What is feature engineering?",
      "a": "Feature engineering is the process of creating, transforming, or selecting input variables to better represent the underlying problem to the model, often having a bigger impact on performance than the choice of algorithm itself.",
      "id": "ML-E-008"
    },
    {
      "difficulty": "easy",
      "q": "What is regularization and why is it used?",
      "a": "Regularization adds a penalty term to the loss function to discourage overly complex models (large coefficients), reducing overfitting. L1 (Lasso) can shrink coefficients to exactly zero (feature selection), while L2 (Ridge) shrinks them smoothly toward zero.",
      "id": "ML-E-009"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between a parametric and non-parametric model?",
      "a": "Parametric models assume a fixed functional form with a finite set of parameters learned from data (e.g. linear regression) \u2014 fast and simple but limited in flexibility. Non-parametric models don't assume a fixed form and can grow in complexity with more data (e.g. k-NN, decision trees) \u2014 more flexible but often need more data and compute.",
      "id": "ML-E-010"
    },
    {
      "difficulty": "easy",
      "q": "What is a decision tree?",
      "a": "A decision tree is a flowchart-like model that splits data recursively on feature thresholds to arrive at a prediction, chosen to maximize a purity metric like Gini impurity or information gain at each split \u2014 easy to interpret but prone to overfitting if not pruned.",
      "id": "ML-E-011"
    },
    {
      "difficulty": "easy",
      "q": "What is the purpose of a loss function?",
      "a": "A loss function quantifies how far a model's predictions are from the true values, giving the optimizer (e.g. gradient descent) a signal to minimize during training \u2014 e.g. mean squared error for regression, cross-entropy for classification.",
      "id": "ML-E-012"
    },
    {
      "difficulty": "medium",
      "q": "Explain the difference between bagging and boosting.",
      "a": "Bagging (e.g. Random Forest) trains multiple models independently and in parallel on bootstrapped samples of the data, then averages/votes their predictions to reduce variance. Boosting (e.g. XGBoost, AdaBoost) trains models sequentially, where each new model focuses on correcting the errors of the previous ones, reducing bias but with more risk of overfitting if not regularized.",
      "id": "ML-M-001"
    },
    {
      "difficulty": "medium",
      "q": "What is the curse of dimensionality?",
      "a": "As the number of features grows, the volume of the feature space grows exponentially, making data increasingly sparse \u2014 distances between points become less meaningful, models need exponentially more data to generalize well, and overfitting risk rises. Dimensionality reduction (PCA) or feature selection are common mitigations.",
      "id": "ML-M-002"
    },
    {
      "difficulty": "medium",
      "q": "How does a Random Forest reduce overfitting compared to a single decision tree?",
      "a": "It trains many decision trees on bootstrapped samples of the data, and at each split only considers a random subset of features, decorrelating the trees. Averaging (regression) or majority voting (classification) across many decorrelated trees reduces the variance that a single deep tree would have.",
      "id": "ML-M-003"
    },
    {
      "difficulty": "medium",
      "q": "What is gradient descent and what are its main variants?",
      "a": "Gradient descent iteratively updates model parameters in the direction that reduces the loss function, scaled by a learning rate. Batch gradient descent uses the whole dataset per update (stable but slow), stochastic gradient descent (SGD) uses one sample at a time (fast, noisy), and mini-batch combines both for a practical balance.",
      "id": "ML-M-004"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between precision and recall, and when would you optimize for one over the other?",
      "a": "Precision = TP/(TP+FP), the fraction of positive predictions that were correct. Recall = TP/(TP+FN), the fraction of actual positives correctly identified. You'd optimize for precision when false positives are costly (e.g. flagging legitimate emails as spam), and recall when false negatives are costly (e.g. missing a cancer diagnosis).",
      "id": "ML-M-005"
    },
    {
      "difficulty": "medium",
      "q": "What is regularization's L1 vs L2 penalty and how do they differ in effect?",
      "a": "L1 (Lasso) adds the sum of absolute coefficient values to the loss, which tends to push some coefficients exactly to zero \u2014 performing implicit feature selection. L2 (Ridge) adds the sum of squared coefficients, shrinking all coefficients smoothly toward zero without eliminating any, generally more stable when features are correlated.",
      "id": "ML-M-006"
    },
    {
      "difficulty": "medium",
      "q": "How do you handle imbalanced classification datasets?",
      "a": "Options include resampling (oversampling the minority class with SMOTE, or undersampling the majority), using class weights in the loss function to penalize minority-class errors more, choosing evaluation metrics beyond accuracy (precision/recall, F1, PR-AUC), and trying algorithms naturally robust to imbalance like tree ensembles.",
      "id": "ML-M-007"
    },
    {
      "difficulty": "medium",
      "q": "What is the ROC curve and AUC, and what do they measure?",
      "a": "The ROC curve plots true positive rate against false positive rate across all classification thresholds. AUC (Area Under the Curve) summarizes it into a single number between 0.5 (random) and 1 (perfect), representing the probability the model ranks a random positive example higher than a random negative one \u2014 useful for comparing models independent of a specific threshold.",
      "id": "ML-M-008"
    },
    {
      "difficulty": "medium",
      "q": "Explain how k-means clustering works and its main limitation.",
      "a": "K-means randomly initializes k centroids, assigns each point to its nearest centroid, recomputes centroids as the mean of assigned points, and repeats until convergence. Its main limitations are needing to specify k in advance, sensitivity to initialization (mitigated by k-means++), and an assumption that clusters are roughly spherical and similarly sized.",
      "id": "ML-M-009"
    },
    {
      "difficulty": "medium",
      "q": "What is PCA (Principal Component Analysis) and what problem does it solve?",
      "a": "PCA reduces dimensionality by finding orthogonal directions (principal components) that capture the maximum variance in the data, projecting data onto the top few components. It's used to reduce noise, speed up training, visualize high-dimensional data, and address multicollinearity \u2014 at the cost of losing direct interpretability of the transformed features.",
      "id": "ML-M-010"
    },
    {
      "difficulty": "medium",
      "q": "What is hyperparameter tuning, and what methods are commonly used?",
      "a": "Hyperparameters (like learning rate or tree depth) are set before training rather than learned from data. Common tuning methods: grid search (exhaustive over a defined grid), random search (samples randomly, often more efficient), and Bayesian optimization (models the objective to intelligently choose the next candidate).",
      "id": "ML-M-011"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between L1/L2 regularization and dropout in neural networks?",
      "a": "L1/L2 regularization penalize large weights directly in the loss function, encouraging simpler models. Dropout randomly deactivates a fraction of neurons during each training pass, forcing the network to not rely on any single neuron and effectively training an ensemble of subnetworks \u2014 a different mechanism achieving a similar regularizing effect.",
      "id": "ML-M-012"
    },
    {
      "difficulty": "hard",
      "q": "Walk through how you would design an end-to-end ML system to detect fraudulent transactions in production.",
      "a": "Start with the business definition of fraud and acceptable false-positive cost, then build a feature pipeline (transaction velocity, device/IP signals, historical behavior) with careful attention to data leakage (features must only use information available at prediction time). Given severe class imbalance, use metrics like PR-AUC and cost-sensitive thresholds rather than accuracy. Train a gradient-boosted tree or similar model, validate with time-based splits (not random, since fraud patterns drift), and deploy with monitoring for feature drift and model decay, plus a feedback loop from confirmed fraud/false-positive labels to retrain periodically.",
      "id": "ML-H-001"
    },
    {
      "difficulty": "hard",
      "q": "Explain the difference between L-BFGS, SGD, and Adam optimizers, and when each is preferable.",
      "a": "L-BFGS is a quasi-Newton batch method using second-order curvature approximations \u2014 effective for small, smooth, convex-ish problems but doesn't scale well to huge datasets or non-convex deep nets. SGD updates on small batches with a fixed or scheduled learning rate \u2014 simple and generalizes well but sensitive to learning-rate tuning. Adam adapts the learning rate per parameter using running estimates of first and second moments of the gradients, converging faster and being more robust to hyperparameters, making it the default for most deep learning, though plain SGD with momentum sometimes generalizes better for image classification.",
      "id": "ML-H-002"
    },
    {
      "difficulty": "hard",
      "q": "How would you detect and diagnose data leakage in a model that has suspiciously high performance?",
      "a": "Check whether any feature is derived from or correlated with the target in a way that wouldn't be available at prediction time (e.g. a feature computed after the outcome occurred), verify the train/test split respects temporal or grouping boundaries (no overlapping IDs or future information in the training set), inspect feature importances for a suspiciously dominant single feature, and try removing suspect features to see if performance drops to a more realistic level.",
      "id": "ML-H-003"
    },
    {
      "difficulty": "hard",
      "q": "Explain the exploration-exploitation tradeoff in the context of a recommendation or bandit system, and how you'd address it.",
      "a": "Exploitation means always recommending what currently looks best based on past data, which risks getting stuck on a locally-optimal but suboptimal choice and never discovering better options with less historical data. Exploration means occasionally trying less-certain options to gather more information. Approaches like epsilon-greedy, Upper Confidence Bound (UCB), or Thompson Sampling balance the two by systematically allocating some traffic to exploration proportional to uncertainty.",
      "id": "ML-H-004"
    },
    {
      "difficulty": "hard",
      "q": "How would you evaluate whether a new model is actually better before fully replacing a production model?",
      "a": "Run an offline evaluation against a held-out, time-respecting test set with the same metrics used in production, then run an online A/B test with proper randomization and a pre-registered primary metric and minimum detectable effect, monitoring for guardrail metrics (latency, unrelated business KPIs) to catch unintended side effects, and only roll out gradually (canary/shadow deployment) once statistical significance and stability are confirmed.",
      "id": "ML-H-005"
    },
    {
      "difficulty": "hard",
      "q": "What is the difference between generative and discriminative models, and why does it matter?",
      "a": "Discriminative models learn the decision boundary or conditional probability P(y|x) directly (e.g. logistic regression, SVM) \u2014 usually better for pure classification accuracy. Generative models learn the joint distribution P(x,y), effectively modeling how the data was generated, which allows them to generate new samples and handle missing data more naturally, but often require more assumptions and data to model well (e.g. Naive Bayes, GANs, VAEs).",
      "id": "ML-H-006"
    },
    {
      "difficulty": "problem",
      "q": "Given a dataset with 90% negative and 10% positive class, why is accuracy a poor metric, and what would you compute instead?",
      "a": "A model predicting the majority class every time gets 90% accuracy while being useless. Use precision, recall, F1-score, and PR-AUC instead, since they explicitly account for how the model handles the minority class.",
      "id": "ML-P-001"
    },
    {
      "difficulty": "problem",
      "q": "Write pseudocode/code for k-fold cross-validation from scratch (conceptually) using scikit-learn.",
      "a": "Split the data into k folds, train on k-1 folds and validate on the remaining fold, rotate which fold is held out, and average the resulting scores.",
      "code": "from sklearn.model_selection import KFold\nfrom sklearn.metrics import accuracy_score\n\nkf = KFold(n_splits=5, shuffle=True, random_state=42)\nscores = []\nfor train_idx, val_idx in kf.split(X):\n    model.fit(X[train_idx], y[train_idx])\n    preds = model.predict(X[val_idx])\n    scores.append(accuracy_score(y[val_idx], preds))\nprint(sum(scores) / len(scores))",
      "id": "ML-P-002"
    },
    {
      "difficulty": "problem",
      "q": "You train a model that gets 99% training accuracy but 65% test accuracy. Diagnose the issue and propose fixes.",
      "a": "This is a classic overfitting signature \u2014 the model memorized training data instead of learning generalizable patterns. Fixes: add regularization (L1/L2, dropout), simplify the model (fewer features/lower depth), gather more training data, use cross-validation for more reliable model selection, and apply early stopping if it's an iterative model.",
      "id": "ML-P-003"
    },
    {
      "difficulty": "problem",
      "q": "Implement a simple function to compute precision, recall, and F1 from true/predicted labels.",
      "a": "Count true positives, false positives, and false negatives, then apply the standard formulas.",
      "code": "def precision_recall_f1(y_true, y_pred):\n    tp = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 1)\n    fp = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 1)\n    fn = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 0)\n    precision = tp / (tp + fp) if (tp + fp) else 0\n    recall = tp / (tp + fn) if (tp + fn) else 0\n    f1 = 2 * precision * recall / (precision + recall) if (precision + recall) else 0\n    return precision, recall, f1",
      "id": "ML-P-004"
    },
    {
      "difficulty": "problem",
      "q": "How would you choose between logistic regression, random forest, and XGBoost for a tabular classification problem?",
      "a": "Start with logistic regression as a fast, interpretable baseline, especially if features are roughly linearly separable and interpretability matters. Move to Random Forest if relationships are non-linear and you want robustness with minimal tuning. Use XGBoost/LightGBM when squeezing out maximum predictive performance matters more than interpretability and you have time to tune hyperparameters \u2014 it's typically the strongest off-the-shelf option for structured/tabular data.",
      "id": "ML-P-005"
    }
  ],
  "nlp": [
    {
      "difficulty": "easy",
      "q": "What is tokenization?",
      "a": "Tokenization is splitting text into smaller units (tokens) \u2014 words, subwords, or characters \u2014 that a model can process. It's usually the first step in any NLP pipeline.",
      "id": "NL-E-001"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between stemming and lemmatization?",
      "a": "Stemming crudely chops word endings using fixed rules (e.g. 'running' \u2192 'run') and can produce non-words. Lemmatization uses vocabulary and grammar rules to reduce a word to its proper dictionary base form (its lemma), which is more accurate but slower.",
      "id": "NL-E-002"
    },
    {
      "difficulty": "easy",
      "q": "What are stop words and why are they sometimes removed?",
      "a": "Stop words are common, low-information words like 'the', 'is', 'and'. They're often removed in traditional NLP pipelines (like bag-of-words) to reduce noise and focus on meaningful terms, though modern transformer models typically keep them since context matters.",
      "id": "NL-E-003"
    },
    {
      "difficulty": "easy",
      "q": "What is Bag of Words (BoW)?",
      "a": "BoW represents text as a vector of word counts (or presence/absence), ignoring grammar and word order entirely \u2014 simple and fast but loses all sequential/contextual information.",
      "id": "NL-E-004"
    },
    {
      "difficulty": "easy",
      "q": "What is TF-IDF?",
      "a": "TF-IDF (Term Frequency\u2013Inverse Document Frequency) weighs a word's importance in a document relative to a whole corpus \u2014 words frequent in one document but rare across the corpus get high scores, downweighting common words that appear everywhere.",
      "id": "NL-E-005"
    },
    {
      "difficulty": "easy",
      "q": "What is a word embedding?",
      "a": "A word embedding is a dense vector representation of a word, learned so that semantically similar words end up close together in the vector space, unlike sparse one-hot or count-based representations.",
      "id": "NL-E-006"
    },
    {
      "difficulty": "easy",
      "q": "What is Named Entity Recognition (NER)?",
      "a": "NER is the task of identifying and classifying spans of text into predefined categories like person names, organizations, locations, and dates.",
      "id": "NL-E-007"
    },
    {
      "difficulty": "easy",
      "q": "What is part-of-speech (POS) tagging?",
      "a": "POS tagging assigns a grammatical category (noun, verb, adjective, etc.) to each token in a sentence, which is often a building block for downstream parsing or feature engineering.",
      "id": "NL-E-008"
    },
    {
      "difficulty": "easy",
      "q": "What is n-gram?",
      "a": "An n-gram is a contiguous sequence of n items (usually words or characters) from text, e.g. bigrams (n=2) capture local word pairs, helping preserve some order information that single-word (unigram) models lose.",
      "id": "NL-E-009"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between rule-based and statistical/ML-based NLP approaches?",
      "a": "Rule-based approaches use hand-crafted linguistic rules and pattern matching (predictable but brittle and hard to scale). Statistical/ML approaches learn patterns from data (more flexible and scalable, but require training data and are less interpretable).",
      "id": "NL-E-010"
    },
    {
      "difficulty": "medium",
      "q": "Explain word2vec and its two training architectures.",
      "a": "Word2vec learns dense word embeddings by predicting context from words (or vice versa) over a large corpus. CBOW (Continuous Bag of Words) predicts a target word from its surrounding context words; Skip-gram does the reverse, predicting surrounding context words from a target word \u2014 skip-gram tends to work better for rare words and smaller datasets.",
      "id": "NL-M-001"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between word2vec/GloVe embeddings and contextual embeddings (like BERT)?",
      "a": "Word2vec and GloVe produce one fixed vector per word regardless of context, so 'bank' has the same embedding whether it means a riverbank or a financial institution. Contextual embeddings (BERT, ELMo) generate a different vector for each occurrence of a word based on its surrounding sentence, capturing polysemy and context-dependent meaning.",
      "id": "NL-M-002"
    },
    {
      "difficulty": "medium",
      "q": "What is the attention mechanism, at a high level?",
      "a": "Attention lets a model dynamically weigh how much each input element (e.g. token) contributes to representing another element, instead of compressing an entire sequence into one fixed vector \u2014 it computes a weighted combination of value vectors, with weights derived from the compatibility (dot-product) between query and key vectors.",
      "id": "NL-M-003"
    },
    {
      "difficulty": "medium",
      "q": "What is the transformer architecture and why did it replace RNNs for most NLP tasks?",
      "a": "The transformer processes entire sequences in parallel using self-attention to model relationships between all tokens directly, rather than sequentially like RNNs. This parallelism makes training much faster on modern hardware, and self-attention captures long-range dependencies better than RNNs, which struggle with vanishing gradients over long sequences.",
      "id": "NL-M-004"
    },
    {
      "difficulty": "medium",
      "q": "What is perplexity and what does it measure?",
      "a": "Perplexity measures how well a language model predicts a sample of text \u2014 it's the exponentiated average negative log-likelihood per token. Lower perplexity means the model assigns higher probability to the actual text, indicating a better fit; it's essentially a measure of the model's 'surprise'.",
      "id": "NL-M-005"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between extractive and abstractive summarization?",
      "a": "Extractive summarization selects and stitches together existing sentences/phrases directly from the source text. Abstractive summarization generates new sentences that paraphrase and condense the meaning, similar to how a human would summarize, requiring a generative model.",
      "id": "NL-M-006"
    },
    {
      "difficulty": "medium",
      "q": "What is BLEU score and what are its limitations?",
      "a": "BLEU measures n-gram overlap between a generated text and one or more reference translations/summaries, commonly used for machine translation. Its limitations include penalizing valid paraphrases that don't match reference wording exactly, ignoring semantic meaning, and correlating poorly with human judgment for creative or open-ended generation.",
      "id": "NL-M-007"
    },
    {
      "difficulty": "medium",
      "q": "What is subword tokenization (e.g. Byte-Pair Encoding), and why is it used over word-level tokenization?",
      "a": "Subword tokenization breaks rare or unknown words into smaller, frequently-occurring pieces (e.g. 'unhappiness' \u2192 'un' + 'happiness') built from a fixed vocabulary learned by merging frequent character pairs. This avoids the out-of-vocabulary problem of word-level tokenization while keeping vocabulary size manageable, unlike character-level tokenization which produces very long sequences.",
      "id": "NL-M-008"
    },
    {
      "difficulty": "medium",
      "q": "Explain the difference between masked language modeling and causal (autoregressive) language modeling.",
      "a": "Masked language modeling (used by BERT) randomly hides tokens in the input and trains the model to predict them using both left and right context \u2014 good for understanding tasks. Causal/autoregressive language modeling (used by GPT) predicts each next token using only preceding context, which is naturally suited to text generation since it matches how text is produced left-to-right.",
      "id": "NL-M-009"
    },
    {
      "difficulty": "hard",
      "q": "Explain self-attention mathematically: how are Query, Key, and Value matrices used to compute attention output?",
      "a": "Each token's embedding is projected into Query (Q), Key (K), and Value (V) vectors via learned weight matrices. Attention scores are computed as the scaled dot product of Q with every K (<code>QK^T / sqrt(d_k)</code>), passed through softmax to get weights summing to 1, which are then used to compute a weighted sum of the V vectors \u2014 producing an output representation for each token that blends information from the whole sequence in proportion to relevance.",
      "id": "NL-H-001"
    },
    {
      "difficulty": "hard",
      "q": "How would you fine-tune a pretrained transformer (like BERT) for a custom text classification task, and what are common pitfalls?",
      "a": "Add a classification head (a linear layer) on top of the pooled [CLS] token output, then train end-to-end on labeled data with a small learning rate (typically 1e-5 to 5e-5) for a few epochs to avoid catastrophic forgetting of pretrained knowledge. Common pitfalls: using too high a learning rate (destroys pretrained weights), too few epochs/data (underfits the head), class imbalance in the fine-tuning set, and evaluating without a proper held-out split leading to overly optimistic results.",
      "id": "NL-H-002"
    },
    {
      "difficulty": "hard",
      "q": "What is catastrophic forgetting in the context of fine-tuning large language models, and how can it be mitigated?",
      "a": "Catastrophic forgetting is when fine-tuning on a new task overwrites previously learned general knowledge, degrading performance on tasks the model used to handle well. Mitigations include using a low learning rate, freezing earlier layers and only fine-tuning later ones, parameter-efficient methods like LoRA/adapters that add small trainable modules instead of updating all weights, and mixing in some original pretraining-style data during fine-tuning.",
      "id": "NL-H-003"
    },
    {
      "difficulty": "hard",
      "q": "Explain how retrieval-augmented generation (RAG) works and what problem it solves.",
      "a": "RAG combines a retriever (which searches an external knowledge base, typically via vector similarity search over embeddings) with a generator (an LLM) that conditions its output on the retrieved documents alongside the user query. It solves the problem of LLMs having a fixed, potentially outdated or incomplete knowledge cutoff and hallucinating facts, by grounding generation in retrieved, verifiable source text \u2014 without needing to retrain the model on new information.",
      "id": "NL-H-004"
    },
    {
      "difficulty": "hard",
      "q": "What causes hallucination in large language models, and what are practical strategies to reduce it?",
      "a": "Hallucination arises because LLMs are trained to produce statistically plausible continuations, not verified facts \u2014 they have no built-in mechanism to distinguish 'confident and correct' from 'confident and wrong'. Mitigations include retrieval augmentation to ground answers in real sources, lower sampling temperature for factual tasks, prompting the model to cite sources or express uncertainty, fine-tuning/RLHF specifically penalizing unsupported claims, and post-hoc fact-verification pipelines.",
      "id": "NL-H-005"
    },
    {
      "difficulty": "hard",
      "q": "Compare encoder-only, decoder-only, and encoder-decoder transformer architectures, and give a task suited to each.",
      "a": "Encoder-only models (BERT) use bidirectional self-attention and are suited to understanding tasks like classification or NER, since they see the full context at once. Decoder-only models (GPT) use causal (left-to-right) attention and are suited to open-ended generation. Encoder-decoder models (T5, original Transformer) encode an input sequence fully, then generate an output sequence conditioned on it, suited to sequence-to-sequence tasks like translation or summarization where input and output are distinct sequences.",
      "id": "NL-H-006"
    },
    {
      "difficulty": "problem",
      "q": "Write code to compute TF-IDF vectors for a small corpus using scikit-learn.",
      "a": "Use TfidfVectorizer to fit and transform a list of documents into a sparse TF-IDF matrix.",
      "code": "from sklearn.feature_extraction.text import TfidfVectorizer\n\ndocs = [\"the cat sat on the mat\", \"the dog chased the cat\"]\nvectorizer = TfidfVectorizer()\ntfidf_matrix = vectorizer.fit_transform(docs)\nprint(vectorizer.get_feature_names_out())\nprint(tfidf_matrix.toarray())",
      "id": "NL-P-001"
    },
    {
      "difficulty": "problem",
      "q": "Write a simple function to compute cosine similarity between two sentence embeddings.",
      "a": "Cosine similarity is the dot product of two vectors divided by the product of their magnitudes, measuring the angle between them regardless of scale.",
      "code": "import numpy as np\n\ndef cosine_similarity(a, b):\n    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))",
      "id": "NL-P-002"
    },
    {
      "difficulty": "problem",
      "q": "Design a basic pipeline to build a spam classifier from raw email text.",
      "a": "Clean and tokenize the text (lowercase, remove punctuation/stop words), vectorize with TF-IDF or embeddings, split into train/test sets, train a classifier (e.g. logistic regression or naive Bayes as a strong simple baseline for text), and evaluate with precision/recall/F1 given spam datasets are usually imbalanced.",
      "id": "NL-P-003"
    },
    {
      "difficulty": "problem",
      "q": "How would you deduplicate near-identical documents in a large text corpus efficiently?",
      "a": "Convert documents into MinHash signatures (or use embedding-based similarity with an approximate nearest neighbor index like FAISS), then use Locality-Sensitive Hashing (LSH) to bucket similar documents together without doing an expensive O(n\u00b2) pairwise comparison, finally applying a similarity threshold within candidate buckets to confirm duplicates.",
      "id": "NL-P-004"
    },
    {
      "difficulty": "problem",
      "q": "Write code to find the most similar word to a given word using pretrained word embeddings.",
      "a": "Load pretrained vectors and compute cosine similarity between the target word and all others, returning the top matches.",
      "code": "from gensim.models import KeyedVectors\n\nmodel = KeyedVectors.load_word2vec_format('vectors.bin', binary=True)\nmodel.most_similar('king', topn=5)",
      "id": "NL-P-005"
    }
  ],
  "dl": [
    {
      "difficulty": "easy",
      "q": "What is a neural network?",
      "a": "A neural network is a model composed of layers of interconnected nodes (neurons), each applying a weighted sum plus a nonlinear activation function, that learns to map inputs to outputs by adjusting weights through training (backpropagation + gradient descent).",
      "id": "DL-E-001"
    },
    {
      "difficulty": "easy",
      "q": "What is an activation function and why is it needed?",
      "a": "An activation function introduces non-linearity into a neuron's output. Without it, stacking multiple layers would be mathematically equivalent to a single linear transformation, no matter how many layers you add \u2014 non-linearity is what lets networks model complex patterns.",
      "id": "DL-E-002"
    },
    {
      "difficulty": "easy",
      "q": "Name common activation functions and one property of each.",
      "a": "Sigmoid squashes output to (0,1) but suffers vanishing gradients at extremes. Tanh squashes to (-1,1), zero-centered but still saturates. ReLU (<code>max(0,x)</code>) is fast and avoids saturation for positive inputs but can 'die' for negative inputs. Softmax converts a vector into a probability distribution, used in output layers for multi-class classification.",
      "id": "DL-E-003"
    },
    {
      "difficulty": "easy",
      "q": "What is backpropagation?",
      "a": "Backpropagation is the algorithm that computes the gradient of the loss with respect to every weight in the network by applying the chain rule backward from the output layer to the input layer, which is then used by gradient descent to update the weights.",
      "id": "DL-E-004"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between an epoch, a batch, and an iteration?",
      "a": "An epoch is one full pass through the entire training dataset. A batch is a subset of the data processed together before one weight update. An iteration is one such weight update \u2014 so if you have 1000 samples and a batch size of 100, one epoch consists of 10 iterations.",
      "id": "DL-E-005"
    },
    {
      "difficulty": "easy",
      "q": "What is a convolutional layer used for?",
      "a": "A convolutional layer slides small learnable filters across an input (typically an image) to detect local patterns like edges or textures, sharing the same weights across spatial locations \u2014 dramatically reducing parameters compared to a fully connected layer while preserving spatial structure.",
      "id": "DL-E-006"
    },
    {
      "difficulty": "easy",
      "q": "What is pooling in a CNN?",
      "a": "Pooling (e.g. max pooling) downsamples feature maps by summarizing local regions into a single value, reducing spatial dimensions and computation while adding a degree of translation invariance.",
      "id": "DL-E-007"
    },
    {
      "difficulty": "easy",
      "q": "What is the vanishing gradient problem?",
      "a": "In deep networks, gradients can shrink exponentially as they're backpropagated through many layers (especially with saturating activations like sigmoid/tanh), causing earlier layers to learn extremely slowly or not at all.",
      "id": "DL-E-008"
    },
    {
      "difficulty": "easy",
      "q": "What is a recurrent neural network (RNN)?",
      "a": "An RNN processes sequential data by maintaining a hidden state that's updated at each time step, carrying information from previous steps forward \u2014 suited to tasks where order matters, like time series or text, though basic RNNs struggle with long-range dependencies.",
      "id": "DL-E-009"
    },
    {
      "difficulty": "easy",
      "q": "What is the purpose of a loss function like cross-entropy in classification?",
      "a": "Cross-entropy measures the difference between the predicted probability distribution and the true label distribution, penalizing confident wrong predictions heavily \u2014 it's the standard loss for classification because its gradient behaves well with softmax outputs.",
      "id": "DL-E-010"
    },
    {
      "difficulty": "medium",
      "q": "Explain how dropout works and why it helps prevent overfitting.",
      "a": "During training, dropout randomly zeroes out a fraction of neurons (with probability p) in a layer for each forward/backward pass, forcing the network to not depend too heavily on any single neuron and effectively training an ensemble of thinned sub-networks that are combined implicitly at test time (with activations scaled accordingly).",
      "id": "DL-M-001"
    },
    {
      "difficulty": "medium",
      "q": "What is batch normalization and what problem does it solve?",
      "a": "Batch normalization normalizes a layer's inputs (mean 0, variance 1) across each mini-batch, then applies a learnable scale and shift. It addresses internal covariate shift \u2014 the distribution of layer inputs changing as earlier layers' weights update \u2014 allowing higher learning rates, faster convergence, and acting as a mild regularizer.",
      "id": "DL-M-002"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between LSTM and a vanilla RNN?",
      "a": "An LSTM adds a memory cell and three gates (input, forget, output) that learn to control what information to keep, discard, or output at each time step, letting gradients flow more easily across long sequences via the cell state's near-linear path \u2014 solving the vanishing gradient problem that limits vanilla RNNs to short-term dependencies.",
      "id": "DL-M-003"
    },
    {
      "difficulty": "medium",
      "q": "Explain the difference between L2 regularization, dropout, and early stopping as regularization techniques.",
      "a": "L2 regularization penalizes large weights directly in the loss function, keeping the model smoother. Dropout randomly disables neurons during training to prevent co-adaptation. Early stopping halts training once validation loss stops improving, avoiding the later epochs where the model starts memorizing training noise. They can be, and often are, combined.",
      "id": "DL-M-004"
    },
    {
      "difficulty": "medium",
      "q": "What is transfer learning, and why is it effective for deep learning tasks with limited data?",
      "a": "Transfer learning reuses a model pretrained on a large, related dataset (e.g. ImageNet) as a starting point, then fine-tunes some or all of its layers on a new, often smaller, target dataset. It's effective because early layers of deep networks tend to learn general, reusable features (edges, textures, basic shapes) that transfer well, letting the new task benefit from far more effective training signal than its limited data alone could provide.",
      "id": "DL-M-005"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between a CNN and a fully connected network for image tasks?",
      "a": "A fully connected network treats every pixel as an independent input with its own weights, ignoring spatial structure and requiring enormous parameter counts for images. A CNN uses weight-sharing convolutional filters that exploit spatial locality and translation invariance, drastically reducing parameters while better capturing patterns like edges and shapes regardless of position in the image.",
      "id": "DL-M-006"
    },
    {
      "difficulty": "medium",
      "q": "What is weight initialization, and why does it matter (e.g. Xavier/He initialization)?",
      "a": "Poor initialization (e.g. all zeros, or values too large/small) can cause activations or gradients to vanish or explode as they propagate through layers. Xavier initialization scales weights based on the number of input/output units to keep variance roughly stable through layers with tanh/sigmoid activations, while He initialization uses a similar idea tuned for ReLU, accounting for the fact that ReLU zeroes out half its inputs on average.",
      "id": "DL-M-007"
    },
    {
      "difficulty": "medium",
      "q": "What is the exploding gradient problem and how is it typically addressed?",
      "a": "Exploding gradients occur when gradients grow exponentially during backpropagation through many layers (or long sequences), causing unstable, huge weight updates. It's addressed with gradient clipping (capping gradient norm at a threshold), careful weight initialization, and normalization techniques like batch/layer norm.",
      "id": "DL-M-008"
    },
    {
      "difficulty": "medium",
      "q": "Explain what an autoencoder is and a common use case.",
      "a": "An autoencoder is a neural network trained to reconstruct its input by compressing it through a lower-dimensional bottleneck (encoder) and reconstructing from that compressed representation (decoder). Common uses include dimensionality reduction, denoising, and anomaly detection (since anomalies typically reconstruct poorly).",
      "id": "DL-M-009"
    },
    {
      "difficulty": "hard",
      "q": "Explain how residual connections (ResNet) solve the degradation problem in very deep networks.",
      "a": "As plain networks get deeper, accuracy can degrade even on training data \u2014 not from overfitting but because deeper stacks of non-linear layers struggle to learn even an identity mapping when that would be optimal. Residual connections add a skip connection so each block learns a residual function <code>F(x)</code> added to the input (<code>output = F(x) + x</code>), making it trivial for a block to approximate identity by driving F(x) toward zero, and providing a shorter gradient path back through the skip connections, which mitigates vanishing gradients in very deep networks.",
      "id": "DL-H-001"
    },
    {
      "difficulty": "hard",
      "q": "Derive, at a high level, why the softmax + cross-entropy combination has a particularly simple gradient, and why this matters in practice.",
      "a": "For softmax output <code>p_i</code> and one-hot target <code>y_i</code>, the gradient of cross-entropy loss with respect to the pre-softmax logits simplifies to <code>p_i - y_i</code> \u2014 a clean, well-behaved signal that doesn't vanish/explode as it starts backpropagation. This numerical simplicity and stability is why the pairing is the near-universal default for classification output layers rather than combining softmax with, say, mean squared error.",
      "id": "DL-H-002"
    },
    {
      "difficulty": "hard",
      "q": "Explain how mixed-precision training works and why it can speed up training without hurting accuracy much.",
      "a": "Mixed-precision training performs most computations (forward/backward pass matrix multiplies) in FP16 (or bfloat16) for speed and memory savings on modern GPU tensor cores, while keeping a master copy of weights in FP32 for stable updates and using loss scaling to prevent small gradient values from underflowing to zero in FP16. This roughly halves memory usage and can significantly speed up training with minimal accuracy impact when done correctly.",
      "id": "DL-H-003"
    },
    {
      "difficulty": "hard",
      "q": "Compare the computational and memory trade-offs of training a large transformer with data parallelism versus model parallelism.",
      "a": "Data parallelism replicates the full model on each device, splitting the batch across them and synchronizing gradients \u2014 simple to implement but requires the whole model to fit in each device's memory, limiting model size. Model parallelism splits the model itself (layers or tensor operations) across devices, allowing models too large for one device to train, at the cost of added communication overhead between devices and more complex implementation (e.g. pipeline parallelism, tensor parallelism) to keep devices utilized.",
      "id": "DL-H-004"
    },
    {
      "difficulty": "hard",
      "q": "What causes mode collapse in GANs, and what techniques help mitigate it?",
      "a": "Mode collapse happens when the generator finds a small set of outputs that reliably fool the discriminator and stops exploring the full diversity of the target distribution, since it's optimizing to beat the discriminator rather than to match the full data distribution. Mitigations include minibatch discrimination (letting the discriminator compare samples within a batch to spot lack of diversity), Wasserstein GAN loss (provides smoother, more informative gradients), unrolled GANs, and architectural/training tricks like feature matching.",
      "id": "DL-H-005"
    },
    {
      "difficulty": "hard",
      "q": "Explain the role of positional encoding in transformers, and why it's necessary.",
      "a": "Self-attention itself is permutation-invariant \u2014 it has no inherent sense of token order since it processes all tokens' relationships in parallel. Positional encodings (fixed sinusoidal patterns or learned embeddings) are added to token embeddings to inject information about each token's position in the sequence, letting the model distinguish 'dog bites man' from 'man bites dog'.",
      "id": "DL-H-006"
    },
    {
      "difficulty": "problem",
      "q": "Write a minimal PyTorch training loop for a simple feedforward classifier.",
      "a": "Define the model, loss, and optimizer, then loop over epochs and batches computing forward pass, loss, backward pass, and an optimizer step.",
      "code": "import torch, torch.nn as nn\n\nmodel = nn.Sequential(nn.Linear(10, 32), nn.ReLU(), nn.Linear(32, 2))\noptimizer = torch.optim.Adam(model.parameters(), lr=1e-3)\ncriterion = nn.CrossEntropyLoss()\n\nfor epoch in range(10):\n    for X_batch, y_batch in train_loader:\n        optimizer.zero_grad()\n        outputs = model(X_batch)\n        loss = criterion(outputs, y_batch)\n        loss.backward()\n        optimizer.step()",
      "id": "DL-P-001"
    },
    {
      "difficulty": "problem",
      "q": "Your CNN's training loss decreases steadily but validation loss starts increasing after a few epochs. Diagnose and propose fixes.",
      "a": "This is overfitting \u2014 the model is memorizing training data rather than generalizing. Fixes: add dropout or increase its rate, apply data augmentation (flips, crops, color jitter for images), add weight decay (L2 regularization), reduce model capacity, use early stopping based on validation loss, or gather more training data.",
      "id": "DL-P-002"
    },
    {
      "difficulty": "problem",
      "q": "Implement a basic 2D convolution operation manually (without a deep learning framework) to understand what a Conv layer does.",
      "a": "Slide a small kernel over the input matrix, computing an element-wise multiply and sum at each position.",
      "code": "import numpy as np\n\ndef conv2d(image, kernel):\n    kh, kw = kernel.shape\n    ih, iw = image.shape\n    oh, ow = ih - kh + 1, iw - kw + 1\n    output = np.zeros((oh, ow))\n    for i in range(oh):\n        for j in range(ow):\n            region = image[i:i+kh, j:j+kw]\n            output[i, j] = np.sum(region * kernel)\n    return output",
      "id": "DL-P-003"
    },
    {
      "difficulty": "problem",
      "q": "How would you debug a neural network whose loss is stuck at a high, unchanging value (not decreasing at all) from the start of training?",
      "a": "Check the learning rate first (often too high causing divergence, or too low to move meaningfully), verify data is normalized/scaled properly and labels aren't shuffled incorrectly relative to inputs, check for a bug in the loss function or activation of the final layer (e.g. missing softmax or wrong number of output classes), inspect gradients for NaNs or all-zero values (dead ReLUs or vanishing gradients), and confirm the model can overfit a tiny subset of data (a sanity check that the architecture and pipeline are wired correctly).",
      "id": "DL-P-004"
    },
    {
      "difficulty": "problem",
      "q": "Write code to implement early stopping manually in a PyTorch training loop.",
      "a": "Track the best validation loss seen so far; if it hasn't improved for a set number of epochs (patience), stop training.",
      "code": "best_loss = float('inf')\npatience, patience_counter = 5, 0\n\nfor epoch in range(100):\n    train_one_epoch(model, train_loader, optimizer, criterion)\n    val_loss = evaluate(model, val_loader, criterion)\n    if val_loss < best_loss:\n        best_loss = val_loss\n        patience_counter = 0\n        torch.save(model.state_dict(), 'best_model.pt')\n    else:\n        patience_counter += 1\n        if patience_counter >= patience:\n            print(f\"Early stopping at epoch {epoch}\")\n            break",
      "id": "DL-P-005"
    }
  ],
  "stats": [
    {
      "difficulty": "easy",
      "q": "What is the difference between mean, median, and mode?",
      "a": "The mean is the arithmetic average of all values. The median is the middle value when data is sorted (robust to outliers). The mode is the most frequently occurring value. All three are measures of central tendency, but they respond differently to skewed data.",
      "id": "ST-E-001"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between population and sample?",
      "a": "A population is the entire group you want to draw conclusions about. A sample is a subset of that population actually observed/measured, used to estimate population characteristics because measuring the whole population is often impractical.",
      "id": "ST-E-002"
    },
    {
      "difficulty": "easy",
      "q": "What is standard deviation and what does it tell you?",
      "a": "Standard deviation measures the average spread of data points around the mean \u2014 the square root of variance, expressed in the same units as the original data, so it's more directly interpretable than variance.",
      "id": "ST-E-003"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between descriptive and inferential statistics?",
      "a": "Descriptive statistics summarize and describe features of a dataset (mean, median, charts). Inferential statistics use sample data to make generalizations, predictions, or test hypotheses about a larger population.",
      "id": "ST-E-004"
    },
    {
      "difficulty": "easy",
      "q": "What is a p-value?",
      "a": "A p-value is the probability of observing data at least as extreme as what was measured, assuming the null hypothesis is true. A small p-value suggests the observed data would be unlikely under the null hypothesis, providing evidence against it.",
      "id": "ST-E-005"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between correlation and causation?",
      "a": "Correlation means two variables move together statistically. Causation means one variable directly influences the other. Correlation alone never proves causation \u2014 a third confounding variable or reverse causality could explain the relationship instead.",
      "id": "ST-E-006"
    },
    {
      "difficulty": "easy",
      "q": "What is a normal distribution?",
      "a": "The normal (Gaussian) distribution is a symmetric, bell-shaped probability distribution fully defined by its mean and standard deviation, where roughly 68% of data falls within 1 standard deviation of the mean, 95% within 2, and 99.7% within 3 (the empirical rule).",
      "id": "ST-E-007"
    },
    {
      "difficulty": "easy",
      "q": "What is variance?",
      "a": "Variance measures the average squared deviation of each data point from the mean, quantifying spread \u2014 squared units make it less directly interpretable than standard deviation, but it has useful mathematical properties (e.g. additivity for independent variables).",
      "id": "ST-E-008"
    },
    {
      "difficulty": "easy",
      "q": "What is a random variable?",
      "a": "A random variable is a variable whose value is a numerical outcome of a random phenomenon \u2014 discrete (countable outcomes, like a dice roll) or continuous (any value in a range, like height).",
      "id": "ST-E-009"
    },
    {
      "difficulty": "easy",
      "q": "What is the empirical rule (68-95-99.7 rule)?",
      "a": "For approximately normally distributed data, about 68% of values fall within one standard deviation of the mean, 95% within two, and 99.7% within three \u2014 a quick way to sanity-check whether a value is a typical outlier.",
      "id": "ST-E-010"
    },
    {
      "difficulty": "easy",
      "q": "What is skewness?",
      "a": "Skewness measures the asymmetry of a distribution. Positive (right) skew means a longer tail on the right (mean > median); negative (left) skew means a longer tail on the left (mean < median); zero skew indicates symmetry.",
      "id": "ST-E-011"
    },
    {
      "difficulty": "easy",
      "q": "What is the difference between discrete and continuous probability distributions?",
      "a": "A discrete distribution assigns probabilities to a countable set of distinct outcomes (e.g. binomial, Poisson). A continuous distribution describes probabilities over a continuous range via a density function, where the probability of any single exact value is technically zero (e.g. normal distribution).",
      "id": "ST-E-012"
    },
    {
      "difficulty": "medium",
      "q": "Explain Type I and Type II errors.",
      "a": "A Type I error (false positive) is rejecting a true null hypothesis \u2014 concluding there's an effect when there isn't. A Type II error (false negative) is failing to reject a false null hypothesis \u2014 missing a real effect. There's a tradeoff between them controlled by the significance level (alpha) and statistical power.",
      "id": "ST-M-001"
    },
    {
      "difficulty": "medium",
      "q": "What is statistical power, and what factors affect it?",
      "a": "Power is the probability of correctly rejecting a false null hypothesis (1 \u2212 probability of a Type II error). It increases with larger sample size, larger true effect size, higher significance level (alpha), and lower variability in the data.",
      "id": "ST-M-002"
    },
    {
      "difficulty": "medium",
      "q": "Explain the Central Limit Theorem and why it's important.",
      "a": "The CLT states that the sampling distribution of the mean of a sufficiently large number of independent, identically distributed random samples approaches a normal distribution, regardless of the underlying population's distribution shape. It's foundational because it justifies using normal-distribution-based inference (confidence intervals, hypothesis tests) even when the underlying data isn't normally distributed, as long as the sample size is reasonably large.",
      "id": "ST-M-003"
    },
    {
      "difficulty": "medium",
      "q": "What is a confidence interval, and how should it be interpreted?",
      "a": "A confidence interval gives a range of plausible values for a population parameter based on sample data. A 95% confidence interval means that if you repeated the sampling process many times, about 95% of the intervals constructed this way would contain the true population parameter \u2014 it is not the probability that this specific interval contains the true value.",
      "id": "ST-M-004"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between a t-test and a z-test?",
      "a": "Both test for differences in means, but a z-test assumes a known population standard deviation and/or a large sample size (so the sampling distribution is approximately normal), while a t-test is used when the population standard deviation is unknown and estimated from the sample, using the t-distribution which has heavier tails to account for that extra uncertainty, especially important with small samples.",
      "id": "ST-M-005"
    },
    {
      "difficulty": "medium",
      "q": "What is multicollinearity, and why is it a problem in regression?",
      "a": "Multicollinearity occurs when two or more predictor variables in a regression are highly correlated with each other, making it hard to isolate each variable's individual effect \u2014 coefficient estimates become unstable and highly sensitive to small changes in the data, and standard errors inflate, even if the model's overall predictive fit remains fine.",
      "id": "ST-M-006"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between a one-tailed and two-tailed hypothesis test?",
      "a": "A one-tailed test checks for an effect in one specific direction only (e.g. is the mean greater than X), placing the entire rejection region in one tail of the distribution. A two-tailed test checks for an effect in either direction (different from X), splitting the rejection region across both tails \u2014 generally more conservative and the more common default unless there's a strong prior reason to expect only one direction.",
      "id": "ST-M-007"
    },
    {
      "difficulty": "medium",
      "q": "Explain what a chi-square test is used for.",
      "a": "A chi-square test assesses whether observed categorical frequencies differ significantly from expected frequencies \u2014 used for goodness-of-fit (does data match an expected distribution) or tests of independence (are two categorical variables associated), comparing observed vs expected counts using the chi-square statistic.",
      "id": "ST-M-008"
    },
    {
      "difficulty": "medium",
      "q": "What is the difference between correlation coefficient (Pearson) and R-squared in regression?",
      "a": "Pearson's correlation coefficient (r) measures the strength and direction of a linear relationship between two variables, ranging from -1 to 1. R-squared in simple linear regression is literally r\u00b2 \u2014 the proportion of variance in the dependent variable explained by the independent variable(s) \u2014 always between 0 and 1, and in multiple regression it generalizes beyond a single pairwise correlation.",
      "id": "ST-M-009"
    },
    {
      "difficulty": "medium",
      "q": "What is Bayes' Theorem, and why is it useful?",
      "a": "Bayes' Theorem relates conditional probabilities: <code>P(A|B) = P(B|A) * P(A) / P(B)</code>. It lets you update a prior belief P(A) into a posterior belief P(A|B) after observing new evidence B, forming the foundation of Bayesian inference and being widely used in classifiers, medical testing interpretation, and spam filters.",
      "id": "ST-M-010"
    },
    {
      "difficulty": "medium",
      "q": "What is heteroscedasticity, and why does it matter in regression?",
      "a": "Heteroscedasticity is when the variance of a regression model's residuals isn't constant across the range of predicted values (or predictor values), violating a key linear regression assumption. It doesn't bias coefficient estimates but makes standard errors (and thus p-values/confidence intervals) unreliable, potentially leading to incorrect conclusions about statistical significance.",
      "id": "ST-M-011"
    },
    {
      "difficulty": "hard",
      "q": "Explain the difference between frequentist and Bayesian approaches to statistics.",
      "a": "Frequentist statistics treats parameters as fixed but unknown constants and probability as long-run frequency, deriving conclusions (p-values, confidence intervals) purely from the observed data without incorporating prior beliefs. Bayesian statistics treats parameters as random variables with a prior distribution representing existing belief, which gets updated via Bayes' theorem into a posterior distribution after observing data \u2014 allowing direct probability statements about parameters (e.g. '95% probability the true value lies in this range') that frequentist confidence intervals technically don't permit.",
      "id": "ST-H-001"
    },
    {
      "difficulty": "hard",
      "q": "How would you design an A/B test from scratch, including determining sample size?",
      "a": "Define a single primary metric and the minimum detectable effect (MDE) that would be practically meaningful, choose a significance level (commonly 0.05) and desired power (commonly 0.8), then use a power analysis formula (based on the metric's expected variance, MDE, alpha, and power) to compute required sample size per variant. Randomize assignment properly, avoid peeking at results repeatedly without correction (which inflates false-positive rate), run for a full pre-specified duration covering natural cycles (e.g. a full week), and check for sample ratio mismatch before trusting results.",
      "id": "ST-H-002"
    },
    {
      "difficulty": "hard",
      "q": "What is p-hacking, and what practices help prevent it?",
      "a": "P-hacking is exploiting researcher degrees of freedom \u2014 trying many analyses, subgroups, or stopping points until a statistically significant result appears by chance \u2014 which inflates the true false-positive rate far beyond the nominal alpha. Prevention: pre-registering the analysis plan and primary hypothesis before seeing the data, correcting for multiple comparisons (Bonferroni, FDR), using held-out validation data instead of testing repeatedly on the same set, and reporting all tests conducted, not just significant ones.",
      "id": "ST-H-003"
    },
    {
      "difficulty": "hard",
      "q": "Explain Simpson's Paradox with an example of why it matters for data analysis.",
      "a": "Simpson's Paradox occurs when a trend appears in several different groups of data but disappears or reverses when the groups are combined \u2014 often because a confounding variable (like group size or a lurking factor) differs systematically across the groups. For example, a treatment might have a higher success rate than another in every individual hospital, yet a lower overall success rate when hospitals are pooled, if patient severity mix differs across hospitals. It's a caution against blindly aggregating data without checking for confounders.",
      "id": "ST-H-004"
    },
    {
      "difficulty": "hard",
      "q": "What is the difference between L1 (Lasso) and L2 (Ridge) regularization from a Bayesian statistical perspective?",
      "a": "From a Bayesian view, L2 regularization corresponds to placing a Gaussian prior on the coefficients (which smoothly shrinks all coefficients toward zero, since the Gaussian's density is highest near zero and decays smoothly), while L1 corresponds to a Laplace prior (which has a sharp peak at zero, giving it a higher prior probability mass exactly at zero and thus producing sparse solutions where some coefficients are set exactly to zero).",
      "id": "ST-H-005"
    },
    {
      "difficulty": "hard",
      "q": "How would you test whether two regression models are significantly different in predictive performance, not just which has a lower error on one test set?",
      "a": "Use techniques like a paired statistical test (e.g. a paired t-test or Wilcoxon signed-rank test on per-fold or per-sample errors from repeated cross-validation) rather than comparing single point-estimate metrics, since a single test-set difference could be due to sampling noise. For more rigor, bootstrap the test set to build confidence intervals around the performance difference, or use a dedicated test like the Diebold-Mariano test for forecast comparison.",
      "id": "ST-H-006"
    },
    {
      "difficulty": "problem",
      "q": "You run an A/B test and get p=0.04 for variant B. Your manager wants to ship it immediately. What questions would you ask first?",
      "a": "Was the primary metric and sample size determined before the test started, or was this found by checking multiple metrics (multiple comparisons issue)? Was the test run for a full business cycle to avoid novelty effects and day-of-week bias? Is the effect size practically meaningful, not just statistically significant? Were there any sample ratio mismatches or data quality issues? A single borderline p-value close to 0.05 warrants caution, ideally replication, before a high-stakes launch decision.",
      "id": "ST-P-001"
    },
    {
      "difficulty": "problem",
      "q": "Write code to compute a 95% confidence interval for a sample mean.",
      "a": "Use the sample standard error and the appropriate t critical value (since population std is typically unknown) to build the interval around the sample mean.",
      "code": "import numpy as np\nfrom scipy import stats\n\ndef confidence_interval(data, confidence=0.95):\n    n = len(data)\n    mean = np.mean(data)\n    sem = stats.sem(data)\n    margin = sem * stats.t.ppf((1 + confidence) / 2, n - 1)\n    return mean - margin, mean + margin",
      "id": "ST-P-002"
    },
    {
      "difficulty": "problem",
      "q": "Given two samples, write code to run an independent two-sample t-test and interpret the result.",
      "a": "Use scipy's ttest_ind, which returns a t-statistic and p-value; a p-value below your chosen alpha (e.g. 0.05) suggests the group means differ significantly.",
      "code": "from scipy import stats\n\nt_stat, p_value = stats.ttest_ind(group_a, group_b)\nprint(f\"t={t_stat:.3f}, p={p_value:.4f}\")\nif p_value < 0.05:\n    print(\"Statistically significant difference between groups\")",
      "id": "ST-P-003"
    },
    {
      "difficulty": "problem",
      "q": "A dataset has a mean far higher than its median. What does that suggest, and how would you investigate further?",
      "a": "This suggests a right-skewed distribution, likely driven by high-value outliers pulling the mean upward while the median remains representative of typical values. Investigate by plotting a histogram or boxplot, checking the skewness statistic, and identifying whether outliers are data errors or genuine extreme values that need separate handling (e.g. capping, log transformation, or reporting median instead of mean as the summary statistic).",
      "id": "ST-P-004"
    },
    {
      "difficulty": "problem",
      "q": "How would you determine the required sample size for an A/B test to detect a 2% lift in conversion rate?",
      "a": "Use a power analysis formula (or a tool like statsmodels' power module) that takes the baseline conversion rate, the minimum detectable effect (2 percentage points here), desired significance level (commonly 0.05), and desired power (commonly 0.8) to compute the needed sample size per group \u2014 larger baseline variance or smaller effect sizes require larger samples.",
      "code": "from statsmodels.stats.power import NormalIndPower\nfrom statsmodels.stats.proportion import proportion_effectsize\n\neffect_size = proportion_effectsize(0.10, 0.12)  # baseline 10% -> target 12%\nanalysis = NormalIndPower()\nsample_size = analysis.solve_power(effect_size, power=0.8, alpha=0.05)\nprint(sample_size)",
      "id": "ST-P-005"
    }
  ]
};
