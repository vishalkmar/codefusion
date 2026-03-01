export const RubyLanguageData = {
  learn: {
    chapters: [
      {
        title: 'Chapter 1: Ruby Basics',
        description: 'Learn Ruby fundamentals',
        topics: [
          {
            name: 'What is Ruby?',
            content: 'Ruby is interpreted, dynamically-typed language focused on simplicity and programmer happiness. Created by Yukihiro Matsumoto. Powers Ruby on Rails framework. Used for web development, scripting, automation. Clean, readable syntax - looks like pseudocode. Philosophy: beauty and productivity.',
          },
          {
            name: 'Variables & Types',
            content: 'No type declarations - string name = "John" not needed. Ruby infers types. Symbols :symbol like atoms. Variables start lowercase/underscore. Constants start uppercase. String: "double" or \'single\'. Integer 42, Float 3.14. Array [1, 2, 3]. Hash {key: value}.',
          },
          {
            name: 'Strings & Operations',
            content: '"Double quoted" supports interpolation: "Hello #{name}". \'Single quoted\' literal. Concatenation: str1 + str2 or str1 << str2. String methods chained: str.upcase.reverse. split(), gsub(), include?, length, each_char. String immutable.',
          },
          {
            name: 'Arrays & Hashes',
            content: 'Array: arr = [1, 2, 3]. Access: arr[0]. Push: arr << 4 or arr.push(4). Each: arr.each { |x| puts x }. Map: arr.map { |x| x * 2 }. Hash: {name: "John", age: 30}. Access: hash[:name]. Key existence: hash.key?(:name).',
          },
        ],
      },
      {
        title: 'Chapter 2: Methods & Blocks',
        description: 'Master methods and blocks',
        topics: [
          {
            name: 'Methods & Functions',
            content: 'def add(a, b) return a + b end. Return optional - last expression returned: def add(a, b) a + b end. Parameters optional. Default: def greet(name = "Guest"). Variable args: def sum(*nums). Keyword args: def create(name:, age:). Methods end with ? (true/false) or ! (modify).',
          },
          {
            name: 'Blocks & Iterators',
            content: 'Block is code in braces/do-end: [1,2,3].each { |x| puts x }. Yield passes to block: def with_greeting yield("Hello"). Block params: |x, y|. Procs: p = Proc.new { |x| x * 2 }. Lambdas: l = lambda { |x| x * 2 }. & to pass block as parameter.',
          },
          {
            name: 'Control Flow',
            content: 'If/elsif/else without parentheses: if x > 5. Unless opposite of if: unless x > 5. Case/when: case x; when 1; when 2. While loop: while x > 0. For in: for i in 0..5. Break, next (continue), return.',
          },
          {
            name: 'String & Number Methods',
            content: 'String: length, upcase, downcase, capitalize, reverse, include?, start_with?. Number: abs, round, floor, ceil, even?, odd?. Range: (1..5).each, (1...5) exclusive. Enumerator methods: select, reject, detect.',
          },
        ],
      },
      {
        title: 'Chapter 3: OOP & Modules',
        description: 'Learn classes and object-oriented design',
        topics: [
          {
            name: 'Classes & Objects',
            content: 'class User def initialize(name) @name = name end def greet "Hello #{@name}" end end. Instantiate: user = User.new("John"). Instance variables @name. Class variables @@count. attr_reader, attr_writer, attr_accessor shortcuts.',
          },
          {
            name: 'Inheritance & Mixins',
            content: 'Inherit: class Admin < User. Super calls parent: super(). Modules mix in behaviors: module Loggable. include Loggable in class. Modules cannot instantiate, no state. Method resolution order matters. Multiple inclusion allowed.',
          },
          {
            name: 'Classes & Operators',
            content: 'Methods like operators: def ==(other). Class methods: def self.count. Meta-programming powerful in Ruby. Define methods dynamically: define_method. Send method dynamically: obj.send(:method_name). respond_to? check exists.',
          },
        ],
      },
    ],
  },
  practice: {
    chapters: [
      {
        title: 'Variables & Strings',
        description: 'Test Ruby fundamentals',
        questions: [
          {
            question: 'What is string interpolation in Ruby?',
            answer: '"Hello #{name}" interpolates variables. \'Single\' does not.',
            explanation: 'Double quotes evaluate interpolation. Single quotes literal. More flexible than concatenation.',
          },
          {
            question: 'What are symbols and when to use them?',
            answer: 'Symbols: :name are immutable strings for keys/identifiers. Hash {name: "John"} uses symbols.',
            explanation: 'Symbols lightweight, reusable. Perfect for hash keys. More efficient than strings for same purpose.',
          },
          {
            question: 'How do you check if string contains substring?',
            answer: 'str.include?("test") or str["test"]. Both return true/false.',
            explanation: 'include? is explicit. Alternatively: str.index("test") returns position or nil.',
          },
        ],
      },
      {
        title: 'Methods & Blocks',
        description: 'Practice methods and block iteration',
        questions: [
          {
            question: 'Write a method with optional parameters.',
            answer: 'def greet(name = "Guest", greeting = "Hello") "#{greeting} #{name}" end',
            explanation: 'Default values assigned if not provided. Optional params make methods flexible.',
          },
          {
            question: 'What is the difference between Proc and lambda?',
            answer: 'Both are blocks but lambdas strict about arguments. Procs flexible: if extra, ignored.',
            explanation: 'Lambda returns to caller\' context. Proc returns from enclosing method. Use lambda safer.',
          },
          {
            question: 'How do you iterate with each?',
            answer: '[1,2,3].each { |x| puts x * 2 }',
            explanation: 'Block parameter x. Can use do-end for multiline. Return iterator (original array).',
          },
        ],
      },
      {
        title: 'OOP & Collections',
        description: 'Master classes and data structures',
        questions: [
          {
            question: 'Write a simple Ruby class.',
            answer: 'class Person\\n  def initialize(name, age)\\n    @name = name\\n    @age = age\\n  end\\n  def intro\\n    "#{@name} is #{@age}"\\n  end\\nend',
            explanation: 'initialize is constructor. Instance variables @name. Methods access variables. Create: Person.new("John", 30).',
          },
          {
            question: 'What are attr_accessor, attr_reader, attr_writer?',
            answer: 'attr_reader :name creates getter. attr_writer :name creates setter. attr_accessor both.',
            explanation: 'Shortcuts for common patterns. Reduce boilerplate. attr_accessor :name equals getters/setters.',
          },
          {
            question: 'How do you merge arrays and hashes?',
            answer: 'Arrays: [1,2] + [3,4] or [1,2].concat([3,4]). Hashes: {a: 1}.merge({b: 2})',
            explanation: '+ creates new array. concat modifies. merge returns new hash. merge! modifies original.',
          },
        ],
      },
    ],
  },
};
