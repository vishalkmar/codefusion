export const TypeScriptLanguageData = {
  learn: {
    chapters: [
      {
        title: 'Chapter 1: TypeScript Basics',
        description: 'Learn TypeScript fundamentals',
        topics: [
          {
            name: 'What is TypeScript?',
            content: 'TypeScript adds static typing to JavaScript. Compiles to JavaScript. Catches errors at compile time before deployment. Supports ES6+ features and advanced type system. Used in production by major companies. Optional - can gradually adopt. Better IDE support and code documentation.',
          },
          {
            name: 'Types & Variables',
            content: 'Basic types: string, number, boolean, any, unknown, never. let name: string = "John". Type inference: let x = 5 infers number. Union types: string | number. Type aliases: type ID = string | number. Const assertions: const x = 5 as const. null and undefined are types.',
          },
          {
            name: 'Functions',
            content: 'Type parameters and return: function add(a: number, b: number): number { return a + b }. Optional params: (x?: number). Default params: (x: number = 5). Rest params: (...args: number[]). Overloading allows multiple signatures.',
          },
          {
            name: 'Interfaces',
            content: 'interface User { name: string; age: number; email?: string }. Optional properties with ?. Readonly: readonly id: number. Function types: interface Add { (a: number, b: number): number }. Implements keyword: class User implements UserInterface.',
          },
        ],
      },
      {
        title: 'Chapter 2: Advanced Types',
        description: 'Master advanced TypeScript features',
        topics: [
          {
            name: 'Generics',
            content: 'function identity<T>(arg: T): T { return arg }. Generic classes: class Box<T> { value: T }. Constraints: <T extends { length: number }>. Generic interfaces: interface Container<T>. Keyof and type lookups. Index signatures for dynamic keys.',
          },
          {
            name: 'Union & Intersection Types',
            content: 'Union: type Result = Success | Error. Intersection: type Combined = A & B. Discriminated unions: type Shape = Circle | Square with kind property. Type narrowing with if/switch. Type guards: isinstance or custom predicates.',
          },
          {
            name: 'Utility Types',
            content: 'Partial<T> - all optional. Required<T> - all required. Readonly<T> - immutable. Record<K, T> - object with specific keys. Pick<T, K> - subset of properties. Omit<T, K> - exclude properties. Readonly, Partial, Required, Pick, Omit built-in.',
          },
          {
            name: 'Enums & Constants',
            content: 'enum Color { Red, Green, Blue }. String enums: enum Direction { Up = "UP" }. Const assertions: as const for literal types. Literal types: type Status = "active" | "inactive". Const enum optimized at compile time.',
          },
        ],
      },
      {
        title: 'Chapter 3: OOP & Modules',
        description: 'Learn classes, decorators, and modules',
        topics: [
          {
            name: 'Classes',
            content: 'class User { private id: number; protected name: string; public age: number; }. Constructors: constructor(id: number) { }. Methods with access modifiers. Getters/setters: get fullName(): string {}. Static methods and properties.',
          },
          {
            name: 'Inheritance & Polymorphism',
            content: 'extends keyword: class Admin extends User { }. Method overriding. super keyword to call parent. Abstract classes: abstract class Animal {}. Abstract methods implementation required. Interfaces for contracts.',
          },
          {
            name: 'Modules & Namespaces',
            content: 'export keyword for sharing. import { name } from "./file". Default exports: export default Something. Namespace for grouping: namespace Utils {}. Module augmentation extends existing types.',
          },
        ],
      },
    ],
  },
  practice: {
    chapters: [
      {
        title: 'Basic Types',
        description: 'Test TypeScript type fundamentals',
        questions: [
          {
            question: 'What is the difference between any and unknown?',
            answer: 'any disables type checking. unknown requires type check before use.',
            explanation: 'any is unsafe - allows anything. unknown forces type guard. Prefer unknown for safety.',
          },
          {
            question: 'How do you make an object property optional?',
            answer: 'interface User { name: string; email?: string }. The ? marks optional.',
            explanation: 'Optional properties can be undefined. Required in constructor if not given default.',
          },
          {
            question: 'What is type inference?',
            answer: 'TypeScript automatically determines type. let x = 5 infers x is number type.',
            explanation: 'Reduces boilerplate annotations. Sometimes explicit types needed for clarity.',
          },
        ],
      },
      {
        title: 'Generics & Advanced Types',
        description: 'Practice advanced type features',
        questions: [
          {
            question: 'Write a generic function that works with any type.',
            answer: 'function getLength<T extends { length: number }>(item: T): number { return item.length; }',
            explanation: 'Generic T allows any type. Constraint ensures property exists. Works with strings, arrays, etc.',
          },
          {
            question: 'What is a discriminated union?',
            answer: 'type Shape = { kind: "circle"; radius: number } | { kind: "square"; side: number }',
            explanation: 'kind property distinguishes types. Type narrowing: if (shape.kind === "circle").',
          },
          {
            question: 'When would you use Partial<T>?',
            answer: 'When all properties should be optional. function updateUser(user: Partial<User>) { }',
            explanation: 'Useful for update functions where not all fields required. Partial<User> makes all optional.',
          },
        ],
      },
      {
        title: 'Classes & Modules',
        description: 'Master OOP and code organization',
        questions: [
          {
            question: 'What are access modifiers and why are they important?',
            answer: 'public (default), private, protected. Control visibility and encapsulation.',
            explanation: 'public accessible everywhere. private only in class. protected in class and subclasses. Enforces contracts.',
          },
          {
            question: 'How do you extend a class in TypeScript?',
            answer: 'class Admin extends User { ... }. Call parent with super() in constructor.',
            explanation: 'Inherit methods and properties. Override methods. Access parent with super keyword.',
          },
          {
            question: 'What is the purpose of export and import?',
            answer: 'export makes available: export class User {}. import brings in: import { User } from "./file".',
            explanation: 'Organize code across files. Default export: export default User. Named exports selective.',
          },
        ],
      },
    ],
  },
};
