export const CsharpLanguageData = {
  learn: {
    chapters: [
      {
        title: 'Chapter 1: C# Fundamentals',
        description: 'Learn C# basics and syntax',
        topics: [
          {
            name: 'What is C#?',
            content: 'C# is modern, object-oriented language developed by Microsoft. Runs on .NET Framework/Core. Similar to Java but with language refinements. Strong type system with type inference. Used for Windows apps, games (Unity), web (ASP.NET). Clean, expressive syntax. Garbage collected.',
          },
          {
            name: 'Variables & Types',
            content: 'int, long, float, double, decimal, bool, char, string. Nullable types: int? = null. Type inference: var x = 5. String interpolation: $"Hello {name}". Constants: const int MAX = 100. Static: static int counter. Enums: enum Color { Red, Green }.',
          },
          {
            name: 'Operators & Expressions',
            content: 'Arithmetic: +, -, *, /, %. Comparison: ==, !=, <, >, <=, >=. Logical: &&, ||, !. Null coalescing: x ?? defaultValue. Null-conditional: obj?.Property. Ternary: condition ? true : false. Range: 5..10.',
          },
          {
            name: 'Collections',
            content: 'Array: int[] arr = new int[5]. List: List<int> list = new(). Dictionary: Dictionary<string, int>. Tuple: (int, string) tuple = (1, "test"). LINQ for querying: list.Where(x => x > 5). Foreach: foreach (var item in collection).',
          },
        ],
      },
      {
        title: 'Chapter 2: Methods & Control Flow',
        description: 'Master methods and conditionals',
        topics: [
          {
            name: 'Methods',
            content: 'public int Add(int a, int b) { return a + b; }. Return types required. Out parameters: void GetDetails(out string name). Ref parameters modify: void Swap(ref int a, ref int b). Named parameters: Print(message: "Hi", times: 3). Optional parameters: void Print(string msg = "default").',
          },
          {
            name: 'Control Structures',
            content: 'If/else if/else: if (x > 0) { }. Switch with patterns: switch (x) { case >= 5: }. For: for (int i = 0; i < 10). Foreach: foreach (var item in arr). While/Do-while. Break, continue, return.',
          },
          {
            name: 'Properties & Fields',
            content: 'Auto-properties: public string Name { get; set; }. Full properties: private int _age; public int Age { get { return _age; } set { _age = value; } }. Init-only: public int Id { get; init; }. Fields: private string _name. Expression-bodied: public bool IsAdult => Age >= 18.',
          },
          {
            name: 'Exception Handling',
            content: 'try-catch-finally blocks. Multiple catch: catch (FormatException) { }. Custom exceptions: throw new InvalidOperationException(). Finally always runs. Using statements: using (SqlConnection conn = new()) { }. Null-conditional prevents errors.',
          },
        ],
      },
      {
        title: 'Chapter 3: OOP & Advanced',
        description: 'Learn OOP and advanced C# features',
        topics: [
          {
            name: 'Classes & Inheritance',
            content: 'class User { public string Name { get; set; } }. Constructors: public User(string name) { }. Inheritance: class Admin : User { }. Virtual methods: public virtual void Login(). Override: public override void Login(). Abstract: abstract class Animal. Sealed prevents override.',
          },
          {
            name: 'Interfaces & Generics',
            content: 'interface ILogger { void Log(string msg); }. Implement: class ConsoleLogger : ILogger. Generic classes: class Repository<T>. Generic methods: public T GetById<T>(int id). Constraints: where T : class. Covariance/contravariance with out/in.',
          },
          {
            name: 'LINQ & Delegates',
            content: 'LINQ queries: list.Where(x => x > 5).OrderBy(x => x.Name). Delegates: delegate void MyDelegate(int x). Lambda expressions: x => x * 2. Events: public event EventHandler OnUpdate. Action/Func: Action<string> print. Async/await for concurrency.',
          },
        ],
      },
    ],
  },
  practice: {
    chapters: [
      {
        title: 'Types & Variables',
        description: 'Test C# fundamentals',
        questions: [
          {
            question: 'What is the difference between var and explicit types?',
            answer: 'var uses type inference. Explicit: int x = 5. var x = 5 infers int type.',
            explanation: 'var reduces boilerplate but needs obvious type. Explicit better for clarity. var preferred in modern C#.',
          },
          {
            question: 'What are nullable types?',
            answer: 'int? x = null; allows null values. Use .HasValue and .Value to check/access.',
            explanation: 'Regular int cannot be null. Nullable types enable null-safety. Useful for optional values.',
          },
          {
            question: 'What is string interpolation?',
            answer: '$"Hello {name}, you are {age} years old"',
            explanation: 'More readable than concatenation. Expressions allowed inside braces. Cleaner than string.Format().',
          },
        ],
      },
      {
        title: 'Methods & Properties',
        description: 'Practice methods and class design',
        questions: [
          {
            question: 'Write a property with automatic getter/setter.',
            answer: 'public string Name { get; set; } or public int Id { get; private set; }',
            explanation: 'Auto-properties concise. Get;set both public, can be private. Init-only: { get; init; }.',
          },
          {
            question: 'What is the difference between ref and out?',
            answer: 'ref: parameter must be initialized before method. out: parameter must be assigned in method.',
            explanation: 'ref passes existing value. out for returning multiple values. Both pass by reference.',
          },
          {
            question: 'How do you override a method?',
            answer: 'Virtual in base: public virtual void Method(). Override in derived: public override void Method().',
            explanation: 'Base declares virtual. Derived overrides. Enables polymorphism. Abstract forces override.',
          },
        ],
      },
      {
        title: 'OOP & LINQ',
        description: 'Master classes and queries',
        questions: [
          {
            question: 'Write a simple LINQ query to filter a list.',
            answer: 'var adults = people.Where(p => p.Age >= 18).OrderBy(p => p.Name).ToList();',
            explanation: 'LINQ enables SQL-like queries on collections. Where filters, OrderBy sorts. ToList() evaluates.',
          },
          {
            question: 'What is an interface and when to use it?',
            answer: 'interface IRepository { T GetById(int id); }. Contract for classes implementing it.',
            explanation: 'Interfaces define contracts without implementation. Multiple inheritance. Loose coupling.',
          },
          {
            question: 'What are delegates and events?',
            answer: 'Delegate: public delegate void NotifyDelegate(string msg);. Event: public event NotifyDelegate OnNotify;',
            explanation: 'Delegate is type-safe function pointer. Events for pub-sub pattern. Enable decoupling.',
          },
        ],
      },
    ],
  },
};
