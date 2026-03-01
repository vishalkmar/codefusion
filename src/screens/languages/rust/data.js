export const RustLanguageData = {
  learn: {
    chapters: [
      {
        title: 'Chapter 1: Rust Fundamentals',
        description: 'Learn the basics of Rust programming',
        topics: [
          {
            name: 'What is Rust?',
            content: 'Rust is a systems programming language focusing on safety, speed, and concurrency. It prevents null pointer errors and data races at compile time. Memory management happens through ownership rules without garbage collection. Rust combines performance of C/C++ with safety guarantees. Ideal for systems programming, web servers, and embedded systems.',
          },
          {
            name: 'Variables & Mutability',
            content: 'Variables are immutable by default: let x = 5;. Make mutable with: let mut x = 5;. Type inference works when obvious. Annotate types: let x: i32 = 5;. Shadowing allows rebinding: let x = x + 1;. Constants must have type: const MAX: i32 = 100;. Rust prefers immutability for safety.',
          },
          {
            name: 'Data Types',
            content: 'Integer types: i8, i16, i32, i64, u8, u16, u32, u64. Default is i32. Floats: f32, f64. Boolean: bool. Char: single Unicode character. Tuples: (i32, f64, bool). Arrays: [1, 2, 3] or [1; 3]. Rust is statically typed - must know type at compile time.',
          },
          {
            name: 'Functions',
            content: 'Define with fn keyword: fn add(a: i32, b: i32) -> i32 { a + b }. Return type required. Last expression returns (no semicolon). Early return: return value;. Parameters must have type annotations. Functions are first-class - can be assigned to variables.',
          },
        ],
      },
      {
        title: 'Chapter 2: Ownership & Borrowing',
        description: 'Master Rust\'s unique memory management system',
        topics: [
          {
            name: 'Ownership Rules',
            content: 'Each value has one owner. When owner dropped, value deallocated. Move transfers ownership: let s2 = s1;. s1 no longer valid after move. Copy types (numbers, bools) don\'t move. Prevents double-free and use-after-free errors automatically.',
          },
          {
            name: 'Borrowing & References',
            content: 'Borrow with &: let s2 = &s1; (s1 still owns). Immutable borrow: multiple allowed. Mutable borrow: let s2 = &mut s1;. Only one mutable borrow at time. Immutable and mutable can\'t coexist. Compiler ensures safety - prevents data races.',
          },
          {
            name: 'Lifetimes',
            content: 'Lifetime ensures references valid. Annotated: fn func<\'a>(x: &\'a str) -> &\'a str. Compiler infers in most cases. Prevents dangling references. Function must return reference to input param with same lifetime.',
          },
          {
            name: 'String Types',
            content: 'String is growable, heap-allocated. &str is borrowed slice (immutable). String literals are &str. String methods: push_str, pop, etc. &str used for function parameters usually. String for owned data.',
          },
        ],
      },
      {
        title: 'Chapter 3: Control Flow & Collections',
        description: 'Learn conditionals, loops, and data structures',
        topics: [
          {
            name: 'Conditionals & Loops',
            content: 'If/else if/else evaluate conditions. Expressions: let x = if condition { 5 } else { 6 };. Loop: infinite loop { } with break. While: while condition {}. For: for item in collection {}. Rust loops powerful with iterators.',
          },
          {
            name: 'Vectors & Collections',
            content: 'Vector: let mut v = vec![1, 2, 3];. Create empty: Vec::new(). Push: v.push(4). Remove: v.pop(). Index: v[0]. Iterate: for x in &v. HashMap: use std::collections::HashMap. Store key-value: map.insert(key, value).',
          },
          {
            name: 'Pattern Matching',
            content: 'Match expression: match value { pattern => code, _ => default }. Destructure tuples: match (x, y). Option<T>: Some(value) or None. Result<T, E>: Ok(value) or Err(error). Powerful for handling different cases safely.',
          },
        ],
      },
    ],
  },
  practice: {
    chapters: [
      {
        title: 'Ownership & Variables',
        description: 'Test understanding of Rust\'s ownership system',
        questions: [
          {
            question: 'What happens when you assign a String to another variable?',
            answer: 'Ownership transfers (moves). Original variable becomes invalid.',
            explanation: 'let s1 = String::from("hello"); let s2 = s1; makes s1 invalid. Use references (&s1) if need both. Only String/Vec/etc move; i32/bool copy instead.',
          },
          {
            question: 'What is the difference between & and &mut?',
            answer: '& creates immutable borrow - read-only. &mut creates mutable borrow - can modify original.',
            explanation: 'Multiple immutable borrows allowed. Only one mutable borrow at time. Prevents data races at compile time.',
          },
          {
            question: 'Why does Rust require lifetime annotations sometimes?',
            answer: 'Compiler needs to ensure borrowed references valid for entire scope, preventing dangling references.',
            explanation: 'fn func<\'a>(x: &\'a str) tells compiler returned reference lives as long as input. Safety guarantee.',
          },
        ],
      },
      {
        title: 'Functions & Control Flow',
        description: 'Practice writing functions and conditionals',
        questions: [
          {
            question: 'Write a function that takes ownership of a String.',
            answer: 'fn take_ownership(s: String) { } - function takes ownership, deallocates when exits.',
            explanation: 'Parameter without & means ownership transfer. Original binding invalid after function call. Use & if need original.',
          },
          {
            question: 'What is a closure in Rust?',
            answer: 'Anonymous function that captures variables: let add = |x, y| x + y; add(2, 3);',
            explanation: 'Closures infer parameter types. Can capture by reference, mutable reference, or ownership. Used with iterators and callbacks.',
          },
          {
            question: 'How do you handle None in an Option<T>?',
            answer: 'Match: match opt { Some(x) => x, None => default } or unwrap(): opt.unwrap(); or unwrap_or(default)',
            explanation: 'Option safer than null. Match most idiomatic. unwrap() panics if None - use in tests. unwrap_or() provides default.',
          },
        ],
      },
      {
        title: 'Collections & Pattern Matching',
        description: 'Master vectors, hashmaps, and matching',
        questions: [
          {
            question: 'How do you create and populate a vector?',
            answer: 'let mut v = vec![]; v.push(1); or let v = vec![1, 2, 3];',
            explanation: 'vec! macro convenient. Need mut for push. Vec::new() for empty. Can specify capacity: Vec::with_capacity(10).',
          },
          {
            question: 'What is the difference between Vec and array?',
            answer: 'Vec is dynamic (growable), array [T; N] is fixed-size and stack-allocated.',
            explanation: 'Vec on heap, can resize. Arrays on stack, fixed. Vec more flexible, arrays faster for known size.',
          },
          {
            question: 'How do you use HashMap?',
            answer: 'let mut map = HashMap::new(); map.insert(key, value); let val = map.get(&key);',
            explanation: 'HashMap stores key-value pairs. get() returns Option<V>. insert overwrites if exists. Remove with remove().',
          },
        ],
      },
    ],
  },
};
