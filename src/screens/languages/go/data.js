export const GoLanguageData = {
  learn: {
    chapters: [
      {
        title: 'Chapter 1: Go Fundamentals',
        description: 'Learn basics of Go programming',
        topics: [
          {
            name: 'What is Go?',
            content: 'Go (Golang) is a modern language by Google emphasizing simplicity, concurrency, and speed. Compiled to binary. Combines procedural, functional, and OOP. Built-in concurrency with goroutines. Simple syntax without excessive features. Great for cloud/serverless, microservices, and systems programming.',
          },
          {
            name: 'Variables & Types',
            content: 'Declare with var/const: var x int = 5. Type inference: x := 5. Basic types: int, int64, float32, float64, bool, string, byte, rune. Named types possible: type Status int. Blank identifier _: ignore values. Upper case = exported, lower case = private. All variables initialized to zero value.',
          },
          {
            name: 'Functions',
            content: 'func name(param type) type { return value }. Multiple returns: func swap(a, b int) (int, int). Return values named: func divide(a, b int) (result int, err error). Variadic: func sum(nums ...int). Methods on types: func (r Rectangle) Area() int. Functions first-class citizens.',
          },
          {
            name: 'Control Flow',
            content: 'If/else without parentheses: if x > 5 { }. For is only loop: for i := 0; i < 10; i++. Range: for i, v := range arr. While-like: for x > 0. Switch: switch x { case 1: }. Defer runs at function exit. Panic/recover for exceptions.',
          },
        ],
      },
      {
        title: 'Chapter 2: Structs & Interfaces',
        description: 'Master Go\'s type system',
        topics: [
          {
            name: 'Structs',
            content: 'type Person struct { Name string; Age int }. Create: p := Person{"John", 30}. Fields accessed: p.Name. Embedded structs: type Employee struct { Person; Title string }. Anonymous fields inherit methods. Struct tags for JSON: `json:"name"`.',
          },
          {
            name: 'Interfaces',
            content: 'type Reader interface { Read(p []byte) (n int, err error) }. Implement implicitly - no "implements" keyword. Any type with matching methods satisfies interface. Empty interface{} matches anything. Type assertions: value.(type). Powerful for polymorphism.',
          },
          {
            name: 'Methods & Receivers',
            content: 'Methods bind to types: func (p Person) IsAdult() bool { return p.Age >= 18 }. Value receiver copies, pointer receiver can modify: func (p *Person) SetAge(age int). Receiver on any type except pointers. Methods called with dot notation.',
          },
          {
            name: 'Error Handling',
            content: 'Return error as last value: func parse(s string) (int, error). Check: if err != nil { return err }. Create: errors.New("message"). Wrap errors: fmt.Errorf("failed: %w", err). Panic for unrecoverable. Recover in defer.',
          },
        ],
      },
      {
        title: 'Chapter 3: Concurrency',
        description: 'Learn goroutines and channels',
        topics: [
          {
            name: 'Goroutines',
            content: 'go func() { } spawns lightweight thread. go functionCall(). Thousands can run simultaneously. Scheduled by Go runtime. Wait with sync.WaitGroup or channels. Shared memory requires synchronization. Safe concurrency is primary benefit.',
          },
          {
            name: 'Channels',
            content: 'ch := make(chan int). Send: ch <- value. Receive: value := <-ch. Buffered: make(chan int, 10). Close: close(ch). Range over channel. Select for multiple channels: select { case x := <-ch1: case y := <-ch2: }.',
          },
          {
            name: 'Sync Package',
            content: 'Mutex for critical sections: var mu sync.Mutex; mu.Lock(); mu.Unlock(). RWMutex for read/write locks. WaitGroup waits for goroutines. sync.Once runs one-time initialization. Atomic operations for simple counters.',
          },
        ],
      },
    ],
  },
  practice: {
    chapters: [
      {
        title: 'Variables & Functions',
        description: 'Test basic Go concepts',
        questions: [
          {
            question: 'What is the difference between var, const, and :=?',
            answer: 'var declares variable (can reassign), const declares constant. := declares with type inference inside function.',
            explanation: 'var x int = 5. const PI = 3.14. y := 10. The := shorthand only works in functions.',
          },
          {
            question: 'How do you return multiple values from a function?',
            answer: 'func divide(a, b int) (int, error) { return a/b, nil }',
            explanation: 'List types in parentheses after function. Caller receives both. Very useful for returning values + errors.',
          },
          {
            question: 'What is error in Go?',
            answer: 'error is an interface: type error interface { Error() string }. Any type with Error() method satisfies it.',
            explanation: 'Go idiomatic: return value, error. Check: if err != nil. Every error might occur, handle explicitly.',
          },
        ],
      },
      {
        title: 'Structs & Interfaces',
        description: 'Practice types and polymorphism',
        questions: [
          {
            question: 'Write a struct and a method on it.',
            answer: 'type Circle struct { Radius float64 }\\nfunc (c Circle) Area() float64 { return 3.14 * c.Radius * c.Radius }',
            explanation: 'Receiver (c Circle) binds method to type. Can have multiple methods per type. Methods enable object-like behavior.',
          },
          {
            question: 'When would you use a pointer receiver?',
            answer: 'When method needs to modify the receiver, use pointer: func (p *Person) SetAge(age int) { p.Age = age }',
            explanation: 'Value receiver gets copy - changes don\'t affect original. Pointer receiver modifies original. Use pointer for mutations.',
          },
          {
            question: 'What is an interface{} and why is it useful?',
            answer: 'Empty interface matches any type. Used for generic functions: func Print(v interface{}) { fmt.Println(v) }',
            explanation: 'Allows any type to pass. Type assertions check actual type: value.(int). Useful for flexible APIs.',
          },
        ],
      },
      {
        title: 'Concurrency',
        description: 'Master goroutines and channels',
        questions: [
          {
            question: 'Write simple goroutine code.',
            answer: 'go func() { fmt.Println("Hello") }(). Or: go someFunction() to run concurrently.',
            explanation: 'go keyword spawns goroutine. Function runs concurrently with main. Program exits when main exits.',
          },
          {
            question: 'How do you wait for goroutines to finish?',
            answer: 'Use sync.WaitGroup: wg.Add(1); go func() { defer wg.Done() }(); wg.Wait();',
            explanation: 'WaitGroup counts goroutines. Add before spawning, Done() when done. Wait() blocks until all done.',
          },
          {
            question: 'What is the purpose of channels?',
            answer: 'Channels safely pass data between goroutines. Synchronize execution without explicit locks.',
            explanation: 'Send ch <- value, Receive <-ch. Blocks until other side ready. Prevents race conditions. Great for coordination.',
          },
        ],
      },
    ],
  },
};
