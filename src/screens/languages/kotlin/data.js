export const KotlinLanguageData = {
  learn: {
    chapters: [
      {
        title: 'Chapter 1: Kotlin Fundamentals',
        description: 'Learn Kotlin basics',
        topics: [
          {
            name: 'What is Kotlin?',
            content: 'Kotlin is concise, safe language developed by JetBrains. Runs on JVM while providing better syntax than Java. Officially supported for Android. Interoperable with Java code. Null safety prevents NullPointerException. Type inference reduces boilerplate. Modern language features.',
          },
          {
            name: 'Variables & Types',
            content: 'val is immutable (prefer), var is mutable: val name = "John". Type inference. Explicit types: val age: Int = 30. Nullable types: val nullable: String? = null. String templates: val greeting = "Hello $name". All types are objects (no primitives).',
          },
          {
            name: 'Functions',
            content: 'fun add(a: Int, b: Int): Int = a + b. Single expression functions can omit braces. Default parameters: fun greet(name: String = "Guest"). Named arguments: greet(name = "Jane"). Lambda functions: val add = { a: Int, b: Int -> a + b }.',
          },
          {
            name: 'Collections',
            content: 'List: listOf(1, 2, 3) immutable. MutableList: mutableListOf(). Set, Map same pattern. Access: list[0]. Iteration: list.forEach { x -> println(x) }. Map: list.map { it * 2 }. Filter: list.filter { it > 5 }. Kotlin collections functional.',
          },
        ],
      },
      {
        title: 'Chapter 2: Null Safety & Scope Functions',
        description: 'Master Kotlin\'s safety features',
        topics: [
          {
            name: 'Null Safety',
            content: 'Non-null by default: val name: String = "John". Nullable with ?: val nullable: String? = null. Safe call: obj?.method(). Elvis: val x = nullable ?: "default". Not-null assertion: value!!. Avoid !! - use ?: instead. Compile-time null safety.',
          },
          {
            name: 'Scope Functions',
            content: 'let operates on object: obj?.let { it.method() }. run executes block: run { val x = 5; x * 2 }. apply: obj.apply { property = value }. also: chain operations: result.also { println(it) }. with: with(obj) { property = value }.',
          },
          {
            name: 'Extension Functions',
            content: 'Add methods to existing classes: fun String.lastChar() = this[length - 1]. Access receiver: this. No inheritance needed. Generic: fun <T> List<T>.lastOrNull(): T?. Powerful for DSL and API design.',
          },
          {
            name: 'Data Classes & Destructuring',
            content: 'data class User(val name: String, val age: Int). Auto-generates equals(), hashCode(), toString(), copy(). Destructure: val (name, age) = user. In loops: for ((key, value) in map). Destructuring in function params.',
          },
        ],
      },
      {
        title: 'Chapter 3: OOP & Advanced',
        description: 'Learn classes and advanced features',
        topics: [
          {
            name: 'Classes & Inheritance',
            content: 'class User(val name: String, val age: Int). Primary constructor in class declaration. Inheritance: class Admin(name: String) : User(name, 30). Abstract: abstract class Animal. Interface: interface Drawable. Open keyword for overriding.',
          },
          {
            name: 'Sealed Classes & When',
            content: 'sealed class Result restricts subclasses. when expression returns value: when (result) { is Success -> is Error -> }. Exhaustive when compiler enforces all cases. Switch case like but safer. Pattern matching with is operator.',
          },
          {
            name: 'Type Aliases & Generics',
            content: 'typealias OnComplete = (List<String>) -> Unit. Generics: class Box<T>(val item: T). Reified: inline fun <reified T> convert(json: String). In/out variance: Producer<out T>, Consumer<in T>.',
          },
        ],
      },
    ],
  },
  practice: {
    chapters: [
      {
        title: 'Basics & Null Safety',
        description: 'Test Kotlin fundamentals',
        questions: [
          {
            question: 'What is the difference between val and var?',
            answer: 'val is immutable (cannot reassign), var is mutable.',
            explanation: 'Use val by default - safer and encourages functional style. var only when reassignment needed.',
          },
          {
            question: 'How do you handle null in Kotlin?',
            answer: 'val nullable: String? = null. Safe call: nullable?.length. Elvis: nullable?.length ?: 0',
            explanation: 'Null safety built-in. Safe call returns null if receiver null. Elvis provides default. !! asserts non-null.',
          },
          {
            question: 'What is string interpolation in Kotlin?',
            answer: 'val greeting = "Hello $name or ${person.name}"',
            explanation: 'Similar to JavaScript template literals. $ for variables, ${} for expressions. Simple and powerful.',
          },
        ],
      },
      {
        title: 'Functions & Collections',
        description: 'Practice functions and data structures',
        questions: [
          {
            question: 'Write a Kotlin function with default parameters.',
            answer: 'fun createUser(name: String, age: Int = 18) = User(name, age)',
            explanation: 'Default parameters make arguments optional. Single-expression syntax concise.',
          },
          {
            question: 'How do you filter and map a list in Kotlin?',
            answer: 'val adults = users.filter { it.age >= 18 }.map { it.name }',
            explanation: 'Functional operations on collections. filter returns matching items. map transforms each element.',
          },
          {
            question: 'What is a data class and why use it?',
            answer: 'data class User(val name: String, val age: Int). Auto-generates equals, hashCode, toString, copy.',
            explanation: 'Perfect for domain objects. Reduces boilerplate. Automatically implements standard methods.',
          },
        ],
      },
      {
        title: 'OOP & Scope Functions',
        description: 'Master classes and utility functions',
        questions: [
          {
            question: 'Write a Kotlin class with inheritance.',
            answer: 'open class User(val name: String) { }\nclass Admin(name: String) : User(name) { }',
            explanation: 'new keyword not needed. Primary constructor in declaration. Override is explicit. open required for overriding.',
          },
          {
            question: 'What are scope functions and when to use them?',
            answer: 'let: obj?.let { it.method() }. apply: obj.apply { property = value }. Use for null checks and initialization.',
            explanation: 'Scope functions reduce boilerplate. let for null-safety. apply for object setup. also for logging/side effects.',
          },
          {
            question: 'What is sealed class?',
            answer: 'sealed class Result { data class Success(val data: String) : Result(); data class Error(val msg: String) : Result() }',
            explanation: 'Restricts possible subclasses. When expressions exhaustive. Perfect for type-safe results.',
          },
        ],
      },
    ],
  },
};
