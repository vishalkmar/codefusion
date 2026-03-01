export const PhpLanguageData = {
  learn: {
    chapters: [
      {
        title: 'Chapter 1: PHP Basics',
        description: 'Learn fundamental PHP concepts',
        topics: [
          {
            name: 'What is PHP?',
            content: 'PHP is server-side scripting language for web development. Code executed on server, HTML sent to client. Originally "Personal Home Page", now "PHP: Hypertext Preprocessor". Mixed with HTML seamlessly. Powers WordPress, Laravel, Symfony. Beginner-friendly but capable.',
          },
          {
            name: 'Variables & Types',
            content: 'Variables start with $: $name = "John". Type juggling - automatic conversion. Basic types: string ("text"), integer (5), float (3.14), boolean (true/false), array ([]), object. Unset variables undefined. Type hints since PHP 7: function add(int $a, int $b): int.',
          },
          {
            name: 'Strings & Operations',
            content: '"Double quoted" interpolates variables: "Hello $name". \'Single quoted\' literal. Concatenation: $str1 . $str2. String functions: strlen(), substr(), str_replace(), implode(), explode(). Heredoc/Nowdoc for multiline. str_pad(), trim(), strtoupper(), strtolower().',
          },
          {
            name: 'Arrays & Collections',
            content: '$arr = [1, 2, 3] indexed. $assoc = ["key" => "value"] associative. Add element: $arr[] = 4. Functions: count(), array_push(), array_pop(), implode(), explode(), in_array(). Foreach: foreach ($arr as $key => $value).',
          },
        ],
      },
      {
        title: 'Chapter 2: Functions & Control Flow',
        description: 'Master functions and conditionals',
        topics: [
          {
            name: 'Control Structures',
            content: 'If/else: if ($x > 5) { } else { }. Switch: switch ($x) { case 1: break; }. For: for ($i = 0; $i < 10; $i++). While: while ($condition). Foreach: foreach ($arr as $v). Break, continue control flow.',
          },
          {
            name: 'Functions',
            content: 'function add($a, $b) { return $a + $b; }. Default parameters: function greet($name = "Guest"). Variable parameters: ...args. Type hints: function add(int $a): int. Return types since PHP 7. Call by reference: function addValue(&$num).',
          },
          {
            name: 'Variable Scope',
            content: 'Global scope outside functions. Local scope inside functions. global keyword accesses globals: global $x. Static variables persist: static $count = 0. Superglobals always available: $_GET, $_POST, $_SESSION, $_SERVER, $_FILES. Constants with define().',
          },
          {
            name: 'Error Handling',
            content: 'Try-catch blocks: try { } catch (Exception $e) { }. Multiple catch blocks for different exceptions. Finally always executes. Throw custom exceptions. Set_error_handler() custom errors. Trigger_error() for warnings/notices.',
          },
        ],
      },
      {
        title: 'Chapter 3: OOP & Web Development',
        description: 'Learn classes and web concepts',
        topics: [
          {
            name: 'Classes & Objects',
            content: 'class User { public $name; private $password; }. Construct with __construct(). Properties and methods. Public, private, protected visibility. Static members with self::. Interfaces and abstract classes. Type hinting: function createUser(User $user).',
          },
          {
            name: 'Inheritance & Traits',
            content: 'extend keyword: class Admin extends User. Override methods. parent:: access parent. Traits for code reuse: trait Loggable. use Loggable in classes. Multiple inheritance through traits. Interfaces define contracts.',
          },
          {
            name: 'HTTP & Databases',
            content: 'HTTP methods: GET $_GET, POST $_POST, PUT, DELETE. Request data access: $_REQUEST. $_SERVER has headers and environment. Sessions: $_SESSION for persistence. Cookies: setcookie(). Database: mysqli or PDO prepared statements prevent SQL injection.',
          },
        ],
      },
    ],
  },
  practice: {
    chapters: [
      {
        title: 'Variables & Strings',
        description: 'Test PHP fundamentals',
        questions: [
          {
            question: 'What is the difference between double and single quoted strings?',
            answer: '"Double" interpolates variables and escapes. \'Single\' treats as literal.',
            explanation: '"Hello $name" outputs Hello John. \'Hello $name\' outputs Hello $name literally.',
          },
          {
            question: 'How do you concatenate strings?',
            answer: 'Using . operator: $result = $str1 . $str2. Or interpolation: "$str1$str2".',
            explanation: 'Dot is explicit concatenation. Interpolation in double quotes. Both valid approaches.',
          },
          {
            question: 'What is type juggling?',
            answer: 'PHP automatically converts types as needed. "5" + 3 = 8, "5a" + 3 = 8.',
            explanation: 'Convenient but can cause bugs. Type hints (PHP 7+) prevent unexpected conversions.',
          },
        ],
      },
      {
        title: 'Functions & Arrays',
        description: 'Practice functions and data structures',
        questions: [
          {
            question: 'Write a function that takes variable number of arguments.',
            answer: 'function sum(...$numbers) { return array_sum($numbers); } sum(1, 2, 3);',
            explanation: '... captures all args as array. Great for flexible functions. Called variadic functions.',
          },
          {
            question: 'How do you access $_POST data in PHP?',
            answer: 'Check isset: if (isset($_POST["username"])) { $user = $_POST["username"]; }',
            explanation: 'Always validate and sanitize user input. Use filter_var() for validation.',
          },
          {
            question: 'What is the difference between count() and sizeof()?',
            answer: 'count() and sizeof() are identical - both count array/object elements.',
            explanation: 'sizeof() is alias for count(). Prefer count() for clarity. Returns number of elements.',
          },
        ],
      },
      {
        title: 'OOP & Web',
        description: 'Master classes and HTTP handling',
        questions: [
          {
            question: 'Write a simple PHP class with constructor.',
            answer: 'class User { private $name; public function __construct($name) { $this->name = $name; } }',
            explanation: '__construct called automatically. Properties accessible within class. this-> accesses properties.',
          },
          {
            question: 'How do you prevent SQL injection?',
            answer: 'Use prepared statements: $stmt = $db->prepare("SELECT * FROM users WHERE id = ?"); $stmt->bind_param("i", $id); $stmt->execute();',
            explanation: 'Never concatenate user input into queries. Prepared statements sanitize automatically.',
          },
          {
            question: 'What are sessions in PHP?',
            answer: 'session_start() creates session. $_SESSION stores data across requests. Persists user login state.',
            explanation: 'Sessions stored server-side. Cookie stores session ID. Secure sessions against CSRF attacks.',
          },
        ],
      },
    ],
  },
};
