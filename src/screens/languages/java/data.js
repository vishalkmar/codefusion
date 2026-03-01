export const JavaLanguageData = {
  learn: {
    chapters: [
      {
        title: 'Chapter 1: Java Fundamentals',
        description: 'Learn Java basics and syntax',
        topics: [
          {
            name: 'What is Java?',
            content: 'Java is object-oriented, compiled language with "write once, run anywhere" philosophy. Compiled to bytecode, runs on JVM. Strong type system enforces contracts. Large ecosystem and libraries. Used in enterprise, Android, servers. Known for stability and scalability.',
          },
          {
            name: 'Variables & Data Types',
            content: 'Primitive types: int, long, float, double, boolean, char, byte, short. Objects: String, ArrayList, etc. Declaration: int age = 30; String name = "John";. Constants: final int MAX = 100. Static: static int count. Null represents no object. Strict type checking.',
          },
          {
            name: 'Operators & Expressions',
            content: 'Arithmetic: +, -, *, /, %, ++, --. Comparison: ==, !=, <, >, <=, >=. Logical: &&, ||, !. Bitwise: &, |, ^, ~, <<, >>. Assignment: =, +=, -=. Ternary: condition ? true : false. String concatenation with +.',
          },
          {
            name: 'Input & Output',
            content: 'System.out.println("text") output. System.out.print() no newline. String formatting: String.format("%d", 10). System.in for input wrapped with Scanner: Scanner sc = new Scanner(System.in); int x = sc.nextInt();. File I/O with Files, FileWriter.',
          },
        ],
      },
      {
        title: 'Chapter 2: Methods & Control Flow',
        description: 'Master methods and conditionals',
        topics: [
          {
            name: 'Methods',
            content: 'Syntax: public static int add(int a, int b) { return a + b; }. Return types required. Access modifiers: public, private, protected, package. static for class methods. Parameters passed by value (primitives) or reference (objects). Method overloading: same name, different params.',
          },
          {
            name: 'Control Structures',
            content: 'If/else if/else: if (x > 5) { }. Switch: switch (x) { case 1: break; default: }. For loop: for (int i = 0; i < 10; i++). Enhanced for: for (int x : array). While/Do-while loops. Break, continue, return control flow.',
          },
          {
            name: 'Arrays & Collections',
            content: 'Array: int[] arr = new int[5]; int[] nums = {1,2,3}. Access: arr[0]. ArrayList: ArrayList<Integer> list = new ArrayList<>();. list.add(), list.remove(), list.size(). Collections.sort(), Collections.reverse(). Generics ensure type safety.',
          },
          {
            name: 'Exception Handling',
            content: 'try-catch-finally blocks. Different catch types: catch (IOException e). Throw exceptions: throw new Exception("msg"). Custom exceptions extend Exception. Throws keyword in method signature. Finally always executes for cleanup.',
          },
        ],
      },
      {
        title: 'Chapter 3: OOP & Interfaces',
        description: 'Learn object-oriented programming',
        topics: [
          {
            name: 'Classes & Objects',
            content: 'class User { private String name; private int age; public User(String name, int age) { } public String getName() { return name; } }. Constructor initializes objects. Getters/setters access private fields. This keyword references current object. new keyword instantiates.',
          },
          {
            name: 'Inheritance & Polymorphism',
            content: 'extends keyword: class Admin extends User { }. override keyword in subclass. super accesses parent: super.method(). Virtual methods enable polymorphism. Abstract class: abstract class Animal { abstract void sound(); }. Cannot instantiate abstract classes.',
          },
          {
            name: 'Interfaces & Abstract',
            content: 'interface Drawable { void draw(); }. implements keyword for classes: class Circle implements Drawable. Interfaces define contracts. static and default methods in interfaces (Java 8+). Functional interfaces with @FunctionalInterface. Multiple inheritance via interfaces.',
          },
        ],
      },
    ],
  },
  practice: {
    chapters: [
      {
        title: 'Variables & Types',
        description: 'Test Java fundamentals',
        questions: [
          {
            question: 'What is the difference between int and Integer?',
            answer: 'int is primitive type (fixed size). Integer is wrapper class (object).',
            explanation: 'Primitives faster, objects flexible. autoboxing/unboxing converts between them. Use Integer for collections.',
          },
          {
            question: 'How do you create a constant in Java?',
            answer: 'final int MAX = 100; or static final int MAX = 100;',
            explanation: 'final prevents reassignment. static makes it class-level. Naming convention: UPPER_CASE.',
          },
          {
            question: 'What is null and what does it represent?',
            answer: 'null is special value indicating no object. Reference types can be null, primitives cannot.',
            explanation: 'null dereference causes NullPointerException. Check: if (obj != null). Modern Java: Optional<T> for safety.',
          },
        ],
      },
      {
        title: 'Methods & Control Flow',
        description: 'Practice methods and conditionals',
        questions: [
          {
            question: 'Write a method with overloading.',
            answer: 'public static int add(int a, int b) { return a + b; }\npublic static double add(double a, double b) { return a + b; }',
            explanation: 'Same name, different parameters. Java determines which based on arguments. Improves readability.',
          },
          {
            question: 'What is the enhanced for loop?',
            answer: 'for (int x : array) { System.out.println(x); }',
            explanation: 'Cleaner syntax than traditional for loop. Used for arrays and collections. Read-only iteration.',
          },
          {
            question: 'How do you use ArrayList?',
            answer: 'ArrayList<String> list = new ArrayList<>();\\nlist.add("text");\\nString item = list.get(0);\\nlist.remove(0);',
            explanation: 'Generic ArrayList safe for specific type. Dynamic size (unlike array). Methods: add, remove, get, size.',
          },
        ],
      },
      {
        title: 'OOP & Interfaces',
        description: 'Master classes and object-oriented design',
        questions: [
          {
            question: 'Write a Java class with constructor and methods.',
            answer: 'class Person {\\n  private String name;\\n  public Person(String name) { this.name = name; }\\n  public String getName() { return name; }\\n}',
            explanation: 'Constructor initializes fields. this refers to current object. Getters provide access to private fields.',
          },
          {
            question: 'What is the difference between abstract class and interface?',
            answer: 'Abstract class has state/implementation. Interface is contract only (Java 8+ has default methods).',
            explanation: 'Extend one class, implement multiple interfaces. Abstract for is-a relationships. Interface for can-do.',
          },
          {
            question: 'What is polymorphism?',
            answer: 'Ability to use object as multiple types: Animal animal = new Dog();. Method call based on actual type.',
            explanation: 'Override methods in subclasses. Enables flexible, extensible code. Based on inheritance/interfaces.',
          },
        ],
      },
    ],
  },
};
