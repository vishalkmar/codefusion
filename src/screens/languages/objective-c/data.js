export const ObjectivecLanguageData = {
  learn: {
    chapters: [
      {
        title: "Objective-C Basics",
        description: "Understand Objective-C syntax, message passing, and basic concepts.",
        topics: [
          {
            name: "Message Passing",
            content: "Objective-C uses message passing syntax [object method] instead of dot notation. Messages are sent at runtime. Example: [string uppercaseString] sends the uppercaseString message to the string object."
          },
          {
            name: "Classes and Objects",
            content: "Define classes with @interface (header) and @implementation (implementation). Use NSObject as base class. Create instances with [[MyClass alloc] init]."
          },
          {
            name: "Properties",
            content: "Use @property to declare properties with attributes like nonatomic, strong, weak, copy. The @synthesize or auto-synthesis creates getter/setter methods automatically."
          }
        ]
      },
      {
        title: "Memory Management and Pointers",
        description: "Learn manual and automatic memory management in Objective-C.",
        topics: [
          {
            name: "Pointers",
            content: "Objective-C objects are referenced by pointers using * symbol. Example: NSString *myString creates a pointer to an NSString object."
          },
          {
            name: "Memory Management",
            content: "Use alloc/release for manual memory management or ARC (Automatic Reference Counting) for automatic management. ARC automatically handles retain/release calls."
          },
          {
            name: "Retain, Release, Autorelease",
            content: "In manual memory management, retain increments reference count, release decrements it, and autorelease defers release. With ARC, this is handled automatically."
          }
        ]
      },
      {
        title: "Methods, Protocols, and Delegation",
        description: "Define methods, work with protocols, and implement delegation pattern.",
        topics: [
          {
            name: "Method Definition",
            content: "Methods are defined with return type and parameters. Syntax: - (returnType)methodName:(type)param1 anotherParam:(type)param2. Use - for instance methods, + for class methods."
          },
          {
            name: "Protocols",
            content: "@protocol defines a set of methods. Classes adopt protocols using <ProtocolName>. Protocols define contracts that classes must implement."
          },
          {
            name: "Delegation",
            content: "Delegation pattern allows objects to respond to specific events. A delegate object implements protocol methods to handle callbacks from another object."
          }
        ]
      }
    ]
  },
  practice: {
    chapters: [
      {
        title: "Objective-C Fundamentals",
        description: "Test your knowledge of Objective-C basics and syntax.",
        questions: [
          {
            question: "How are methods called in Objective-C?",
            answer: "Using message passing syntax [object method]",
            explanation: "Objective-C uses square brackets to send messages to objects, unlike dot notation in other languages."
          },
          {
            question: "What symbol represents a pointer to an object in Objective-C?",
            answer: "* (asterisk)",
            explanation: "Example: NSString *myString creates a pointer variable that references an NSString object."
          },
          {
            question: "What does ARC stand for?",
            answer: "Automatic Reference Counting",
            explanation: "ARC automatically manages object memory by tracking retain/release calls at compile time."
          }
        ]
      },
      {
        title: "Memory and Object Management",
        description: "Practice understanding memory management concepts.",
        questions: [
          {
            question: "What method allocates memory for an object in Objective-C?",
            answer: "alloc",
            explanation: "'alloc' allocates memory for a new instance. Combined with 'init', it creates and initializes objects: [[MyClass alloc] init]"
          },
          {
            question: "In ARC, do you need to explicitly call release?",
            answer: "No",
            explanation: "ARC automatically handles memory management, eliminating the need for manual retain/release calls."
          },
          {
            question: "What is the base class for most Objective-C classes?",
            answer: "NSObject",
            explanation: "NSObject is the root class providing basic functionality like memory management and message dispatching."
          }
        ]
      },
      {
        title: "Protocols and Delegation",
        description: "Test understanding of protocols and delegation pattern.",
        questions: [
          {
            question: "How do you define a protocol in Objective-C?",
            answer: "Using @protocol directive",
            explanation: "@protocol ProtocolName { } defines a contract with method signatures that adopting classes must implement."
          },
          {
            question: "What symbol indicates a class adopts a protocol?",
            answer: "<ProtocolName>",
            explanation: "Example: @interface MyClass : NSObject <MyProtocol> indicates MyClass adopts MyProtocol."
          },
          {
            question: "What is delegation in Objective-C?",
            answer: "A pattern where one object handles events on behalf of another",
            explanation: "A delegate object implements protocol methods to respond to specific events or requests from another object."
          }
        ]
      }
    ]
  }
};
