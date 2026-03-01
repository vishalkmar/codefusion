export const AssemblyLanguageData = {
  learn: {
    chapters: [
      {
        title: 'Chapter 1: Assembly Fundamentals',
        description: 'Learn the basics of Assembly language',
        topics: [
          {
            name: 'What is Assembly?',
            content: 'Assembly is low-level programming language with one-to-one correspondence to machine code. Different assembly for each CPU architecture (x86, ARM, etc.). Uses mnemonics for instructions. Requires understanding hardware and memory layout. Essential for system programming, embedded systems, and performance optimization.',
          },
          {
            name: 'Registers',
            content: 'Registers are CPU storage locations. x86 has: EAX (accumulator), EBX (base), ECX (counter), EDX (data), ESI (source index), EDI (destination index), EBP (base pointer), ESP (stack pointer). Each holds 32 bits (16 bits in lower half). Operations on registers are fastest. Understanding registers critical.',
          },
          {
            name: 'Memory & Addressing',
            content: 'Memory is linear array of bytes. Addressing modes: immediate (value), direct (address), indirect ([address]). Registers hold addresses for indirect access. Stack grows downward. Memory segmentation in real mode. Virtual memory in protected mode. Pointers in assembly are memory addresses.',
          },
          {
            name: 'Instructions & Operations',
            content: 'MOV: move data between registers/memory. ADD: addition. SUB: subtraction. MUL/DIV: multiplication/division. AND/OR/XOR: logical. CMP: compare. JMP: unconditional jump. Conditional jumps: JE (equal), JL (less), JG (greater). Syntax varies: Intel vs AT&T.',
          },
        ],
      },
      {
        title: 'Chapter 2: Control Flow & Functions',
        description: 'Master loops, conditionals, and subroutines',
        topics: [
          {
            name: 'Jumps & Branches',
            content: 'JMP target: unconditional jump to label. Conditional jumps: JE (ZF=1), JL (SF!=OF), JG (SF=OF and ZF=0). CMP instruction sets flags. Flags: ZF (zero), CF (carry), SF (sign), OF (overflow). Flags set by arithmetic operations. Jumps based on flags.',
          },
          {
            name: 'Loops',
            content: 'LOOP: decrements ECX, jumps if not zero. LOOPE/LOOPNE: jump if equal/not equal. Create loops with CMP and conditional jumps. MOV ECX, count initializes counter. Example: MOV ECX, 5; LOOP_START: ... LOOP LOOP_START.',
          },
          {
            name: 'Stack & Subroutines',
            content: 'CALL: pushes return address, jumps to function. RET: pops return address, jumps back. PUSH: pushes onto stack. POP: pops from stack. parameters on stack (x86 calling conventions). ESP/EBP manage stack. Save/restore registers in functions.',
          },
          {
            name: 'Function Calling Conventions',
            content: 'cdecl: caller cleans stack, params right-to-left. stdcall: callee cleans stack. fastcall: params in registers. Different conventions for different platforms. Save EBX, ESI, EDI in cdecl. EAX for return value.',
          },
        ],
      },
      {
        title: 'Chapter 3: Advanced Concepts',
        description: 'Learn interrupts, I/O, and low-level operations',
        topics: [
          {
            name: 'Interrupts & syscalls',
            content: 'INT instruction: software interrupt. BIOS interrupts (INT 10h for video). INT 21h for DOS. Linux uses syscall instruction. Interrupts invoke kernel functions. Parameters in specific registers. Return values in EAX/EDX.',
          },
          {
            name: 'Bit Manipulation',
            content: 'AND: bitwise AND. OR: bitwise OR. XOR: exclusive or. NOT: bitwise complement. SHL/SHR: shift left/right. ROL/ROR: rotate left/right. SAL/SAR: arithmetic shift. Useful for packing data, checking bits, masks.',
          },
          {
            name: 'I/O & System Functions',
            content: 'IN/OUT: I/O port operations. GETBIT: retrieve bits from memory. RAM access through pointers. Hardware interaction directly. Memory-mapped I/O. Segment:offset addressing in real mode.',
          },
        ],
      },
    ],
  },
  practice: {
    chapters: [
      {
        title: 'Registers & Memory',
        description: 'Test understanding of registers and memory',
        questions: [
          {
            question: 'What is the purpose of EAX register?',
            answer: 'EAX is the accumulator register - main register for arithmetic operations and return values.',
            explanation: 'All arithmetic operations use EAX. Function return values stored in EAX/EDX. Moving data to/from memory often uses EAX.',
          },
          {
            question: 'What is the difference between MOV and XCHG?',
            answer: 'MOV copies data between source and destination. XCHG swaps data between two operands.',
            explanation: 'MOV: EAX, 5 puts 5 in EAX. XCHG EAX, EBX swaps values. XCHG to exchange registers.',
          },
          {
            question: 'How does the stack work in assembly?',
            answer: 'Stack grows downward. PUSH decrements ESP and stores. POP retrieves and increments ESP.',
            explanation: 'ESP points to top of stack. Local variables and return addresses on stack. CALL pushes return address.',
          },
        ],
      },
      {
        title: 'Jumps & Loops',
        description: 'Practice conditional jumps and loop creation',
        questions: [
          {
            question: 'Write assembly code for a simple loop counting 1 to 5.',
            answer: 'MOV ECX, 5; LOOP_START: ... LOOP LOOP_START;',
            explanation: 'ECX holds counter. LOOP decrements ECX and jumps if not zero. Creates 5 iterations.',
          },
          {
            question: 'What does the CMP instruction do?',
            answer: 'CMP compares two operands by subtracting and setting flags without storing result.',
            explanation: 'Used before conditional jumps. CMP A, B sets ZF if equal, CF if A < B. Flags used by subsequent jump.',
          },
          {
            question: 'When would you use JE vs JL?',
            answer: 'JE jumps if equal (ZF=1), JL jumps if less (SF!=OF for signed comparison).',
            explanation: 'JE for equality check. JL for less-than in signed numbers. Different flags, different purposes.',
          },
        ],
      },
      {
        title: 'Functions & Interrupts',
        description: 'Master subroutines and system calls',
        questions: [
          {
            question: 'How do CALL and RET work together?',
            answer: 'CALL pushes return address onto stack and jumps to function. RET pops address and jumps back.',
            explanation: 'Enables modular code and recursion. Each CALL must be paired with RET. Return address on top of stack.',
          },
          {
            question: 'What is a calling convention?',
            answer: 'Rules for passing parameters and returning values. Examples: cdecl, stdcall, fastcall.',
            explanation: 'cdecl: caller cleans stack, params pushed right-to-left. fastcall: params in registers. Platform/compiler dependent.',
          },
          {
            question: 'Write a simple interrupt call to display character (INT 21h).',
            answer: 'MOV AH, 2; MOV DL, 65; INT 21h; (displays "A" in DOS)',
            explanation: 'INT 21h is DOS interrupt. AH=2 for character output. DL holds character code. AL holds character code for INT 10h video.',
          },
        ],
      },
    ],
  },
};
