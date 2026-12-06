window.SUBJECT_CPIT110 = {
  "id": "cpit110",
  "code": "CPIT110",
  "name": "Programming",
  "fullName": "Programming — CPIT110",
  "tagline": "Computer Programming (Python) · 2026–2027 Question Bank",
  "badge": "PY",
  "accent": "cpit",
  "objectiveTitle": "Built on Official CPIT110 Slide Objectives — Same Testbanks from Google Drive",
  "objectiveNote": "Every interactive quiz below is based on the exact CPIT110 Testbanks I made in Google Drive, aligned directly to the official lecture slide objectives and highly relevant for exams. You can also check out the slide summaries and PDF versions in the CPIT - Computer Programming Drive folder.",
  "lectures": [
    {
      "id": "cpit_ch1",
      "code": "CH01",
      "week": "Unit 1",
      "department": "Python Fundamentals",
      "title": "Introduction to Problem-Solving and Programming (Python)",
      "subtitle": "Algorithms, program design phases, pseudocode, flowcharts, Python modes, syntax & debugging",
      "tag": "",
      "questions": [
        {
          "id": "cpit_ch1_q1",
          "num": 1,
          "q": "Which two words best summarize the core focus of Computer Science?",
          "options": [
            "Hardware assembly",
            "Problem solving",
            "Network routing",
            "Data storage"
          ],
          "answer": 1,
          "explanation": "Computer science is fundamentally about finding algorithmic, computational solutions to problems. Hardware assembly, networking, and data storage are specialized technical subfields or supporting tools, whereas problem solving is the discipline's defining objective."
        },
        {
          "id": "cpit_ch1_q2",
          "num": 2,
          "q": "What is the ultimate goal when given a specific real-world problem in computer science?",
          "options": [
            "To build a new computer",
            "To develop an algorithm to solve it",
            "To learn a new programming language",
            "To write comments in the code"
          ],
          "answer": 1,
          "explanation": "The central goal in computational problem solving is designing an algorithm—a methodical, step-by-step procedure that can be implemented on a computer to reliably resolve the issue."
        },
        {
          "id": "cpit_ch1_q3",
          "num": 3,
          "q": "An algorithm is best described as:",
          "options": [
            "A random set of guidelines for hardware",
            "A graphical representation of data",
            "A step-by-step list of instructions designed to solve a specific problem",
            "A specific programming language like Python"
          ],
          "answer": 2,
          "explanation": "An algorithm is defined precisely as an ordered, unambiguous, step-by-step set of instructions designed to perform a task or solve a specific problem."
        },
        {
          "id": "cpit_ch1_q4",
          "num": 4,
          "q": "For an algorithm to be effective, its instructions must be lucid, precise, and unambiguous. Which characteristic does this describe?",
          "options": [
            "Sequential",
            "Logical",
            "Interpreted",
            "Obvious"
          ],
          "answer": 3,
          "explanation": "In algorithm formulation, the \"obvious\" (or unambiguous/definite) property mandates that each instruction must be clear, transparent, and have only one possible interpretation, leaving no room for subjective guessing."
        },
        {
          "id": "cpit_ch1_q5",
          "num": 5,
          "q": "If an algorithm uses unknown or undefined variables and produces an incorrect output, it lacks which critical characteristic?",
          "options": [
            "Logical",
            "Sequential",
            "Obvious",
            "Compiled"
          ],
          "answer": 0,
          "explanation": "An algorithm is logical when its reasoning flows correctly from valid premises to accurate results. Operating on undefined variables or generating flawed outputs indicates a failure in internal logical coherence."
        },
        {
          "id": "cpit_ch1_q6",
          "num": 6,
          "q": "The requirement that operations in an algorithm must occur in a specific order, such as defining variables before using them, refers to which characteristic?",
          "options": [
            "Obvious",
            "Logical",
            "Sequential",
            "Executable"
          ],
          "answer": 2,
          "explanation": "\"Sequential\" specifies that operations must follow an exact chronological order—computations cannot be performed on data before the inputs or variables are initialized."
        },
        {
          "id": "cpit_ch1_q7",
          "num": 7,
          "q": "Because computers are not intelligent and cannot invent solutions, who must act as the \"brain\" in the problem-solving process?",
          "options": [
            "The compiler",
            "The programmer",
            "The interpreter",
            "The operating system"
          ],
          "answer": 1,
          "explanation": "Computers only carry out instructions mechanically without innate understanding. The programmer supplies the intellect, formulates the strategy, and designs the algorithm."
        },
        {
          "id": "cpit_ch1_q8",
          "num": 8,
          "q": "Which phase of program design involves understanding the problem, specifying data types, and manually verifying the algorithm?",
          "options": [
            "Problem-Solving Phase",
            "Implementation Phase",
            "Maintenance Phase",
            "Execution Phase"
          ],
          "answer": 0,
          "explanation": "The Problem-Solving Phase precedes coding and encompasses problem analysis, requirements definition, algorithmic design, and desk-checking (manual verification)."
        },
        {
          "id": "cpit_ch1_q9",
          "num": 9,
          "q": "What is the primary purpose of the \"Verify\" step in the Problem-Solving Phase?",
          "options": [
            "To translate the algorithm into Python",
            "To run the code on the computer and find syntax errors",
            "To manually follow the steps to ensure the solution actually works before touching a computer",
            "To update the software for new user requirements"
          ],
          "answer": 2,
          "explanation": "Verification involves tracing through the algorithm by hand (dry-running) with sample data to ensure the logic achieves the expected outcome before writing actual code."
        },
        {
          "id": "cpit_ch1_q10",
          "num": 10,
          "q": "Which of the following activities takes place during the Implementation Phase of program design?",
          "options": [
            "Decomposing the problem into smaller steps",
            "Translating the algorithm into a specific programming language",
            "Defining the inputs and outputs",
            "Developing the initial general solution"
          ],
          "answer": 1,
          "explanation": "The Implementation Phase consists of coding the verified algorithm in a formal programming language (like Python), compiling/interpreting it, and testing it on a machine."
        },
        {
          "id": "cpit_ch1_q11",
          "num": 11,
          "q": "What is the purpose of the Maintenance Phase in program development?",
          "options": [
            "To manually verify the pseudocode",
            "To modify the program to meet changing requirements or fix newly discovered bugs over time",
            "To define the problem into inputs, processing, and outputs",
            "To draw the flowchart symbols correctly"
          ],
          "answer": 1,
          "explanation": "Maintenance is an ongoing post-deployment phase dedicated to upgrading features, resolving latent errors, and adapting the system to evolving user needs."
        },
        {
          "id": "cpit_ch1_q12",
          "num": 12,
          "q": "According to the 7 Steps in Program Development, what is the very first step?",
          "options": [
            "Code the algorithm",
            "Outline the solution",
            "Define the problem into inputs, processing steps, and outputs",
            "Test the algorithm manually"
          ],
          "answer": 2,
          "explanation": "Problem-solving cannot commence without understanding the scope. The first essential step is clearly defining the problem by specifying its inputs, required processing, and expected outputs."
        },
        {
          "id": "cpit_ch1_q13",
          "num": 13,
          "q": "Why is it crucial to test the algorithm manually before coding it?",
          "options": [
            "To detect syntax errors early",
            "To detect runtime errors early",
            "To detect early logic errors before writing code",
            "To ensure the Python indentation is correct"
          ],
          "answer": 2,
          "explanation": "Syntax and indentation errors only exist in concrete code. Manual desk-checking is designed to detect and eliminate conceptual logic errors before time is spent implementing them in Python."
        },
        {
          "id": "cpit_ch1_q14",
          "num": 14,
          "q": "Which format acts as a bridge between human thought and formal programming syntax, using an English-like representation that is not runnable code?",
          "options": [
            "Machine Language",
            "Pseudocode",
            "Flowchart",
            "Source Code"
          ],
          "answer": 1,
          "explanation": "Pseudocode uses structured natural language to outline algorithmic steps without adhering to the strict syntax rules of a specific compiler or interpreter."
        },
        {
          "id": "cpit_ch1_q15",
          "num": 15,
          "q": "What is the primary advantage of writing pseudocode during the Problem-Solving phase?",
          "options": [
            "It can be executed directly by the CPU",
            "It allows programmers to focus on logic without worrying about language-specific rules like missing brackets",
            "It automatically generates a flowchart",
            "It detects runtime errors instantly"
          ],
          "answer": 1,
          "explanation": "Pseudocode removes syntax distractions (such as missing colons, indentation levels, or variable declarations), enabling the designer to focus purely on conceptual logic."
        },
        {
          "id": "cpit_ch1_q16",
          "num": 16,
          "q": "A graphical representation that maps the control flow from one action to the next in a program is called a:",
          "options": [
            "Source code",
            "Pseudocode",
            "Flowchart",
            "Compiler"
          ],
          "answer": 2,
          "explanation": "A flowchart is a standardized diagram that visualizes program sequence, processing steps, inputs/outputs, and decision branches using geometric shapes connected by arrows."
        },
        {
          "id": "cpit_ch1_q17",
          "num": 17,
          "q": "In a flowchart, which symbol is used to denote the Start or End of a program?",
          "options": [
            "Diamond",
            "Rectangle",
            "Parallelogram",
            "Oval"
          ],
          "answer": 3,
          "explanation": "An oval (or rounded rectangle, called a terminal symbol) designates where the flowchart begins and ends."
        },
        {
          "id": "cpit_ch1_q18",
          "num": 18,
          "q": "If a program needs to prompt the user to enter a number (Input) or print a result (Output), which flowchart symbol should be used?",
          "options": [
            "Oval",
            "Parallelogram",
            "Rectangle",
            "Diamond"
          ],
          "answer": 1,
          "explanation": "In flowchart conventions, a parallelogram denotes input/output operations, such as reading data from the keyboard or displaying messages to the user."
        },
        {
          "id": "cpit_ch1_q19",
          "num": 19,
          "q": "A mathematical calculation, such as calculating the area of a rectangle, is represented by which flowchart symbol?",
          "options": [
            "Rectangle",
            "Parallelogram",
            "Diamond",
            "Oval"
          ],
          "answer": 0,
          "explanation": "A rectangle denotes a processing step, such as an arithmetic calculation, variable assignment, or internal data manipulation."
        },
        {
          "id": "cpit_ch1_q20",
          "num": 20,
          "q": "Which flowchart symbol represents a decision or branch where the program continues along one of two routes (e.g., True/False)?",
          "options": [
            "Arrow",
            "Rectangle",
            "Parallelogram",
            "Diamond"
          ],
          "answer": 3,
          "explanation": "A diamond represents a decision point containing a conditional statement, producing alternate branching paths (typically labeled True and False)."
        },
        {
          "id": "cpit_ch1_q21",
          "num": 21,
          "q": "Decision structures, such as the If-then-else structure, allow a program to:",
          "options": [
            "Execute the same block of code infinitely",
            "Execute different blocks of code based on whether a specific condition is true or false",
            "Ignore logic errors automatically",
            "Convert pseudocode into Python code"
          ],
          "answer": 1,
          "explanation": "Decision structures facilitate selective execution, empowering a program to execute designated statements when a condition evaluates to True and alternate statements when False."
        },
        {
          "id": "cpit_ch1_q22",
          "num": 22,
          "q": "The condition tested inside a decision structure (e.g., A > B) is known as a:",
          "options": [
            "Syntax error",
            "Logical expression",
            "Source code",
            "Flow line"
          ],
          "answer": 1,
          "explanation": "A logical (or Boolean) expression evaluates strictly to a truth value—either True or False—enabling conditional control flow."
        },
        {
          "id": "cpit_ch1_q23",
          "num": 23,
          "q": "Which relational operator is used to test if two values are exactly equal to each other?",
          "options": [
            "=",
            "==",
            "!=",
            ">="
          ],
          "answer": 1,
          "explanation": "In Python, a single equals sign = is the assignment operator. The double equals sign == is the equality comparison operator."
        },
        {
          "id": "cpit_ch1_q24",
          "num": 24,
          "q": "The relational operator \"!=\" stands for:",
          "options": [
            "Not equal to",
            "Less than or equal to",
            "Equal to",
            "Greater than"
          ],
          "answer": 0,
          "explanation": "The exclamation mark represents logical negation; thus, != checks for inequality between two operands, returning True if they differ."
        },
        {
          "id": "cpit_ch1_q25",
          "num": 25,
          "q": "A computer consists of two main components. The invisible instructions that control the hardware and make it perform tasks are known as:",
          "options": [
            "Hardware",
            "CPUs",
            "Software",
            "Monitors"
          ],
          "answer": 2,
          "explanation": "Hardware comprises the tangible, physical machinery, while software represents the programs and invisible instruction sets that direct hardware operations."
        },
        {
          "id": "cpit_ch1_q26",
          "num": 26,
          "q": "Which of the following is considered a High-Level Language?",
          "options": [
            "Binary code",
            "Machine Language",
            "Assembly Language",
            "Python"
          ],
          "answer": 3,
          "explanation": "Python is a high-level programming language designed to be readable, English-like, and platform-independent, unlike low-level machine or assembly languages."
        },
        {
          "id": "cpit_ch1_q27",
          "num": 27,
          "q": "High-level language instructions written by a programmer are saved in a file collectively known as:",
          "options": [
            "Machine code",
            "Hardware",
            "Source code",
            "Object code"
          ],
          "answer": 2,
          "explanation": "Human-written program statements stored in a text file (such as a .py file) are formally referred to as source code."
        },
        {
          "id": "cpit_ch1_q28",
          "num": 28,
          "q": "What is the primary difference between an Interpreter and a Compiler?",
          "options": [
            "An Interpreter translates the entire source code at once, while a Compiler translates one statement at a time.",
            "An Interpreter executes code line-by-line, while a Compiler creates a separate machine-code file to be executed.",
            "An Interpreter cannot detect errors, while a Compiler can.",
            "Python uses a Compiler, whereas C++ uses an Interpreter."
          ],
          "answer": 1,
          "explanation": "An interpreter directly translates and runs source code instruction by instruction, whereas a compiler scans the entire program and translates it into an independent executable machine-code file."
        },
        {
          "id": "cpit_ch1_q29",
          "num": 29,
          "q": "If a translator stops and reports an error as soon as it hits a broken line of code, it is acting as an:",
          "options": [
            "Assembler",
            "Interpreter",
            "Compiler",
            "Operating System"
          ],
          "answer": 1,
          "explanation": "Because interpreters process code dynamically statement by statement, execution halts immediately when an erroneous line is reached."
        },
        {
          "id": "cpit_ch1_q30",
          "num": 30,
          "q": "Python is described as an object-oriented programming language. What does this mean?",
          "options": [
            "It executes code line-by-line without translating.",
            "Data are represented as objects created from classes, promoting reusable software.",
            "It can only be used for web development.",
            "It relies entirely on hardware to solve logic errors."
          ],
          "answer": 1,
          "explanation": "Object-oriented programming (OOP) organizes software around data objects instantiated from classes, encapsulating state and behavior for modularity and reusability."
        },
        {
          "id": "cpit_ch1_q31",
          "num": 31,
          "q": "Which mode of Python operation allows you to type code directly into the shell (denoted by >>>) for immediate execution and feedback?",
          "options": [
            "Script Mode",
            "Object Mode",
            "Interactive Mode",
            "Maintenance Mode"
          ],
          "answer": 2,
          "explanation": "Interactive Mode provides a Read-Eval-Print Loop (REPL) shell where single statements typed after the >>> prompt run immediately."
        },
        {
          "id": "cpit_ch1_q32",
          "num": 32,
          "q": "Writing code in a text file with a .py extension using an IDE like PyCharm, and then executing the file all at once, is known as:",
          "options": [
            "Interactive Mode",
            "Script Mode",
            "Compiler Mode",
            "Debugging Mode"
          ],
          "answer": 1,
          "explanation": "In Script Mode, an entire program is composed, saved in a .py file, and executed sequentially from start to finish by the Python interpreter."
        },
        {
          "id": "cpit_ch1_q33",
          "num": 33,
          "q": "Python relies heavily on which formatting feature to define blocks of code, distinguishing it from languages that use brackets?",
          "options": [
            "Paragraph comments",
            "Indentation",
            "Semicolons",
            "Capital letters"
          ],
          "answer": 1,
          "explanation": "Unlike C++ or Java that utilize curly braces {}, Python enforces whitespace indentation to delineate nested blocks of code and scope."
        },
        {
          "id": "cpit_ch1_q34",
          "num": 34,
          "q": "Because Python is strictly case-sensitive, which of the following is true?",
          "options": [
            "'print' and 'Print' function exactly the same way.",
            "Variables 'Area' and 'area' are treated as two completely different variables.",
            "Keywords must be typed in all capital letters.",
            "Case sensitivity only applies to comments."
          ],
          "answer": 1,
          "explanation": "Python distinguishes between upper and lower case letters; identifiers with differing letter casing refer to separate memory locations."
        },
        {
          "id": "cpit_ch1_q35",
          "num": 35,
          "q": "What symbol is used in Python to create a single-line comment that the interpreter will completely ignore?",
          "options": [
            "//",
            "/*",
            "#",
            "<!--"
          ],
          "answer": 2,
          "explanation": "The hash/pound symbol # tells the Python interpreter to ignore all subsequent characters on that specific line."
        },
        {
          "id": "cpit_ch1_q36",
          "num": 36,
          "q": "Which symbol(s) enclose a paragraph (block) comment used for multi-line explanations in Python?",
          "options": [
            "Three consecutive single quotation marks (''')",
            "Three consecutive pound signs (###)",
            "Parentheses ()",
            "Double slashes (//)"
          ],
          "answer": 0,
          "explanation": "Multi-line comments or docstrings in Python are delimited by triple quotes (either ''' or \"\"\")."
        },
        {
          "id": "cpit_ch1_q37",
          "num": 37,
          "q": "A programmer forgets to include a closing quotation mark on a string. What type of error will the Python interpreter report?",
          "options": [
            "Logic Error",
            "Runtime Error",
            "Syntax Error",
            "System Error"
          ],
          "answer": 2,
          "explanation": "Forgetting a closing quotation mark violates the grammar of Python, preventing code parsing and triggering a SyntaxError."
        },
        {
          "id": "cpit_ch1_q38",
          "num": 38,
          "q": "A Python program is perfectly constructed with no typos, but crashes during execution because the user inputted text when a number was expected. What type of error is this?",
          "options": [
            "Logic Error",
            "Syntax Error",
            "Compilation Error",
            "Runtime Error"
          ],
          "answer": 3,
          "explanation": "When a program with valid syntax encounters an illegal operation while running (such as attempting to cast an alphabetic string into an integer), it generates an unhandled exception and crashes with a Runtime Error."
        },
        {
          "id": "cpit_ch1_q39",
          "num": 39,
          "q": "A program runs perfectly without crashing, but calculates a student's average incorrectly due to a flawed mathematical formula. What type of error is this?",
          "options": [
            "Syntax Error",
            "Runtime Error",
            "Execution Error",
            "Logic Error"
          ],
          "answer": 3,
          "explanation": "A logic error occurs when the code runs without termination or compiler complaints, but produces incorrect outputs due to mistakes in formula design or algorithmic reasoning."
        },
        {
          "id": "cpit_ch1_q40",
          "num": 40,
          "q": "Why are logic errors considered the hardest bugs to find in a program?",
          "options": [
            "Because they crash the computer's hardware.",
            "Because the compiler refuses to build the source code.",
            "Because the program runs successfully without crashing, but yields logically or mathematically incorrect output.",
            "Because the Python shell deletes the error message immediately."
          ],
          "answer": 2,
          "explanation": "Unlike syntax or runtime errors where Python pinpoints line numbers and stack traces, logic errors trigger no diagnostic warnings, forcing manual deduction of where reasoning went astray."
        },
        {
          "id": "cpit_ch1_q41",
          "num": 41,
          "q": "The systematic process of locating and fixing errors (bugs) in a program is known as:",
          "options": [
            "Compiling",
            "Interpreting",
            "Debugging",
            "Verifying"
          ],
          "answer": 2,
          "explanation": "Debugging is the methodical procedure of finding, isolating, and resolving defects or unexpected behavior within computer code."
        },
        {
          "id": "cpit_ch1_q42",
          "num": 42,
          "q": "When locating a bug during debugging, what is a simple and recommended technique to check if a variable holds the wrong value?",
          "options": [
            "Reinstall Python",
            "Add a print() statement right after the variable is set to display its current value",
            "Convert the program to Assembly language",
            "Change all line comments to paragraph comments"
          ],
          "answer": 1,
          "explanation": "Strategically inserting diagnostic print() statements allows programmers to inspect variable values and trace program state in real time."
        }
      ]
    },
    {
      "id": "cpit_ch2",
      "code": "CH02",
      "week": "Unit 1",
      "department": "Python Fundamentals",
      "title": "Elementary Programming",
      "subtitle": "Variables, input()/eval(), identifiers, simultaneous assignment, arithmetic operators, type conversion & rounding",
      "tag": "",
      "questions": [
        {
          "id": "cpit_ch2_q1",
          "num": 1,
          "q": "According to the Student Learning Objectives, which function is specifically used to obtain input from a program's user?",
          "options": [
            "eval()",
            "print()",
            "get()",
            "input()"
          ],
          "answer": 3,
          "explanation": "The built-in input() function pauses execution, reads a line entered by the user from standard input, and returns it as a string."
        },
        {
          "id": "cpit_ch2_q2",
          "num": 2,
          "q": "In Python, what is the primary purpose of a variable?",
          "options": [
            "To perform float division.",
            "To permanently lock a value so it cannot be changed.",
            "To reference a value stored in the computer's memory that may be changed in the program.",
            "To import built-in modules into the script."
          ],
          "answer": 2,
          "explanation": "A variable acts as a symbolic name referencing an object or value stored in computer memory, allowing retrieval and modification during execution."
        },
        {
          "id": "cpit_ch2_q3",
          "num": 3,
          "q": "When defining a variable in Python, which of the following statements about data types is true?",
          "options": [
            "You must declare the variable's data type before assigning a value.",
            "Python automatically figures out the data type of a variable according to the value assigned to it.",
            "Variables can only store integer data types.",
            "Variables are permanently bound to a single data type upon creation."
          ],
          "answer": 1,
          "explanation": "Python is dynamically typed. Programmers do not declare types beforehand; the interpreter automatically infers the variable's data type from the assigned value at runtime."
        },
        {
          "id": "cpit_ch2_q4",
          "num": 4,
          "q": "If you attempt to use a variable in a mathematical expression before it has been assigned a value, what will happen?",
          "options": [
            "Python assigns it a default value of 0.",
            "Python reports a NameError because the variable is not defined.",
            "Python reports a TypeError.",
            "The program ignores the variable and continues executing."
          ],
          "answer": 1,
          "explanation": "In Python, evaluating an identifier that has not yet been bound to an object in memory raises a NameError: name '...' is not defined."
        },
        {
          "id": "cpit_ch2_q5",
          "num": 5,
          "q": "What does the input() function return after a user enters a value?",
          "options": [
            "An integer",
            "A float",
            "A string",
            "A boolean"
          ],
          "answer": 2,
          "explanation": "Regardless of whether the user types text or numeric digits, input() always returns the captured keystrokes as a string (str)."
        },
        {
          "id": "cpit_ch2_q6",
          "num": 6,
          "q": "Which function should you use to evaluate a string and convert it into a numeric value (either integer or float)?",
          "options": [
            "eval()",
            "convert()",
            "str()",
            "num()"
          ],
          "answer": 0,
          "explanation": "The eval() function parses a string as a Python expression, automatically returning an int if an integer is entered or a float if decimals are present."
        },
        {
          "id": "cpit_ch2_q7",
          "num": 7,
          "q": "What happens if you execute the expression '20' + 30 in Python?",
          "options": [
            "It returns the string '2030'.",
            "It returns the integer 50.",
            "It returns the string '50'.",
            "It produces a TypeError because you cannot concatenate a string and an integer."
          ],
          "answer": 3,
          "explanation": "Python is strongly typed and will not implicitly convert disparate data types; attempting to add a string ('20') directly to an integer (30) raises a TypeError."
        },
        {
          "id": "cpit_ch2_q8",
          "num": 8,
          "q": "If a Python statement is too long to fit on a single line, which symbol can you place at the end of the line to tell the interpreter that the statement continues on the next line?",
          "options": [
            "/",
            "\\",
            "+",
            "%"
          ],
          "answer": 1,
          "explanation": "The backslash \\ is Python's line-continuation character, instructing the interpreter to treat the succeeding physical line as part of the current logical line."
        },
        {
          "id": "cpit_ch2_q9",
          "num": 9,
          "q": "Most early programs perform three fundamental steps known as the IPO model. What does IPO stand for?",
          "options": [
            "Integer, Processing, Output",
            "Input, Process, Output",
            "Input, Program, Operator",
            "Identifier, Process, Output"
          ],
          "answer": 1,
          "explanation": "The IPO model is the classical programming pattern: receive Input, execute computational Processing, and display the resulting Output."
        },
        {
          "id": "cpit_ch2_q10",
          "num": 10,
          "q": "Which of the following is a strict rule for creating a valid identifier in Python?",
          "options": [
            "It must start with a digit.",
            "It cannot contain uppercase letters.",
            "It must start with a letter or an underscore, and cannot be a Keyword.",
            "It can include special characters like @ and #."
          ],
          "answer": 2,
          "explanation": "In Python, identifiers must begin with an alphabetic letter (a-z, A-Z) or an underscore (_), may contain digits thereafter, cannot use symbols like @, and cannot match reserved keywords."
        },
        {
          "id": "cpit_ch2_q11",
          "num": 11,
          "q": "Which of the following is a valid identifier in Python?",
          "options": [
            "2A",
            "test#",
            "elif",
            "ComputeArea"
          ],
          "answer": 3,
          "explanation": "2A starts with a digit (illegal), test# contains an invalid symbol (#), and elif is a reserved keyword. ComputeArea satisfies all identifier naming rules."
        },
        {
          "id": "cpit_ch2_q12",
          "num": 12,
          "q": "Why are words like import, True, if, and elif invalid choices for variable names?",
          "options": [
            "They contain special characters.",
            "They are too short to be identifiers.",
            "They are Python keywords (reserved words) that have special meanings.",
            "They do not begin with an underscore."
          ],
          "answer": 2,
          "explanation": "Keywords are reserved vocabulary utilized by the language parser to structure syntax and control flow, and cannot be repurposed as variable names."
        },
        {
          "id": "cpit_ch2_q13",
          "num": 13,
          "q": "In the statement i = j = k = 1, which variable receives the value 1 first?",
          "options": [
            "i",
            "j",
            "k",
            "They all receive the value simultaneously without a specific order."
          ],
          "answer": 2,
          "explanation": "In Python, chained assignment evaluates strictly from right to left: the literal 1 is assigned to k first, then j, and finally i."
        },
        {
          "id": "cpit_ch2_q14",
          "num": 14,
          "q": "How does Python evaluate the assignment statement x = x + 1?",
          "options": [
            "It determines if x is equal to x + 1 and returns a boolean.",
            "It reports a syntax error because x cannot equal x + 1.",
            "It evaluates the right side first using the old value of x, then assigns the new result back to x.",
            "It permanently locks the value of x."
          ],
          "answer": 2,
          "explanation": "An assignment statement is not an algebraic equation. Python fully evaluates the expression on the right-hand side using x's current value, then reassigns the resulting value to x on the left."
        },
        {
          "id": "cpit_ch2_q15",
          "num": 15,
          "q": "Simultaneous assignment is a powerful feature in Python. Which of the following statements correctly swaps the values of variables x and y without using a temporary variable?",
          "options": [
            "x = y = x",
            "x, y = y, x",
            "swap(x, y)",
            "x, y = x, y"
          ],
          "answer": 1,
          "explanation": "Simultaneous assignment evaluates all expressions on the right-hand side (y, x) first into a temporary tuple, and then unpacks and assigns them to the left-hand variables (x, y) simultaneously."
        },
        {
          "id": "cpit_ch2_q16",
          "num": 16,
          "q": "What is the standard Python naming convention for identifying a named constant (a value that does not change)?",
          "options": [
            "Use camelCase (e.g., maxValue).",
            "Capitalize all letters and use underscores to connect words (e.g., MAX_VALUE).",
            "Use all lowercase letters (e.g., maxvalue).",
            "Precede the name with a pound sign (e.g., #MaxValue)."
          ],
          "answer": 1,
          "explanation": "Python style guidelines (PEP 8) stipulate that constants should be named using all capital letters with underscores connecting words (e.g., MAX_VALUE)."
        },
        {
          "id": "cpit_ch2_q17",
          "num": 17,
          "q": "According to standard naming conventions for variables and functions in Python, which of the following names is formatted correctly?",
          "options": [
            "INTEREST_RATE",
            "InterestRate",
            "interestRate",
            "Interest_rate"
          ],
          "answer": 2,
          "explanation": "Per the course textbook convention, variable names follow lowercase or camelCase (starting with a lowercase letter, e.g., interestRate). All-caps denotes constants, and starting with a capital letter (PascalCase) is reserved for class definitions."
        },
        {
          "id": "cpit_ch2_q18",
          "num": 18,
          "q": "A constant value that appears directly in a program, such as 1.0 or \"Ahmad\", is technically referred to as a:",
          "options": [
            "Variable",
            "Literal",
            "Keyword",
            "Function"
          ],
          "answer": 1,
          "explanation": "A literal is a constant value expressed directly in source code without requiring computation or storage reference (e.g., numeric literals or string literals)."
        },
        {
          "id": "cpit_ch2_q19",
          "num": 19,
          "q": "Which operator in Python performs a float division that always results in a floating-point number?",
          "options": [
            "//",
            "%",
            "/",
            "**"
          ],
          "answer": 2,
          "explanation": "The single slash operator / performs standard float division, always yielding a floating-point result (e.g., 4 / 2 outputs 2.0)."
        },
        {
          "id": "cpit_ch2_q20",
          "num": 20,
          "q": "What is the expected result of the integer division expression 5 // 2?",
          "options": [
            "2.5",
            "2",
            "3",
            "1"
          ],
          "answer": 1,
          "explanation": "The floor division operator // truncates the fractional portion of the quotient, rounding down to the nearest integer: 5 divided by 2 equals 2."
        },
        {
          "id": "cpit_ch2_q21",
          "num": 21,
          "q": "The expression 20 % 13 yields which result?",
          "options": [
            "1",
            "1.53",
            "7",
            "13"
          ],
          "answer": 2,
          "explanation": "The modulo operator % computes the integer remainder after division: 13 goes into 20 once with a remainder of 7 (20 - 13*1 = 7)."
        },
        {
          "id": "cpit_ch2_q22",
          "num": 22,
          "q": "Which arithmetic operator is used to compute exponentiation (e.g., calculating the square root of a number)?",
          "options": [
            "^",
            "*",
            "//",
            "**"
          ],
          "answer": 3,
          "explanation": "In Python, double asterisks ** denote the power or exponentiation operator (e.g., 4 ** 0.5 yields 2.0). The caret ^ is the bitwise XOR operator."
        },
        {
          "id": "cpit_ch2_q23",
          "num": 23,
          "q": "How would you represent the scientific notation value 123.456 as a floating-point literal in Python?",
          "options": [
            "1.23456^2",
            "1.23456e2",
            "1.23456*10^2",
            "123456e-3"
          ],
          "answer": 1,
          "explanation": "Scientific notation in Python utilizes e or E to denote powers of ten: 1.23456e2 represents 1.23456 × 10² = 123.456."
        },
        {
          "id": "cpit_ch2_q24",
          "num": 24,
          "q": "When a floating-point number is too small (too close to zero) to be stored in memory, Python approximates it to zero. What is this phenomenon called?",
          "options": [
            "Overflow",
            "Underflow",
            "Truncation",
            "Type conversion"
          ],
          "answer": 1,
          "explanation": "Underflow occurs when a number is smaller in magnitude than the minimum representable positive floating-point fraction, causing hardware precision to round it to zero. Overflow occurs when a number exceeds maximum capacity."
        },
        {
          "id": "cpit_ch2_q25",
          "num": 25,
          "q": "Due to the way floating-point numbers are stored, what happens when you execute print(1.0 - 0.9)?",
          "options": [
            "It displays exactly 0.1.",
            "It throws an OverflowError.",
            "It displays an approximated value like 0.09999999999999998, not exactly 0.1.",
            "It converts the floats to integers and displays 0."
          ],
          "answer": 2,
          "explanation": "Computers store floating-point numbers using binary fractions (IEEE 754), in which decimal fractions like 0.1 cannot be represented with exact finite precision, resulting in small rounding artifacts."
        },
        {
          "id": "cpit_ch2_q26",
          "num": 26,
          "q": "Based on Python's operator precedence rules, which operator is evaluated first in an expression without parentheses?",
          "options": [
            "Multiplication (*)",
            "Float division (/)",
            "Exponentiation (**)",
            "Addition (+)"
          ],
          "answer": 2,
          "explanation": "Exponentiation (**) possesses higher operator precedence than multiplication, division, or addition, and is evaluated first in the absence of grouping parentheses."
        },
        {
          "id": "cpit_ch2_q27",
          "num": 27,
          "q": "If an expression contains both an integer and a float, what does Python do?",
          "options": [
            "Python reports a TypeError.",
            "Python automatically converts the float to an integer before computing.",
            "Python automatically converts the integer to a float value, performing type conversion.",
            "Python calculates the result and truncates the decimal."
          ],
          "answer": 2,
          "explanation": "In mixed-type arithmetic, Python implicitly widens the narrower type (coercing the integer to a float) to prevent loss of decimal precision."
        },
        {
          "id": "cpit_ch2_q28",
          "num": 28,
          "q": "Python allows you to combine assignment and arithmetic operators into an augmented assignment operator. Which of the following is the correct equivalent of i = i + 8?",
          "options": [
            "i + 8 = i",
            "i ++ 8",
            "i =+ 8",
            "i += 8"
          ],
          "answer": 3,
          "explanation": "The syntax variable operator= expression creates an augmented assignment; hence i += 8 concisely represents i = i + 8."
        },
        {
          "id": "cpit_ch2_q29",
          "num": 29,
          "q": "When an expression contains an augmented assignment operator, such as x /= 4 + 5.5 * 1.5, when is the augmented assignment performed?",
          "options": [
            "It is performed first, before any other operators on the right side.",
            "It is evaluated from left to right alongside multiplication.",
            "It is performed last after all the other operators in the expression are evaluated.",
            "It is performed immediately after exponentiation."
          ],
          "answer": 2,
          "explanation": "Assignment operators have the lowest precedence. Python completely resolves the entire right-hand expression before performing the division and assignment back into x."
        },
        {
          "id": "cpit_ch2_q30",
          "num": 30,
          "q": "What does the int(value) function do when a fractional floating-point value like 5.6 is passed to it?",
          "options": [
            "It rounds the number up to 6.",
            "It truncates the fractional part and returns the integer 5.",
            "It throws a TypeError.",
            "It changes the data type of the original variable in memory permanently."
          ],
          "answer": 1,
          "explanation": "The int() function performs truncation (not rounding), discarding everything after the decimal point to return 5."
        },
        {
          "id": "cpit_ch2_q31",
          "num": 31,
          "q": "In Python, what is the output of round(6.5) and round(5.5) respectively?",
          "options": [
            "6 and 5",
            "7 and 6",
            "6 and 6",
            "7 and 5"
          ],
          "answer": 2,
          "explanation": "Python 3 implements banker's rounding (\"round half to even\"): halfway cases round to the nearest even integer. 6.5 rounds to 6, and 5.5 also rounds to 6."
        },
        {
          "id": "cpit_ch2_q32",
          "num": 32,
          "q": "The int and round functions return new converted values. Do they modify the original variable being converted in computer memory?",
          "options": [
            "Yes, they permanently change the variable's value and data type.",
            "No, they do not change the original variable unless the result is explicitly reassigned to it.",
            "Yes, but only if the value is an odd number.",
            "No, except when using augmented assignment operators inside the function."
          ],
          "answer": 1,
          "explanation": "In Python, primitive numbers are immutable. Functions like int() and round() return brand new values without altering the original memory object unless reassigned."
        },
        {
          "id": "cpit_ch2_q33",
          "num": 33,
          "q": "You have a numeric string containing leading zeros, such as \"003\". Which function will evaluate it correctly without causing a syntax error?",
          "options": [
            "int()",
            "eval()",
            "str()",
            "round()"
          ],
          "answer": 0,
          "explanation": "eval(\"003\") throws a SyntaxError because Python disallows leading zeros in integer literals (reserved for legacy octal syntax). In contrast, int(\"003\") parses and strips leading zeros cleanly, producing 3."
        },
        {
          "id": "cpit_ch2_q34",
          "num": 34,
          "q": "Which operator allows a program to determine if a number is even or odd by checking if the result is 0 or 1?",
          "options": [
            "/",
            "//",
            "%",
            "**"
          ],
          "answer": 2,
          "explanation": "The modulo operator % yields the remainder after division. Testing n % 2 == 0 reliably identifies even numbers (remainder 0), while n % 2 != 0 flags odd numbers (remainder 1)."
        },
        {
          "id": "cpit_ch2_q35",
          "num": 35,
          "q": "The arithmetic formula for computing the distance between two points involves a square root. How can this be translated into a Python expression?",
          "options": [
            "By multiplying the formula by 0.5",
            "By using the augmented assignment operator //=",
            "By raising the formula to the power of 0.5 using the exponentiation operator (** 0.5)",
            "By using the % operator to find the remainder"
          ],
          "answer": 2,
          "explanation": "In mathematics, taking the square root is equivalent to raising an expression to the power of 1/2 or 0.5 (i.e., x^0.5). In Python, this is executed using the exponentiation operator: expression ** 0.5."
        }
      ]
    },
    {
      "id": "cpit_ch3",
      "code": "CH03",
      "week": "Unit 2",
      "department": "Strings & Math",
      "title": "Mathematical Functions, Strings, and Formatting",
      "subtitle": "Built-in & math functions, ASCII ord()/chr(), escape sequences, string concatenation & format()",
      "tag": "",
      "questions": [
        {
          "id": "cpit_ch3_q1",
          "num": 1,
          "q": "Which of the following is a simple Python built-in function that is always available without importing any additional modules?",
          "options": [
            "exp()",
            "sin()",
            "max()",
            "ceil()"
          ],
          "answer": 2,
          "explanation": "max() is a standard built-in function. exp(), sin(), and ceil() are part of the standard math module and require importing."
        },
        {
          "id": "cpit_ch3_q2",
          "num": 2,
          "q": "What will the built-in function pow(2, 3) return?",
          "options": [
            "5",
            "6",
            "8",
            "9"
          ],
          "answer": 2,
          "explanation": "The pow(base, exp) function computes the base raised to the power of the exponent. 2 raised to the power of 3 equals 8."
        },
        {
          "id": "cpit_ch3_q3",
          "num": 3,
          "q": "When using the built-in round(x) function, what value is returned if x is equally close to two integers (e.g., 4.5 or 5.5)?",
          "options": [
            "It always rounds up to the next highest integer.",
            "It always rounds down to the nearest integer.",
            "It returns the even integer.",
            "It truncates the decimal and returns the integer."
          ],
          "answer": 2,
          "explanation": "Python 3 utilizes \"Banker's Rounding\", which rounds halfway ties to the nearest even integer to minimize statistical bias (e.g., 4.5 rounds to 4)."
        },
        {
          "id": "cpit_ch3_q4",
          "num": 4,
          "q": "What is the correct output of round(5.466, 2)?",
          "options": [
            "5.4",
            "5.46",
            "5.47",
            "5.5"
          ],
          "answer": 2,
          "explanation": "Rounding 5.466 to 2 decimal places inspects the third decimal digit (6), which rounds the preceding digit up, yielding 5.47."
        },
        {
          "id": "cpit_ch3_q5",
          "num": 5,
          "q": "To solve advanced mathematical problems using functions like sin() or sqrt(), what statement must be included in your Python program?",
          "options": [
            "include math",
            "import math",
            "load math",
            "using math"
          ],
          "answer": 1,
          "explanation": "The import keyword is required in Python to load external modules like math into the program's active namespace."
        },
        {
          "id": "cpit_ch3_q6",
          "num": 6,
          "q": "What does the math.ceil(x) function do?",
          "options": [
            "Rounds x down to its nearest integer and returns that integer.",
            "Rounds x up to its nearest integer and returns that integer.",
            "Returns the absolute value of x.",
            "Returns the square root of x."
          ],
          "answer": 1,
          "explanation": "The ceiling function maps a real number to the smallest integer that is greater than or equal to x (i.e., strictly rounding up)."
        },
        {
          "id": "cpit_ch3_q7",
          "num": 7,
          "q": "What is the output of the function math.floor(-2.1)?",
          "options": [
            "-2",
            "-3",
            "-2.1",
            "3"
          ],
          "answer": 1,
          "explanation": "The floor function returns the largest integer less than or equal to x. For negative numbers, moving \"down\" means becoming more negative (-3)."
        },
        {
          "id": "cpit_ch3_q8",
          "num": 8,
          "q": "When using trigonometric functions in the math module, such as math.sin(x), what unit does x represent by default?",
          "options": [
            "Degrees",
            "Radians",
            "Gradients",
            "Pi"
          ],
          "answer": 1,
          "explanation": "All trigonometric functions in Python's math library (like sin, cos, tan) compute angles strictly in radians, not degrees."
        },
        {
          "id": "cpit_ch3_q9",
          "num": 9,
          "q": "In Python, how are single characters represented?",
          "options": [
            "Using a specific char data type.",
            "As a string with a length of 1.",
            "Using an integer representation only.",
            "As an escape sequence."
          ],
          "answer": 1,
          "explanation": "Python does not possess a distinct char primitive data type; single characters are simply handled as standard strings with a length of exactly 1."
        },
        {
          "id": "cpit_ch3_q10",
          "num": 10,
          "q": "What does the ord(ch) function return?",
          "options": [
            "The length of the character ch.",
            "The character represented by a numeric code.",
            "The ASCII numeric code for the character ch.",
            "A boolean indicating if the character is an English letter."
          ],
          "answer": 2,
          "explanation": "The ord() (ordinal) function converts a single-character string into its corresponding integer ASCII or Unicode numeric code."
        },
        {
          "id": "cpit_ch3_q11",
          "num": 11,
          "q": "If the ASCII code for the lowercase letter 'a' is 97, what does the function chr(98) return?",
          "options": [
            "'a'",
            "'A'",
            "'b'",
            "98"
          ],
          "answer": 2,
          "explanation": "The chr() function converts an integer back to its character equivalent. Since 'a' is 97, the next sequential letter 'b' corresponds to 98."
        },
        {
          "id": "cpit_ch3_q12",
          "num": 12,
          "q": "Which of the following escape sequences is used to represent a newline (linefeed)?",
          "options": [
            "\\t",
            "\\r",
            "\\n",
            "\\b"
          ],
          "answer": 2,
          "explanation": "The \\n escape sequence inserts a newline linefeed, forcing the terminal cursor to move to the beginning of the next physical line."
        },
        {
          "id": "cpit_ch3_q13",
          "num": 13,
          "q": "How can you properly print a literal double quote \" within a string enclosed in double quotes?",
          "options": [
            "Use the escape sequence \\\"",
            "Use the escape sequence \\\\",
            "Use the escape sequence \\q",
            "Double quotes cannot be printed inside double quotes."
          ],
          "answer": 0,
          "explanation": "A backslash escapes the internal double quote (\\\"), preventing it from prematurely terminating the string boundaries."
        },
        {
          "id": "cpit_ch3_q14",
          "num": 14,
          "q": "What will the statement print(\"ABC\\tDEF\") output to the console?",
          "options": [
            "ABC followed by a newline and DEF",
            "ABC followed by a tab and DEF",
            "ABC followed by a backslash and DEF",
            "ABDEF"
          ],
          "answer": 1,
          "explanation": "The \\t escape sequence evaluates as a horizontal tab space. Thus, \"ABC\" and \"DEF\" will be separated by a tab."
        },
        {
          "id": "cpit_ch3_q15",
          "num": 15,
          "q": "To prevent the print function from advancing to the next line after outputting its contents, what special argument must be used?",
          "options": [
            "break=\"\"",
            "newline=False",
            "end=\"\"",
            "stop=\"\""
          ],
          "answer": 2,
          "explanation": "By default, Python's print() function concludes with a newline. Passing the end=\"\" keyword argument terminates the output with an empty string instead."
        },
        {
          "id": "cpit_ch3_q16",
          "num": 16,
          "q": "What is the purpose of the str(value) function in Python?",
          "options": [
            "It reads a string from the console.",
            "It evaluates a string as a mathematical expression.",
            "It converts a numeric value into a string.",
            "It formats a string into right-justified text."
          ],
          "answer": 2,
          "explanation": "The str() function casts numeric or boolean values into their string representations, enabling text-based operations like concatenation."
        },
        {
          "id": "cpit_ch3_q17",
          "num": 17,
          "q": "What happens when the + operator is used with two strings (e.g., \"Welcome \" + \"to Python\")?",
          "options": [
            "It causes a TypeError.",
            "It performs mathematical addition on their string lengths.",
            "It concatenates (joins) the two strings together end-to-end.",
            "It removes all spaces between the strings."
          ],
          "answer": 2,
          "explanation": "When operating on string operands, the + operator serves as a concatenation tool to seamlessly merge the texts together."
        },
        {
          "id": "cpit_ch3_q18",
          "num": 18,
          "q": "Which function should be used to read raw text from the user exactly as a string, without converting it to a numeric format?",
          "options": [
            "eval()",
            "input()",
            "str()",
            "ord()"
          ],
          "answer": 1,
          "explanation": "The input() function pauses execution and safely captures keyboard input directly as raw string data."
        },
        {
          "id": "cpit_ch3_q19",
          "num": 19,
          "q": "If a single line of code becomes too long, which symbol can be placed at the end of the line to tell the Python interpreter that the statement continues on the next line?",
          "options": [
            "\\",
            "/",
            "+",
            "&"
          ],
          "answer": 0,
          "explanation": "The backslash \\ explicitly acts as a line continuation character, instructing the parser to treat the following physical line as part of the current logic."
        },
        {
          "id": "cpit_ch3_q20",
          "num": 20,
          "q": "In the format function format(item, \"10.2f\"), what does the f specify?",
          "options": [
            "Field width",
            "Function",
            "Format",
            "Floating-point conversion code"
          ],
          "answer": 3,
          "explanation": "The letter f signifies a floating-point presentation type, forcing the numeric output to display explicitly as a decimal fraction."
        },
        {
          "id": "cpit_ch3_q21",
          "num": 21,
          "q": "What does the 10 represent in the format specifier \"10.2f\"?",
          "options": [
            "The number of digits required after the decimal point.",
            "The total width of the resulting string, including the decimal point.",
            "The exact value being multiplied by 10.",
            "The number of blank spaces to add before the number."
          ],
          "answer": 1,
          "explanation": "The initial integer (10) defines the total allocated field width for the final string, padding with spaces if the number is shorter."
        },
        {
          "id": "cpit_ch3_q22",
          "num": 22,
          "q": "If the format function is used with the conversion code % (e.g., format(0.53457, \"10.2%\")), what happens to the number?",
          "options": [
            "It is divided by 100 and displayed with a % sign.",
            "It is multiplied by 100 and displayed with a % sign following it.",
            "It returns the remainder of the number divided by 100.",
            "It causes the format function to truncate the decimal point."
          ],
          "answer": 1,
          "explanation": "The percentage specifier % inherently multiplies the numeric value by 100 and automatically appends the '%' character to the string output."
        },
        {
          "id": "cpit_ch3_q23",
          "num": 23,
          "q": "By default, how are numbers justified when formatted within a specified width using the format() function?",
          "options": [
            "Left-justified",
            "Centered",
            "Right-justified",
            "Unjustified"
          ],
          "answer": 2,
          "explanation": "In Python string formatting, all numeric types (integers and floats) align to the right edge of their allocated format boundaries by default."
        },
        {
          "id": "cpit_ch3_q24",
          "num": 24,
          "q": "Which symbol is used in a format specifier to explicitly force an item to be left-justified within its width?",
          "options": [
            ">",
            "^",
            "<",
            "="
          ],
          "answer": 2,
          "explanation": "The less-than bracket < functions as an alignment modifier instructing Python to explicitly left-justify the value."
        },
        {
          "id": "cpit_ch3_q25",
          "num": 25,
          "q": "Which conversion code is used to format an integer in decimal format using the format() function?",
          "options": [
            "i",
            "s",
            "d",
            "f"
          ],
          "answer": 2,
          "explanation": "The d specifier stands for a standard base-10 decimal integer output. Attempting to use d on a float will raise an error."
        },
        {
          "id": "cpit_ch3_q26",
          "num": 26,
          "q": "When formatting strings using the conversion code s, what is the default justification?",
          "options": [
            "Right-justified",
            "Left-justified",
            "Centered",
            "Justified to fit the word length exactly"
          ],
          "answer": 1,
          "explanation": "Unlike numeric types, text strings are implicitly left-justified within a fixed field width by default."
        },
        {
          "id": "cpit_ch3_q27",
          "num": 27,
          "q": "What will the statement print(format(\"Python\", \">20s\")) output?",
          "options": [
            "The string \"Python\" left-justified within a width of 20 characters.",
            "The string \"Python\" right-justified within a width of 20 characters.",
            "The string \"Python\" centered within a width of 20 characters.",
            "A syntax error because strings cannot use the > symbol."
          ],
          "answer": 1,
          "explanation": "The > alignment modifier overrides the default string behavior, forcing the text to right-justify inside the 20-character allocation."
        },
        {
          "id": "cpit_ch3_q28",
          "num": 28,
          "q": "Why might round(2.675, 2) mathematically evaluate and output 2.67 instead of the expected 2.68 in Python?",
          "options": [
            "It is a syntax bug in Python 3.",
            "round() always truncates the decimal part instead of mathematically rounding.",
            "Most decimal fractions cannot be represented exactly as a float internally in computers.",
            "round() completely ignores the precision parameter."
          ],
          "answer": 2,
          "explanation": "Due to binary fractional approximations, 2.675 is stored slightly lower than its exact literal value; thus, banker's rounding rounds it down to 2.67."
        },
        {
          "id": "cpit_ch3_q29",
          "num": 29,
          "q": "Which built-in function returns the absolute value of an integer without converting it to a float?",
          "options": [
            "math.fabs()",
            "abs()",
            "math.floor()",
            "ord()"
          ],
          "answer": 1,
          "explanation": "The core built-in abs() function returns the absolute value while preserving the original integer type, unlike math.fabs() which always returns a float."
        },
        {
          "id": "cpit_ch3_q30",
          "num": 30,
          "q": "What does the \\b escape sequence represent when used inside a Python string?",
          "options": [
            "Backslash",
            "Blank space",
            "Backspace",
            "Binary code"
          ],
          "answer": 2,
          "explanation": "The \\b sequence represents a backspace, moving the output cursor back by one position to overwrite preceding text in the console."
        }
      ]
    },
    {
      "id": "cpit_ch4",
      "code": "CH04",
      "week": "Unit 2",
      "department": "Control Flow",
      "title": "Selections",
      "subtitle": "Booleans, random module, if/elif/else, logical operators, De Morgan's laws, precedence & debugging",
      "tag": "",
      "questions": [
        {
          "id": "cpit_ch4_q1",
          "num": 1,
          "q": "According to the Student Learning Objectives, which types of statements allow you to choose actions based on certain conditions?",
          "options": [
            "Assignment statements",
            "Iteration statements",
            "Selection statements",
            "Import statements"
          ],
          "answer": 2,
          "explanation": "Selection statements (if, elif, else) dictate branching control flow, executing particular code paths conditionally based on boolean logic."
        },
        {
          "id": "cpit_ch4_q2",
          "num": 2,
          "q": "What is a Boolean expression in Python?",
          "options": [
            "An expression that produces a randomized numeric output.",
            "An expression that evaluates strictly to a Boolean value, which is True or False.",
            "An expression used to assign strings to variables.",
            "An expression that truncates floating-point numbers."
          ],
          "answer": 1,
          "explanation": "Boolean expressions rely on logical or relational operators to distill computations into a strict binary True or False resolution."
        },
        {
          "id": "cpit_ch4_q3",
          "num": 3,
          "q": "Which of the following is the correct relational operator for \"equal to\" in Python?",
          "options": [
            "=",
            "==",
            "!=",
            "<="
          ],
          "answer": 1,
          "explanation": "The double equals sign == evaluates equality between two objects, distinguishing it from the single equals sign = used for variable assignment."
        },
        {
          "id": "cpit_ch4_q4",
          "num": 4,
          "q": "What is a common pitfall when attempting to compare two values for equality in Python?",
          "options": [
            "Using the >= operator instead of >.",
            "Confusing the assignment operator = with the equality operator ==.",
            "Comparing a string to a boolean.",
            "Failing to import the boolean module."
          ],
          "answer": 1,
          "explanation": "Beginners frequently insert a single = inside an if conditional check by accident, causing an immediate SyntaxError."
        },
        {
          "id": "cpit_ch4_q5",
          "num": 5,
          "q": "Internally, how does Python represent the Boolean literals True and False when converted to integers?",
          "options": [
            "True is -1, False is 0.",
            "True is 1, False is 0.",
            "True is 1, False is -1.",
            "True is 0, False is 1."
          ],
          "answer": 1,
          "explanation": "The Boolean class is a subclass of the integer class where True carries the underlying numeric value of 1, and False carries the value of 0."
        },
        {
          "id": "cpit_ch4_q6",
          "num": 6,
          "q": "If you use the bool() function to convert a numeric value to a Boolean, which value returns False?",
          "options": [
            "-1",
            "1",
            "0",
            "15"
          ],
          "answer": 2,
          "explanation": "Any non-zero numeric value (positive or negative) computes as truthy; only exactly 0 evaluates to False."
        },
        {
          "id": "cpit_ch4_q7",
          "num": 7,
          "q": "Which function from the random module generates a random integer between a and b, inclusively?",
          "options": [
            "random.randint(a, b)",
            "random.randrange(a, b)",
            "random.random(a, b)",
            "random.int(a, b)"
          ],
          "answer": 0,
          "explanation": "The randint(a, b) function returns a random integer safely including both endpoint boundaries as potential mathematical outcomes."
        },
        {
          "id": "cpit_ch4_q8",
          "num": 8,
          "q": "What is the difference between random.randint(0, 10) and random.randrange(0, 10)?",
          "options": [
            "randint generates floats, while randrange generates integers.",
            "randint includes 10 as a possible outcome, while randrange excludes 10.",
            "randrange includes 10 as a possible outcome, while randint excludes 10.",
            "There is no difference; both perfectly mirror each other's output range."
          ],
          "answer": 1,
          "explanation": "randrange(a, b) behaves identically to the range() function by strictly excluding the upper limit boundary from the potential results."
        },
        {
          "id": "cpit_ch4_q9",
          "num": 9,
          "q": "The random.random() function generates a random float within which range?",
          "options": [
            "1.0 <= r < 10.0",
            "0.0 <= r <= 1.0",
            "0.0 <= r < 1.0",
            "-1.0 < r < 1.0"
          ],
          "answer": 2,
          "explanation": "random() yields a floating-point number in the half-open interval [0.0, 1.0), meaning 0.0 is possible but 1.0 is strictly omitted."
        },
        {
          "id": "cpit_ch4_q10",
          "num": 10,
          "q": "How can you mathematically scale the random.random() function to generate a random float number strictly between a and b?",
          "options": [
            "number = a * random.random() * b",
            "number = a + (random.random() * (b - a))",
            "number = (a + b) * random.random()",
            "number = random.random(a, b)"
          ],
          "answer": 1,
          "explanation": "Multiplying by (b - a) expands the magnitude of the range, and adding a elevates the starting point up to the desired floor."
        },
        {
          "id": "cpit_ch4_q11",
          "num": 11,
          "q": "In a program flowchart, which shape is used to denote a Boolean condition or decision?",
          "options": [
            "Oval",
            "Rectangle",
            "Diamond",
            "Parallelogram"
          ],
          "answer": 2,
          "explanation": "Diamonds represent binary decision branches in standard flowchart architecture, allowing the logic to split."
        },
        {
          "id": "cpit_ch4_q12",
          "num": 12,
          "q": "In a one-way if statement, when are the statements inside the if block executed?",
          "options": [
            "Only when the boolean expression evaluates to False.",
            "Regardless of the boolean expression's outcome.",
            "If and only if the boolean expression evaluates to True.",
            "Whenever the program successfully compiles."
          ],
          "answer": 2,
          "explanation": "Conditional control ensures execution happens exclusively if the attached boolean statement evaluates positively to True."
        },
        {
          "id": "cpit_ch4_q13",
          "num": 13,
          "q": "How does Python identify which statements belong inside an if block?",
          "options": [
            "By using opening and closing curly braces {}.",
            "By indenting the statements after the if statement using the same number of spaces.",
            "By placing a semicolon at the end of the if statement.",
            "By wrapping the statements in parentheses."
          ],
          "answer": 1,
          "explanation": "Python completely bypasses bracket syntax, mandating whitespace indentation to clearly group code execution blocks."
        },
        {
          "id": "cpit_ch4_q14",
          "num": 14,
          "q": "What happens if the condition in a one-way if statement evaluates to False?",
          "options": [
            "The program crashes with a SyntaxError.",
            "The statements inside the if block are executed anyway.",
            "Nothing is done, and the program skips the if block.",
            "An else block is automatically generated."
          ],
          "answer": 2,
          "explanation": "Lacking an else alternative, a False evaluation causes the interpreter to silently bypass the block and continue downward."
        },
        {
          "id": "cpit_ch4_q15",
          "num": 15,
          "q": "What type of selection statement should be used if you want to take one action when a condition is True, and an alternative action when the condition is False?",
          "options": [
            "One-way if statement",
            "Nested if statement",
            "Two-way if-else statement",
            "Conditional expression"
          ],
          "answer": 2,
          "explanation": "An if-else statement is specifically tailored for mutual exclusivity, guaranteeing precisely one code path executes."
        },
        {
          "id": "cpit_ch4_q16",
          "num": 16,
          "q": "Which statement allows you to cleanly implement multiple alternatives without deep indentation?",
          "options": [
            "if-else",
            "Nested if statements",
            "Multi-way if-elif-else statement",
            "Sequential if statements"
          ],
          "answer": 2,
          "explanation": "elif handles sequential condition checking linearly, avoiding the confusing deep right-shifting common in nested statements."
        },
        {
          "id": "cpit_ch4_q17",
          "num": 17,
          "q": "In a multi-way if-elif-else statement, when is an elif condition evaluated by Python?",
          "options": [
            "It is evaluated concurrently with all other conditions.",
            "It is tested only when all the conditions that come before it evaluate to False.",
            "It is tested regardless of the previous conditions.",
            "It is tested only after the else block executes."
          ],
          "answer": 1,
          "explanation": "Evaluation flows linearly top-to-bottom; an elif branch is tested if and only if all preceding conditions failed."
        },
        {
          "id": "cpit_ch4_q18",
          "num": 18,
          "q": "What is the most common error that programmers make when writing selection statements in Python?",
          "options": [
            "Using too many elif clauses.",
            "Forgetting to import the math module.",
            "Incorrect indentation, causing statements to fall outside their intended blocks.",
            "Using capital letters in variable names."
          ],
          "answer": 2,
          "explanation": "Because structure is strictly dictated by spacing, unintended indentation shifts accidentally exclude or include code in conditional blocks."
        },
        {
          "id": "cpit_ch4_q19",
          "num": 19,
          "q": "Why is it considered a common pitfall to use the == operator to test the equality of floating-point values?",
          "options": [
            "Python does not support the == operator for numeric data.",
            "The == operator rounds both numbers up automatically.",
            "Floating-point calculations are approximated, and exact equality tests may fail due to precision issues.",
            "Comparing floats causes a memory overflow error."
          ],
          "answer": 2,
          "explanation": "Binary fractional imprecision guarantees that slight rounding artifacts will often cause direct equivalence (==) tests to fail unexpectedly."
        },
        {
          "id": "cpit_ch4_q20",
          "num": 20,
          "q": "To avoid duplicating identical code inside both the if and else blocks, a programmer should:",
          "options": [
            "Delete the else block entirely.",
            "Move the duplicated code outside and after the selection structure.",
            "Duplicate the code three times for safety.",
            "Use a while loop instead."
          ],
          "answer": 1,
          "explanation": "Adhering to DRY (Don't Repeat Yourself) principles, universal logic unaffected by a conditional check belongs completely outside of the branching logic."
        },
        {
          "id": "cpit_ch4_q21",
          "num": 21,
          "q": "In the context of Computing BMI, if a program calculates a numeric BMI, which selection structure is best suited to map that number to multiple health categories?",
          "options": [
            "Nested if statements",
            "A chained if-elif-else statement",
            "A single one-way if statement",
            "An eval() function"
          ],
          "answer": 1,
          "explanation": "A continuous scale is efficiently mapped into discrete, mutually exclusive categorical buckets using an if-elif-else chain."
        },
        {
          "id": "cpit_ch4_q22",
          "num": 22,
          "q": "Which logical operator requires BOTH operands to be True in order for the entire expression to evaluate to True?",
          "options": [
            "or",
            "not",
            "and",
            "=="
          ],
          "answer": 2,
          "explanation": "The and operator enforces strict conjunction logic, rendering the entire expression False if even a single operand fails."
        },
        {
          "id": "cpit_ch4_q23",
          "num": 23,
          "q": "Which logical operator requires AT LEAST ONE operand to be True for the entire expression to evaluate to True?",
          "options": [
            "and",
            "or",
            "not",
            "!="
          ],
          "answer": 1,
          "explanation": "The or operator applies disjunction logic, satisfying the condition completely so long as any singular operand evaluates positively."
        },
        {
          "id": "cpit_ch4_q24",
          "num": 24,
          "q": "How does Python use short-circuit evaluation to improve the performance of the and operator?",
          "options": [
            "It skips the left operand and evaluates only the right operand.",
            "If the left operand is True, it skips evaluating the right operand.",
            "If the left operand is False, it immediately evaluates the expression as False and skips evaluating the right operand.",
            "It converts all booleans to integers to speed up calculation."
          ],
          "answer": 2,
          "explanation": "Recognizing that an and conjunction cannot succeed if the first variable fails, Python immediately bypasses executing the right side entirely."
        },
        {
          "id": "cpit_ch4_q25",
          "num": 25,
          "q": "How does Python use short-circuit evaluation for the or operator?",
          "options": [
            "If the left operand is False, it skips evaluating the right operand.",
            "If the left operand is True, it immediately evaluates the expression as True and skips evaluating the right operand.",
            "It automatically negates both operands.",
            "It delays evaluation until the end of the program."
          ],
          "answer": 1,
          "explanation": "Once the left condition of an or statement establishes a True baseline, overall success is guaranteed, negating the need to evaluate further."
        },
        {
          "id": "cpit_ch4_q26",
          "num": 26,
          "q": "According to De Morgan's law, the expression not (condition1 and condition2) is logically equivalent to which of the following?",
          "options": [
            "not condition1 and not condition2",
            "not condition1 or condition2",
            "not condition1 or not condition2",
            "condition1 or condition2"
          ],
          "answer": 2,
          "explanation": "Negating an AND statement distributes the negation and mathematically flips the inner operator into an OR statement."
        },
        {
          "id": "cpit_ch4_q27",
          "num": 27,
          "q": "According to De Morgan's law, the expression not (condition1 or condition2) is logically equivalent to:",
          "options": [
            "not condition1 and not condition2",
            "not condition1 or not condition2",
            "condition1 and condition2",
            "condition1 or not condition2"
          ],
          "answer": 0,
          "explanation": "Conversely, negating an OR statement distributes the negation and flips the inner operator into an AND statement."
        },
        {
          "id": "cpit_ch4_q28",
          "num": 28,
          "q": "Which of the following compound Boolean expressions correctly determines if a given year is a leap year?",
          "options": [
            "isLeapYear = (year % 4 == 0 and year % 100 == 0) or (year % 400 != 0)",
            "isLeapYear = (year % 4 == 0 or year % 100 != 0) and (year % 400 == 0)",
            "isLeapYear = (year / 4 == 0 and year / 100 != 0) or (year / 400 == 0)",
            "isLeapYear = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)"
          ],
          "answer": 3,
          "explanation": "Leap years must be divisible by 4, completely skipping century years unless those century years are simultaneously divisible by 400."
        },
        {
          "id": "cpit_ch4_q29",
          "num": 29,
          "q": "A conditional expression allows you to evaluate an expression based on a condition cleanly in one line. What is the correct syntax for a conditional expression?",
          "options": [
            "if boolean-expression: expression1 else: expression2",
            "expression1 if boolean-expression else expression2",
            "boolean-expression? expression1: expression2",
            "expression1 else expression2 if boolean-expression"
          ],
          "answer": 1,
          "explanation": "Python incorporates ternary logic via concise inline syntax: value_if_true if condition else value_if_false."
        },
        {
          "id": "cpit_ch4_q30",
          "num": 30,
          "q": "In the conditional expression y = 1 if x > 0 else -1, what value does y hold if x is -5?",
          "options": [
            "1",
            "0",
            "-1",
            "-5"
          ],
          "answer": 2,
          "explanation": "The condition tests if -5 > 0. Since it evaluates to False, the expression falls back to the alternative else value, returning -1."
        },
        {
          "id": "cpit_ch4_q31",
          "num": 31,
          "q": "Operator precedence determines the order in which Python evaluates operators in an expression without parentheses. Which of the following operations has the highest precedence?",
          "options": [
            "Multiplication (*)",
            "Logical negation (not)",
            "Exponentiation (**)",
            "Addition (+)"
          ],
          "answer": 2,
          "explanation": "Exponentiation (**) commands supremacy over standard mathematical and logical operators in the hierarchy of execution precedence."
        },
        {
          "id": "cpit_ch4_q32",
          "num": 32,
          "q": "Among the logical operators, what is their order of precedence from highest to lowest?",
          "options": [
            "and, or, not",
            "not, and, or",
            "or, and, not",
            "not, or, and"
          ],
          "answer": 1,
          "explanation": "Python processes boolean logic by resolving negations (not), moving to conjunctions (and), and finishing with disjunctions (or)."
        },
        {
          "id": "cpit_ch4_q33",
          "num": 33,
          "q": "If operators with the exact same precedence are next to each other in an expression, what determines their order of evaluation?",
          "options": [
            "Alphabetical order",
            "Randomization",
            "Operator associativity",
            "Short-circuit rules"
          ],
          "answer": 2,
          "explanation": "When dealing with equivalent precedence limits, operator associativity rules dictate the directional sequence of operations."
        },
        {
          "id": "cpit_ch4_q34",
          "num": 34,
          "q": "All binary operators in Python, such as addition and subtraction, are left-associative EXCEPT for which types of operators, which evaluate right-to-left?",
          "options": [
            "Relational operators (<, >)",
            "Assignment operators (=, +=) and exponentiation (**)",
            "Logical operators (and, or)",
            "Integer division (//) and modulo (%)"
          ],
          "answer": 1,
          "explanation": "Exponentiation and standard value assignment naturally resolve starting from the right side of the expression."
        },
        {
          "id": "cpit_ch4_q35",
          "num": 35,
          "q": "Logic errors that cause a program to produce unintended or incorrect output are commonly referred to as:",
          "options": [
            "Syntax errors",
            "Runtime errors",
            "Bugs",
            "Exceptions"
          ],
          "answer": 2,
          "explanation": "A bug refers to a flawed logical configuration that circumvents error-handling bounds but delivers unintentionally wrong behaviors."
        },
        {
          "id": "cpit_ch4_q36",
          "num": 36,
          "q": "Hand-tracing a program and inserting print statements are valid debugging methods, but what is considered the best and most efficient solution for debugging large, complex programs?",
          "options": [
            "Using a built-in integrated debugger utility in an IDE like PyCharm.",
            "Re-installing the Python interpreter.",
            "Adding more nested if statements.",
            "Removing all comments from the code."
          ],
          "answer": 0,
          "explanation": "IDE debuggers provide stepping commands, breakpoint tracking, and memory insights critical for isolating deep systemic faults in massive codebases."
        },
        {
          "id": "cpit_ch4_q37",
          "num": 37,
          "q": "A debugger utility facilitates the debugging process by allowing the programmer to do all of the following EXCEPT:",
          "options": [
            "Execute a single statement at a time.",
            "Automatically write new logical algorithms to fix the code.",
            "Set breakpoints to pause execution.",
            "Display and actively watch variable values change."
          ],
          "answer": 1,
          "explanation": "Debuggers are passive diagnostic instruments; they trace memory paths but lack the capability to autonomously generate logic to fix human errors."
        }
      ]
    },
    {
      "id": "cpit_ch5",
      "code": "CH05",
      "week": "Unit 3",
      "department": "Core Logic",
      "title": "Loops",
      "subtitle": "while vs. for loops, range(), sentinels, nested loops, numerical precision, break & continue",
      "tag": "",
      "questions": [
        {
          "id": "cpit_ch5_q1",
          "num": 1,
          "q": "What is the primary purpose of a loop construct in Python programming?",
          "options": [
            "To evaluate a single Boolean comparison once and exit.",
            "To control the repeated execution of a block of statements.",
            "To convert floating-point numbers into exact integers.",
            "To define permanent constants that cannot be modified."
          ],
          "answer": 1,
          "explanation": "A loop construct automates repetition by repeatedly executing a block of statements as long as a condition holds or across a sequence."
        },
        {
          "id": "cpit_ch5_q2",
          "num": 2,
          "q": "Python provides two types of loop statements. How do while loops and for loops differ in how they are controlled?",
          "options": [
            "A while loop is count-controlled, whereas a for loop is condition-controlled.",
            "A while loop is condition-controlled, whereas a for loop is count-controlled.",
            "Both while and for loops are strictly count-controlled.",
            "Both while and for loops require importing the math module to run."
          ],
          "answer": 1,
          "explanation": "A while loop is condition-controlled (runs while a Boolean condition stays True), whereas a for loop is count-controlled (iterates across a known sequence or range)."
        },
        {
          "id": "cpit_ch5_q3",
          "num": 3,
          "q": "In loop terminology, what is a one-time execution of the loop body called?",
          "options": [
            "A sentinel",
            "An associativity",
            "An iteration",
            "A sequence"
          ],
          "answer": 2,
          "explanation": "Each single pass through the statements inside a loop body is formally called an iteration."
        },
        {
          "id": "cpit_ch5_q4",
          "num": 4,
          "q": "In a while loop, what happens when the loop-continuation-condition evaluates to False?",
          "options": [
            "The loop body executes one final time before stopping.",
            "The entire loop terminates, and program control moves to the next statement after the loop.",
            "The loop resets the control variable back to zero.",
            "Python raises a SyntaxError."
          ],
          "answer": 1,
          "explanation": "Once a while loop's continuation condition evaluates to False, the loop exits immediately and control moves to the first statement after the loop."
        },
        {
          "id": "cpit_ch5_q5",
          "num": 5,
          "q": "What is the output of the following while loop?\nsum = 0\ni = 1\nwhile i < 10:\n    sum = sum + i\n    i = i + 1\nprint(\"sum is\", sum)",
          "options": [
            "sum is 55",
            "sum is 45",
            "sum is 36",
            "sum is 10"
          ],
          "answer": 1,
          "explanation": "i runs through 1, 2, 3, 4, 5, 6, 7, 8, and 9 (stopping when i reaches 10); 1+2+3+4+5+6+7+8+9 = 45, so it prints 'sum is 45'."
        },
        {
          "id": "cpit_ch5_q6",
          "num": 6,
          "q": "In the following code snippet, why does the program result in an infinite loop?\nsum = 0\ni = 1\nwhile i < 10:\n    sum = sum + i\ni = i + 1\nprint(\"sum is\", sum)",
          "options": [
            "The variable sum is initialized to 0 instead of 1.",
            "The < operator cannot be used in a while condition.",
            "The update statement i = i + 1 is not indented inside the loop body, so i always remains 1.",
            "The print statement is placed outside the loop."
          ],
          "answer": 2,
          "explanation": "Because i = i + 1 is not indented inside the while block, i stays permanently at 1, so i < 10 remains True forever."
        },
        {
          "id": "cpit_ch5_q7",
          "num": 7,
          "q": "If you accidentally create and run an infinite loop in PyCharm, how can you manually terminate the program's execution?",
          "options": [
            "Press the Enter key repeatedly in the console.",
            "Click the small red stop square icon in the bottom-left corner of the Run window.",
            "Type break directly into the output terminal.",
            "Wait 10 seconds for Python to automatically skip the loop."
          ],
          "answer": 1,
          "explanation": "In PyCharm, clicking the red square Stop button in the Run tool window forcefully interrupts and terminates an infinite loop."
        },
        {
          "id": "cpit_ch5_q8",
          "num": 8,
          "q": "A programmer initializes count = 0 and writes while count <= 100: to print a message 100 times, resulting in the message being printed 101 times. What is this common mistake called?",
          "options": [
            "An underflow error",
            "A syntax error",
            "An off-by-one error",
            "A sentinel error"
          ],
          "answer": 2,
          "explanation": "Using <= 100 starting from count = 0 executes 101 iterations (0 through 100) instead of 100—a textbook off-by-one error."
        },
        {
          "id": "cpit_ch5_q9",
          "num": 9,
          "q": "According to the recommended Loop Design Strategies in Section 5.2, what is the correct sequence of three steps for coding a loop?",
          "options": [
            "Code the condition first, write the print statements, and then remove indentation.",
            "Identify the statements to be repeated, wrap them in a while True: loop, and then code the loop-continuation-condition and control statements.",
            "Write a for loop first, convert it to a while loop, and then add break.",
            "Initialize a sentinel value, import random, and execute the loop once."
          ],
          "answer": 1,
          "explanation": "Good loop design starts by identifying the statements to repeat, wrapping them in while True:, and then refining the continuation condition and control updates."
        },
        {
          "id": "cpit_ch5_q10",
          "num": 10,
          "q": "What does \"coding incrementally\" mean when developing a program with loops (such as the Guessing Game)?",
          "options": [
            "Writing the nested loops before writing the outer loop.",
            "Writing the program logic for a single iteration without the loop structure first, and then wrapping it inside a loop.",
            "Incrementing all variables by 2 instead of 1 during testing.",
            "Using eval() on every line of code before running the script."
          ],
          "answer": 1,
          "explanation": "Coding incrementally means building and verifying the logic for a single pass first before wrapping it inside a loop."
        },
        {
          "id": "cpit_ch5_q11",
          "num": 11,
          "q": "In the Guessing Game (where the secret number is between 0 and 100 inclusive), why is 50 considered the optimal first guess?",
          "options": [
            "Because random.randint(0, 100) generates 50 most frequently.",
            "Because whether the guess is too high or too low, half of the remaining possible numbers are eliminated from consideration.",
            "Because 50 acts as the sentinel value to exit the loop immediately.",
            "Because numbers above 50 cause an overflow error."
          ],
          "answer": 1,
          "explanation": "Guessing the midpoint (50) applies binary search thinking: whether too high or too low, each feedback eliminates half of the remaining candidates."
        },
        {
          "id": "cpit_ch5_q12",
          "num": 12,
          "q": "In GuessNumber.py, why is guess initialized to -1 before the loop while guess != number: rather than 0?",
          "options": [
            "Initializing guess to 0 causes a NameError.",
            "Because number is generated between 0 and 100, initializing guess to 0 gives a 1/101 (0.99%) chance that number is 0 and the loop body will never execute.",
            "Python while loops require all control variables to start as negative integers.",
            "Initializing guess to 0 converts number into a float."
          ],
          "answer": 1,
          "explanation": "Because random.randint(0, 100) can produce 0 (1/101 chance), initializing guess = 0 risks matching the secret number immediately and skipping the loop entirely."
        },
        {
          "id": "cpit_ch5_q13",
          "num": 13,
          "q": "Which loop control technique prompts the user at the end of each iteration (e.g., entering 'Y' to continue or 'N' to quit) to decide whether to repeat the loop body?",
          "options": [
            "Counter-controlled loop",
            "Sentinel-controlled loop",
            "Controlling a loop with user confirmation",
            "Nested for loop"
          ],
          "answer": 2,
          "explanation": "Asking the user after each iteration (e.g., 'Y' to continue or 'N' to stop) controls repetition through user confirmation."
        },
        {
          "id": "cpit_ch5_q14",
          "num": 14,
          "q": "What is a sentinel value in the context of loop design?",
          "options": [
            "The initial starting value of a for loop counter.",
            "A special input value that signifies the end of user input when the number of repetitions is not predetermined.",
            "A built-in constant in the math module.",
            "The total number of iterations executed by an infinite loop."
          ],
          "answer": 1,
          "explanation": "A sentinel value is a special designated input (such as 0 or -1) that signals the end of data entry when the total count is unknown beforehand."
        },
        {
          "id": "cpit_ch5_q15",
          "num": 15,
          "q": "In SentinelValue.py, where 0 is the sentinel value to stop summing user inputs, what happens if the very first number entered by the user is 0?",
          "options": [
            "The loop executes once and asks for a second number.",
            "The program crashes with a runtime error.",
            "The loop body never executes, and the displayed sum is 0.",
            "0 is added to the sum, and the loop continues until -1 is entered."
          ],
          "answer": 2,
          "explanation": "Because while data != 0 is checked before entering the loop body, entering 0 first skips the loop entirely and prints sum = 0."
        },
        {
          "id": "cpit_ch5_q16",
          "num": 16,
          "q": "Why should you avoid using floating-point values for equality checking in a loop-continuation-condition (such as while item != 0: where item decreases by 0.1)?",
          "options": [
            "Floating-point numbers cannot be decremented using -=.",
            "Because floating-point arithmetic is approximated, item may never equal 0 exactly, causing an infinite loop.",
            "Python automatically rounds 0.1 to 0 on the first iteration.",
            "The != operator only works with strings and booleans."
          ],
          "answer": 1,
          "explanation": "Floating-point binary approximation means subtracting 0.1 repeatedly may yield 0.0000000000000001 instead of exact 0, causing item != 0 to loop infinitely."
        },
        {
          "id": "cpit_ch5_q17",
          "num": 17,
          "q": "Consider the following code from Check Point #1. Is count < 100 always True, always False, or sometimes True/sometimes False at Point A, Point B, and Point C?\ncount = 0\nwhile count < 100:\n    # Point A\n    print(\"Programming is fun!\")\n    count += 1\n    # Point B\n# Point C",
          "options": [
            "Point A: always True; Point B: always True; Point C: always False",
            "Point A: always True; Point B: sometimes False (only once); Point C: always False",
            "Point A: sometimes False; Point B: always False; Point C: always True",
            "Point A: always False; Point B: sometimes True; Point C: always True"
          ],
          "answer": 1,
          "explanation": "At Point A (top of loop), count < 100 is always True; at Point B (after count += 1), it is True 99 times and False once (when count hits 100); at Point C (after exit), it is always False."
        },
        {
          "id": "cpit_ch5_q18",
          "num": 18,
          "q": "Suppose the user enters 2, 3, 4, 5, and 0 (one per line) when running the following code from Check Point #4. What is the output?\nnumber = eval(input(\"Enter an integer: \"))\nmax = number\nwhile number != 0:\n    number = eval(input(\"Enter an integer: \"))\n    if number > max:\n        max = number\nprint(\"max is\", max)\nprint(\"number\", number)",
          "options": [
            "max is 5 and number 5",
            "max is 0 and number 0",
            "max is 5 and number 0",
            "max is 2 and number 0"
          ],
          "answer": 2,
          "explanation": "The loop updates max to 2, 3, 4, then 5; entering 0 terminates the loop, leaving max = 5 and number = 0."
        },
        {
          "id": "cpit_ch5_q19",
          "num": 19,
          "q": "What is the general syntax of a for loop in Python?",
          "options": [
            "for (i = 0; i < n; i++):",
            "for var in sequence:",
            "for condition == True:",
            "for var to sequence:"
          ],
          "answer": 1,
          "explanation": "Python's for loop iterates directly over items of a sequence using the syntax: for var in sequence:."
        },
        {
          "id": "cpit_ch5_q20",
          "num": 20,
          "q": "In the function range(start, stop, step), what are the default values for start and step if they are omitted, and is stop inclusive or exclusive?",
          "options": [
            "start defaults to 1, step defaults to 1, and stop is inclusive.",
            "start defaults to 0, step defaults to 1, and stop is exclusive.",
            "start defaults to 0, step defaults to 0, and stop is exclusive.",
            "start defaults to 1, step defaults to -1, and stop is inclusive."
          ],
          "answer": 1,
          "explanation": "In range(start, stop, step), start defaults to 0, step defaults to 1, and stop is strictly exclusive (stops before reaching stop)."
        },
        {
          "id": "cpit_ch5_q21",
          "num": 21,
          "q": "Which sequence of numbers is generated by range(3, 9, 2)?",
          "options": [
            "3, 5, 7, 9",
            "3, 4, 5, 6, 7, 8",
            "3, 5, 7",
            "2, 4, 6, 8"
          ],
          "answer": 2,
          "explanation": "range(3, 9, 2) starts at 3 and increments by 2 while strictly less than 9, producing 3, 5, 7."
        },
        {
          "id": "cpit_ch5_q22",
          "num": 22,
          "q": "How does range(5, 1, -1) behave when executed in a for loop?",
          "options": [
            "It produces an empty sequence because 5 is greater than 1.",
            "It counts backward and produces 5, 4, 3, 2.",
            "It counts backward and produces 5, 4, 3, 2, 1.",
            "It raises a ValueError because negative step values are not allowed."
          ],
          "answer": 1,
          "explanation": "With a negative step of -1, range(5, 1, -1) counts down from 5 and stops before 1, producing 5, 4, 3, 2."
        },
        {
          "id": "cpit_ch5_q23",
          "num": 23,
          "q": "What happens if you pass a floating-point number to the range() function, such as for v in range(6.5):?",
          "options": [
            "Python truncates 6.5 to 6 and runs 6 times.",
            "Python rounds 6.5 to 7 and runs 7 times.",
            "Python raises a TypeError: 'float' object cannot be interpreted as an integer.",
            "The loop runs infinitely."
          ],
          "answer": 2,
          "explanation": "range() accepts only integer arguments; passing a float like 6.5 raises a TypeError."
        },
        {
          "id": "cpit_ch5_q24",
          "num": 24,
          "q": "What sequence is produced by range(2, -3)?",
          "options": [
            "[2, 1, 0, -1, -2]",
            "[2, 1, 0, -1, -2, -3]",
            "[] (an empty sequence)",
            "[-3, -2, -1, 0, 1]"
          ],
          "answer": 2,
          "explanation": "Because step defaults to +1 and start (2) is already greater than stop (-3), range(2, -3) yields an empty sequence []."
        },
        {
          "id": "cpit_ch5_q25",
          "num": 25,
          "q": "Suppose the input is 2, 3, 4, 5, 0 (one per line) for the following code from Check Point #5. What is printed at the end?\nnumber = 0\nsum = 0\nfor count in range(5):\n    number = eval(input(\"Enter an integer: \"))\n    sum += number\nprint(\"sum is\", sum)\nprint(\"count is\", count)",
          "options": [
            "sum is 14 and count is 5",
            "sum is 14 and count is 4",
            "sum is 15 and count is 5",
            "sum is 9 and count is 4"
          ],
          "answer": 1,
          "explanation": "The loop sums 2+3+4+5+0 = 14 across range(5) = [0, 1, 2, 3, 4], so the final value of count is 4."
        },
        {
          "id": "cpit_ch5_q26",
          "num": 26,
          "q": "Which statement is true regarding converting between for loops and while loops?",
          "options": [
            "Any while loop can be converted to a for loop, but for loops cannot be converted to while loops.",
            "Any for loop can be converted into a while loop, but non-counter-controlled while loops cannot always be converted into for loops.",
            "Neither loop type can be converted into the other.",
            "Both loop types can always be converted into each other without exception."
          ],
          "answer": 1,
          "explanation": "Every count-controlled for loop can be rewritten as an equivalent while loop, but sentinel or event-driven while loops cannot always be written as simple for loops."
        },
        {
          "id": "cpit_ch5_q27",
          "num": 27,
          "q": "What is a major advantage of using a for loop instead of a while loop for counter-controlled repetition?",
          "options": [
            "A for loop can iterate over floating-point ranges automatically.",
            "The number of repetitions is specified explicitly in advance, and it prevents the common mistake of forgetting to update the loop-control variable.",
            "A for loop executes faster because it skips checking conditions.",
            "A for loop does not require indentation for its loop body."
          ],
          "answer": 1,
          "explanation": "A for loop explicitly states the repetition sequence upfront and automatically advances the loop variable, eliminating forgotten-update infinite loops."
        },
        {
          "id": "cpit_ch5_q28",
          "num": 28,
          "q": "How many times does the loop body execute in the following code segment from Check Point #9?\ncount = 5\nwhile count < n:\n    count += 3",
          "options": [
            "n - 5 times",
            "n // 3 times",
            "The ceiling of (n - 5) / 3 times",
            "n times"
          ],
          "answer": 2,
          "explanation": "Starting at 5 and stepping by 3 while count < n executes ceil((n - 5) / 3) times (for n > 5)."
        },
        {
          "id": "cpit_ch5_q29",
          "num": 29,
          "q": "In nested loops, what happens to the inner loop each time the outer loop repeats an iteration?",
          "options": [
            "The inner loop continues from where it stopped in the previous outer iteration.",
            "The inner loop is skipped after the first outer iteration.",
            "The inner loop is reentered and started anew from its initial state.",
            "The inner loop executes in parallel with the outer loop."
          ],
          "answer": 2,
          "explanation": "On every new pass of the outer loop, the inner loop resets and runs completely from its initial state."
        },
        {
          "id": "cpit_ch5_q30",
          "num": 30,
          "q": "What is the exact output of the following nested loop?\nfor i in range(1, 4):\n    j = 0\n    while j < i:\n        print(j, end = \" \")\n        j += 1\n    print()\nprint(\"Done\")",
          "options": [
            "0\n0 1\n0 1 2\nDone",
            "0 1\n0 1 2\n0 1 2 3\nDone",
            "1\n1 2\n1 2 3\nDone",
            "0 0 1 0 1 2 Done"
          ],
          "answer": 0,
          "explanation": "For i = 1 it prints '0'; for i = 2 it prints '0 1'; for i = 3 it prints '0 1 2'; after the outer loop finishes it prints 'Done'."
        },
        {
          "id": "cpit_ch5_q31",
          "num": 31,
          "q": "Why does the lecture warn against deeply nested loops, such as three nested loops each running range(1000)?",
          "options": [
            "Python only supports a maximum of two nested loops.",
            "The inner action will execute 1,000,000,000 times, which can take an extremely long time (over 277 hours at 1 millisecond per action).",
            "Three-level nested loops cause a SyntaxError.",
            "The inner variables overwrite the outer variables automatically."
          ],
          "answer": 1,
          "explanation": "Three nested loops of 1,000 iterations each run 1000 × 1000 × 1000 = 1,000,000,000 inner steps, taking hundreds of hours at 1 ms per step."
        },
        {
          "id": "cpit_ch5_q32",
          "num": 32,
          "q": "How many times is the print(i * j) statement executed in the following code from Check Point #10?\nfor i in range(10):\n    for j in range(i):\n        print(i * j)",
          "options": [
            "100 times",
            "90 times",
            "45 times",
            "55 times"
          ],
          "answer": 2,
          "explanation": "For i = 0..9, the inner loop runs 0+1+2+3+4+5+6+7+8+9 = 45 times."
        },
        {
          "id": "cpit_ch5_q33",
          "num": 33,
          "q": "What is the first line printed by the following nested loop from Check Point #13?\ni = 5\nwhile i >= 1:\n    num = 1\n    for j in range(1, i + 1):\n        print(num, end = \"xxx\")\n        num *= 2\n    print()\n    i -= 1",
          "options": [
            "2xxx4xxx8xxx16xxx32xxx",
            "1xxx2xxx4xxx8xxx16xxx",
            "1xxx3xxx5xxx7xxx9xxx",
            "1xxx2xxx3xxx4xxx5xxx"
          ],
          "answer": 1,
          "explanation": "On the first outer pass (i = 5), j runs 5 times starting at num = 1 and doubling each step: 1xxx2xxx4xxx8xxx16xxx."
        },
        {
          "id": "cpit_ch5_q34",
          "num": 34,
          "q": "In TestSum.py, summing 0.01 + 0.02 + ... + 1.0 using while i <= 1.0: (incrementing i by 0.01) displays 49.50000000000003 instead of the true sum 50.5. Why does this happen?",
          "options": [
            "Because 0.01 is treated as an integer 0.",
            "Because floating-point numbers are stored by approximation, i becomes slightly larger than 1.0 on the final step and 1.0 is not added.",
            "Because the += operator truncates decimal places.",
            "Because while loops cannot use <= with floats."
          ],
          "answer": 1,
          "explanation": "Tiny binary floating-point rounding accumulates so i becomes ~1.0000000000000007 (> 1.0) on the final step, causing 1.0 to be skipped."
        },
        {
          "id": "cpit_ch5_q35",
          "num": 35,
          "q": "What is the recommended technique in Section 5.5 for minimizing numerical errors when summing a floating-point series like 0.01 + 0.02 + ... + 1.0?",
          "options": [
            "Use == instead of <= in the loop condition.",
            "Use an integer counter variable (e.g., for count in range(100): or while count < 100:) to control the number of loop iterations.",
            "Wrap the while condition inside eval().",
            "Use math.ceil() on i during every iteration."
          ],
          "answer": 1,
          "explanation": "Driving the loop with an exact integer counter (such as range(100)) eliminates floating-point boundary drift in the loop condition."
        },
        {
          "id": "cpit_ch5_q36",
          "num": 36,
          "q": "In Program 7 (FindDivisors.py), which condition is checked inside for divisor in range(1, number + 1): to determine if divisor is a divisor of number?",
          "options": [
            "if number / divisor == 0:",
            "if number // divisor == 1:",
            "if number % divisor == 0:",
            "if divisor % number == 0:"
          ],
          "answer": 2,
          "explanation": "A number is evenly divisible by divisor whenever the remainder is zero: number % divisor == 0."
        },
        {
          "id": "cpit_ch5_q37",
          "num": 37,
          "q": "According to the percentage calculation slide in Section 5.6, which formula correctly increases a number by x percent (x%)?",
          "options": [
            "number * ((100 - x) / 100)",
            "number * ((100 + x) / 100)",
            "number + (x / 100)",
            "number / ((100 + x) / 100)"
          ],
          "answer": 1,
          "explanation": "Increasing a value by x% multiplies it by (100 + x) / 100 (e.g., +7% multiplies by 1.07)."
        },
        {
          "id": "cpit_ch5_q38",
          "num": 38,
          "q": "In Program 8 (FutureTuition.py), if university tuition starts at $10,000 and increases by 7% every year (tuition = tuition * 1.07), how many years does it take until tuition reaches at least $20,000?",
          "options": [
            "7 years",
            "10 years",
            "11 years",
            "14 years"
          ],
          "answer": 2,
          "explanation": "Compounding $10,000 by 1.07 each year yields $19,671.51 at year 10 and $21,048.52 at year 11, so it takes 11 years to reach at least $20,000."
        },
        {
          "id": "cpit_ch5_q39",
          "num": 39,
          "q": "What does the break keyword do when executed inside a loop?",
          "options": [
            "It skips only the current iteration and jumps to the next iteration.",
            "It immediately terminates the entire current loop.",
            "It pauses the program until the user presses Enter.",
            "It restarts the loop from the first iteration."
          ],
          "answer": 1,
          "explanation": "break immediately exits the innermost enclosing loop and transfers execution to the statement right after that loop."
        },
        {
          "id": "cpit_ch5_q40",
          "num": 40,
          "q": "What does the continue keyword do when executed inside a loop?",
          "options": [
            "It immediately exits the entire loop and runs the code after the loop.",
            "It ends the current iteration, skipping the rest of the statements in the loop body for that iteration.",
            "It terminates the entire Python program immediately.",
            "It forces an infinite loop to stop."
          ],
          "answer": 1,
          "explanation": "continue skips the remaining lines in the current iteration and jumps straight to the next iteration check."
        },
        {
          "id": "cpit_ch5_q41",
          "num": 41,
          "q": "What is a potential disadvantage of overusing or improperly using break and continue statements in loops?",
          "options": [
            "They cause Python to consume double the memory.",
            "They produce a loop with many exit points, making programs difficult to read and debug.",
            "They automatically convert for loops into while loops.",
            "They prevent the print() function from displaying output."
          ],
          "answer": 1,
          "explanation": "Excessive break and continue statements scatter exit and jump points throughout a loop, reducing readability and making bugs harder to trace."
        },
        {
          "id": "cpit_ch5_q42",
          "num": 42,
          "q": "What is the output of TestBreak.py below?\nsum = 0\nnumber = 0\nwhile number < 20:\n    number += 1\n    sum += number\n    if sum >= 100:\n        break\nprint(\"The number is\", number)\nprint(\"The sum is\", sum)",
          "options": [
            "The number is 20 and The sum is 210",
            "The number is 13 and The sum is 91",
            "The number is 14 and The sum is 105",
            "The number is 15 and The sum is 120"
          ],
          "answer": 2,
          "explanation": "Summing 1+2+...+13 = 91 (< 100), then adding 14 gives sum = 105 (>= 100), triggering break with number = 14 and sum = 105."
        },
        {
          "id": "cpit_ch5_q43",
          "num": 43,
          "q": "In TestContinue.py, a loop adds all integers from 1 to 20 to sum, except when number == 10 or number == 11 (where continue is executed). Given that the sum of integers from 1 to 20 is 210, what is the final value of sum?",
          "options": [
            "210",
            "200",
            "199",
            "189"
          ],
          "answer": 3,
          "explanation": "Skipping 10 and 11 subtracts 10 + 11 = 21 from the full sum 210, leaving 210 - 21 = 189."
        },
        {
          "id": "cpit_ch5_q44",
          "num": 44,
          "q": "Consider the two loops from Check Point #17 where balance = 1000 and 9 is subtracted repeatedly until balance < 9. Loop (a) uses break when balance < 9, while Loop (b) uses continue when balance < 9. What happens when each runs?",
          "options": [
            "Both loops terminate and print Balance is 1.",
            "Loop (a) terminates and prints Balance is 1, whereas Loop (b) becomes an infinite loop.",
            "Loop (a) becomes an infinite loop, whereas Loop (b) terminates and prints Balance is 1.",
            "Both loops terminate and print Balance is 0."
          ],
          "answer": 1,
          "explanation": "1000 % 9 = 1; Loop (a) breaks out cleanly when balance reaches 1, while Loop (b) executes continue forever because balance stays 1 (< 9) and never stops."
        },
        {
          "id": "cpit_ch5_q45",
          "num": 45,
          "q": "When converting a for loop that contains a continue statement into an equivalent while loop (Check Point #18), what mistake causes an infinite loop?",
          "options": [
            "Initializing the control variable i to 0.",
            "Executing continue before incrementing the loop control variable (i += 1), preventing i from ever updating.",
            "Using if i % 3 == 0: inside a while loop.",
            "Placing print(sum) outside the while loop."
          ],
          "answer": 1,
          "explanation": "In a while loop, hitting continue before i += 1 jumps back to the condition with the exact same i, trapping the program in an infinite loop."
        },
        {
          "id": "cpit_ch5_q46",
          "num": 46,
          "q": "In a nested loop structure (Check Point #19), if a break statement is executed inside the inner loop, what happens next?",
          "options": [
            "Both the inner loop and the outer loop terminate immediately.",
            "Only the innermost loop containing the break terminates, and control moves to the next statement in the outer loop.",
            "Only the current iteration of the inner loop is skipped.",
            "The outer loop restarts from its first iteration."
          ],
          "answer": 1,
          "explanation": "break only exits the innermost loop that contains it; the outer loop continues its remaining iterations normally."
        },
        {
          "id": "cpit_ch5_q47",
          "num": 47,
          "q": "Can any program that uses break or continue be rewritten without using those keywords?",
          "options": [
            "No, break is mandatory for exiting while True: loops.",
            "Yes, by using additional Boolean control variables (flags) in the loop condition or adjusting if statements.",
            "Yes, by replacing while loops with import math.",
            "No, continue cannot be replaced by any if condition."
          ],
          "answer": 1,
          "explanation": "Any loop using break or continue can always be rewritten cleanly using Boolean flag variables and structured if-else logic."
        },
        {
          "id": "cpit_ch5_q48",
          "num": 48,
          "q": "In Program 9 (CheckPrime.py), how does the algorithm determine whether an integer number (greater than 1) is prime?",
          "options": [
            "It checks if number % 2 != 0 and immediately concludes it is prime.",
            "It assumes isPrime = True, tests divisors from 2 up to number - 1, and if number % divisor == 0, sets isPrime = False and executes break.",
            "It counts how many divisors number has and checks if the count equals 3.",
            "It divides number by 0.5 using math.sqrt() and checks if the result is an integer."
          ],
          "answer": 1,
          "explanation": "CheckPrime assumes isPrime = True, tests candidate divisors from 2 to number - 1, and breaks immediately setting isPrime = False if any divisor divides evenly."
        }
      ]
    },
    {
      "id": "cpit_ch6",
      "code": "CH06",
      "week": "Unit 3",
      "department": "Core Logic",
      "title": "Functions",
      "subtitle": "Defining & calling functions, parameters, call stack, None/void functions, scope, defaults & multiple returns",
      "tag": "",
      "questions": [
        {
          "id": "cpit_ch6_q1",
          "num": 1,
          "q": "What is a function in Python programming?",
          "options": [
            "A special keyword that terminates a loop immediately.",
            "A collection of statements grouped together to perform an operation.",
            "A built-in data type used to store decimal numbers.",
            "A memory location that permanently locks a constant value."
          ],
          "answer": 1,
          "explanation": "A function is a named, reusable group of statements bundled together to accomplish a specific task."
        },
        {
          "id": "cpit_ch6_q2",
          "num": 2,
          "q": "According to Check Point #1, what are three major benefits of using functions in a program?",
          "options": [
            "Faster CPU clock speed, automatic syntax correction, and unlimited memory.",
            "Eliminating variables, avoiding indentation, and bypassing the Python interpreter.",
            "Reusing code, reducing complexity, and making programs easier to maintain.",
            "Converting floats to integers, generating random numbers, and sorting strings."
          ],
          "answer": 2,
          "explanation": "Functions promote code reuse, break complex problems into manageable pieces, and make programs far easier to maintain."
        },
        {
          "id": "cpit_ch6_q3",
          "num": 3,
          "q": "Which of the following is an example of a predefined function from the Python library rather than a user-defined function?",
          "options": [
            "random.randint(a, b)",
            "printGrade(score)",
            "getCommission(salesAmount, commissionRate)",
            "monthlyPayment(loan, numberOfYears, annualInterestRate)"
          ],
          "answer": 0,
          "explanation": "random.randint(a, b) is built into Python's standard random library, whereas the other options are custom user-defined functions."
        },
        {
          "id": "cpit_ch6_q4",
          "num": 4,
          "q": "What are the three main components that make up a function definition in Python?",
          "options": [
            "Import statement, loop body, and sentinel value.",
            "Caller, activation record, and call stack.",
            "Formal parameter, relational operator, and print statement.",
            "Function name, parameters, and function body."
          ],
          "answer": 3,
          "explanation": "Every Python function definition consists of three parts: the function name, its parameter list (possibly empty), and the indented function body."
        },
        {
          "id": "cpit_ch6_q5",
          "num": 5,
          "q": "When is the code inside a user-defined Python function actually executed?",
          "options": [
            "Immediately when the Python interpreter reads the def header line.",
            "Only when the function is called or invoked.",
            "Automatically before the main() function starts.",
            "Only if the function contains at least two parameters."
          ],
          "answer": 1,
          "explanation": "Reading a def block only defines the function in memory; its body executes only when the function is explicitly called (invoked)."
        },
        {
          "id": "cpit_ch6_q6",
          "num": 6,
          "q": "Which of the following accurately describes the syntax of a Python function header?",
          "options": [
            "It begins with function, lists actual arguments, and ends with a semicolon (;).",
            "It begins with def, followed by the function name and parameters, and ends with a colon (:).",
            "It begins with return, followed by the function body, and ends with a period (.).",
            "It begins with main, requires at least one parameter, and uses curly braces { }."
          ],
          "answer": 1,
          "explanation": "A Python function header begins with def, followed by the function name, parentheses enclosing parameters, and a trailing colon (:)."
        },
        {
          "id": "cpit_ch6_q7",
          "num": 7,
          "q": "What is the difference between formal parameters and actual parameters (arguments)?",
          "options": [
            "Formal parameters are the variables listed in the function header, whereas actual parameters are the values passed to the function when it is invoked.",
            "Formal parameters are always strings, whereas actual parameters are always integers.",
            "Formal parameters are defined inside main(), whereas actual parameters are global constants.",
            "Formal parameters are used only in void functions, whereas actual parameters are used only in value-returning functions."
          ],
          "answer": 0,
          "explanation": "Formal parameters are the placeholder variables declared in the def header; actual parameters (arguments) are the real values passed during a call."
        },
        {
          "id": "cpit_ch6_q8",
          "num": 8,
          "q": "Which statement is true regarding parameters in a Python function definition?",
          "options": [
            "Every Python function must define at least one formal parameter.",
            "A function cannot have more than two formal parameters.",
            "Formal parameters must always be written in ALL_CAPS.",
            "Parameters are optional; a function may have no parameters at all (such as random.random())."
          ],
          "answer": 3,
          "explanation": "Parameters are optional in Python—functions like random.random() or main() take zero parameters with empty parentheses ()."
        },
        {
          "id": "cpit_ch6_q9",
          "num": 9,
          "q": "What is contained inside the function body of a Python function?",
          "options": [
            "Only the import statements needed by the entire program.",
            "A collection of indented statements that define what the function does.",
            "The list of formal parameters and the def keyword.",
            "The activation records of all previously called functions."
          ],
          "answer": 1,
          "explanation": "The function body contains the indented block of executable statements that carry out the function's work."
        },
        {
          "id": "cpit_ch6_q10",
          "num": 10,
          "q": "What happens immediately when a return statement is executed inside a function?",
          "options": [
            "The function skips the current loop iteration and continues running the rest of the function body.",
            "The entire Python program aborts with a runtime error.",
            "The function terminates and returns program control back to the caller.",
            "All variables in the caller function are erased from memory."
          ],
          "answer": 2,
          "explanation": "Executing return immediately terminates the function and sends control (and optionally a value) back to the caller."
        },
        {
          "id": "cpit_ch6_q11",
          "num": 11,
          "q": "According to the naming conventions reviewed in Chapter 6, how should multi-word function names be formatted in Python?",
          "options": [
            "Using camelCase (e.g., computeArea) or lowercase words separated by underscores (e.g., compute_area).",
            "Using all uppercase letters with spaces (e.g., COMPUTE AREA).",
            "Starting with a digit followed by uppercase letters (e.g., 1ComputeArea).",
            "Enclosing the function name in double quotation marks."
          ],
          "answer": 0,
          "explanation": "Standard Python conventions format multi-word function names in camelCase (textbook style, e.g., computeArea) or snake_case (PEP 8, e.g., compute_area)."
        },
        {
          "id": "cpit_ch6_q12",
          "num": 12,
          "q": "In programming terminology, what is a \"caller\"?",
          "options": [
            "The return keyword at the end of a function.",
            "The program or function that calls (invokes) a function.",
            "A formal parameter that has no default value.",
            "A syntax error caused by missing parentheses."
          ],
          "answer": 1,
          "explanation": "The caller is the script or parent function that invokes (calls) another function."
        },
        {
          "id": "cpit_ch6_q13",
          "num": 13,
          "q": "How does calling a value-returning function typically differ from calling a function that does not return a value?",
          "options": [
            "A value-returning function cannot be called inside print(), whereas a void function can.",
            "A void function must be assigned to a variable, whereas a value-returning function cannot be assigned to a variable.",
            "A call to a value-returning function is usually treated as a value (e.g., assigned to a variable or printed), whereas a call to a void function must be a standalone statement.",
            "A void function requires the eval() keyword when called, whereas a value-returning function does not."
          ],
          "answer": 2,
          "explanation": "Value-returning functions are typically used inside expressions (assigned or printed), whereas void functions are called as standalone statements."
        },
        {
          "id": "cpit_ch6_q14",
          "num": 14,
          "q": "According to Section 6.3 and Check Point #4, what happens if a value-returning function (such as max(3, 4) or getHello(\"Ali\")) is invoked as a standalone statement by itself?",
          "options": [
            "Python raises a SyntaxError because the return value is not stored.",
            "Python raises a TypeError at runtime.",
            "The function automatically prints its return value to the console.",
            "It is permissible; the function executes normally and the returned value is simply ignored."
          ],
          "answer": 3,
          "explanation": "Python permits calling a value-returning function as a standalone statement—it runs normally and its return value is simply discarded."
        },
        {
          "id": "cpit_ch6_q15",
          "num": 15,
          "q": "When a program calls a function, how does program control flow?",
          "options": [
            "Control is transferred to the called function, and returns to the caller when a return statement is executed or the function reaches its end.",
            "Control stays in the caller while the called function runs in the background.",
            "Control jumps permanently to the called function and never returns to the caller.",
            "Control skips the called function unless a while loop is present."
          ],
          "answer": 0,
          "explanation": "Invoking a function transfers control into its body and returns control to the caller once return executes or the body ends."
        },
        {
          "id": "cpit_ch6_q16",
          "num": 16,
          "q": "In TestMax.py, max is defined before main. What is the rule in Python regarding the order in which functions are defined in a script file?",
          "options": [
            "main() must always be defined on line 1 before any helper functions.",
            "Functions can be defined in any order in a script file, as long as a function is already loaded in memory when it is called.",
            "Void functions must always be defined before value-returning functions.",
            "Functions must be defined in strict alphabetical order."
          ],
          "answer": 1,
          "explanation": "Python allows functions to be defined in any order in a file, provided each function is already defined in memory by the time it is actually invoked."
        },
        {
          "id": "cpit_ch6_q17",
          "num": 17,
          "q": "What does the Python runtime system create each time a function is called to store all parameters and local variables for that function?",
          "options": [
            "A sentinel value",
            "A syntax tree",
            "An activation record",
            "A module header"
          ],
          "answer": 2,
          "explanation": "Each function call allocates an activation record (stack frame) storing that invocation's parameters and local variables."
        },
        {
          "id": "cpit_ch6_q18",
          "num": 18,
          "q": "Where are activation records stored in memory, and in what order are they managed?",
          "options": [
            "In a call stack (execution stack), stored in a last-in, first-out (LIFO) fashion.",
            "In a sequential text file, stored in a first-in, first-out (FIFO) fashion.",
            "Inside the math module, stored in alphabetical order.",
            "In permanent hard-drive storage, kept forever until the computer restarts."
          ],
          "answer": 0,
          "explanation": "Activation records are managed on the call stack in Last-In, First-Out (LIFO) order so the most recently called function finishes first."
        },
        {
          "id": "cpit_ch6_q19",
          "num": 19,
          "q": "Suppose main() calls max(i, j). What happens to their activation records on the call stack during and after the call to max?",
          "options": [
            "main()'s activation record is deleted before max starts, then recreated afterward.",
            "Both activation records are deleted as soon as max begins executing.",
            "max shares the exact same activation record as main().",
            "main()'s activation record remains intact while max's activation record is placed on top of the stack; when max finishes, its activation record is removed from the stack."
          ],
          "answer": 3,
          "explanation": "While max(i, j) runs, its activation record sits on top of main()'s frame; once max returns, its frame is popped while main() resumes intact."
        },
        {
          "id": "cpit_ch6_q20",
          "num": 20,
          "q": "What is a function that performs desired operations without returning a value commonly called in programming terminology?",
          "options": [
            "A recursive function",
            "A void function",
            "A value-returning function",
            "A sentinel function"
          ],
          "answer": 1,
          "explanation": "A function that executes actions (like printing) without returning a meaningful value is called a void function."
        },
        {
          "id": "cpit_ch6_q21",
          "num": 21,
          "q": "Technically, every function in Python returns a value whether you include a return statement or not. What special value does a function return by default if it has no return statement?",
          "options": [
            "0",
            "False",
            "None",
            "\"\" (an empty string)"
          ],
          "answer": 2,
          "explanation": "Any Python function that finishes without hitting an explicit return value automatically returns the special object None."
        },
        {
          "id": "cpit_ch6_q22",
          "num": 22,
          "q": "If you execute x = None in Python, what does the expression x == None evaluate to, and what does None signify?",
          "options": [
            "It evaluates to True, indicating that the variable x does not reference any object (data).",
            "It evaluates to False, indicating that x holds the integer 0.",
            "It raises a NameError because None is not defined.",
            "It evaluates to None, indicating an infinite loop."
          ],
          "answer": 0,
          "explanation": "None represents the absence of a value/object, so after x = None, x == None evaluates to True."
        },
        {
          "id": "cpit_ch6_q23",
          "num": 23,
          "q": "Consider the following code snippet from Section 6.4:\ndef sum(number1, number2):\n    total = number1 + number2\nprint(sum(1, 2))\nWhat is displayed when this code runs?",
          "options": [
            "3",
            "total",
            "0",
            "None"
          ],
          "answer": 3,
          "explanation": "Because sum() computes total but has no return statement, it implicitly returns None, which print() displays."
        },
        {
          "id": "cpit_ch6_q24",
          "num": 24,
          "q": "According to Section 6.4 and Check Point #3, can a return statement be used inside a void (None) function?",
          "options": [
            "No, using return without a value inside a void function causes a SyntaxError.",
            "Yes, return or return None can be used without syntax errors to terminate the void function early and return control to the caller.",
            "Yes, and it automatically forces the function to return the integer 0.",
            "No, return can only be used inside a for loop."
          ],
          "answer": 1,
          "explanation": "Inside a void function, writing return or return None is completely legal and immediately exits the function back to the caller."
        },
        {
          "id": "cpit_ch6_q25",
          "num": 25,
          "q": "How does getGrade(score) in Program 4 improve upon printGrade(score) in Program 3?",
          "options": [
            "getGrade(score) uses a while loop instead of if-elif-else.",
            "getGrade(score) does not require any parameters.",
            "getGrade(score) returns the character grade to the caller so it can be used flexibly in expressions or print statements, rather than only printing it.",
            "getGrade(score) eliminates the need for a main() function."
          ],
          "answer": 2,
          "explanation": "Returning the grade string instead of hard-coding print() makes getGrade(score) reusable in assignments, formatting, or further logic."
        },
        {
          "id": "cpit_ch6_q26",
          "num": 26,
          "q": "According to Check Point #2, how can the body of def max(num1, num2): be simplified into a single line using a conditional expression?",
          "options": [
            "return num1 if num1 > num2 else num2",
            "return if num1 > num2: num1 else: num2",
            "num1 > num2 ? return num1 : return num2",
            "return max(num1, num2)"
          ],
          "answer": 0,
          "explanation": "Python's inline conditional expression simplifies max cleanly to one line: return num1 if num1 > num2 else num2."
        },
        {
          "id": "cpit_ch6_q27",
          "num": 27,
          "q": "Based on Check Point #5, which of the following tasks should be designed as a void (non-value-returning) function?",
          "options": [
            "Computing a sales commission given the sales amount and commission rate.",
            "Computing the square root of a number.",
            "Testing whether a number is even and returning True or False.",
            "Printing the calendar for a month given the month and year."
          ],
          "answer": 3,
          "explanation": "Printing a formatted month calendar performs direct output without producing a computed value for the caller, making it a void function."
        },
        {
          "id": "cpit_ch6_q28",
          "num": 28,
          "q": "Based on Check Point #5, which function header and return behavior is appropriate for testing whether a number is even?",
          "options": [
            "def isEven(value): which prints \"Even\" and returns None.",
            "def isEven(value): which returns a Boolean value (True or False).",
            "def isEven(): which takes no parameters and returns 0.",
            "def isEven(value, even): which does not use a return statement."
          ],
          "answer": 1,
          "explanation": "A predicate test like isEven(value) should take the number as a parameter and return a Boolean (True or False)."
        },
        {
          "id": "cpit_ch6_q29",
          "num": 29,
          "q": "In Check Point #6, a student writes def function1(n, m): which calls function2(3.4) without printing or returning it, and indents def function2(n): improperly. Which of the following is one of the errors identified in that code?",
          "options": [
            "function2 is not allowed to use elif statements.",
            "A function cannot return negative numbers like -1.",
            "Improper indentation of def function2(n): causes a SyntaxError, and function1 ignores its parameter n by passing the fixed value 3.4.",
            "Python does not allow passing float arguments like 3.4 to functions."
          ],
          "answer": 2,
          "explanation": "Misaligned indentation on def function2(n): causes a SyntaxError, and passing hardcoded 3.4 ignores function1's own parameter n."
        },
        {
          "id": "cpit_ch6_q30",
          "num": 30,
          "q": "What is the output of the following code from Check Point #7?\ndef main():\n    print(min(5, 6))\ndef min(n1, n2):\n    smallest = n1\n    if n2 < smallest:\n        smallest = n2\nmain()",
          "options": [
            "None",
            "5",
            "6",
            "NameError: name 'smallest' is not defined"
          ],
          "answer": 0,
          "explanation": "min(n1, n2) computes smallest but omits a return statement, so it returns None and print(min(5, 6)) displays None."
        },
        {
          "id": "cpit_ch6_q31",
          "num": 31,
          "q": "What is the output of the following code from Check Point #8?\ndef main():\n    print(min(min(5, 6), min(51, 3)))\ndef min(n1, n2):\n    smallest = n1\n    if n2 < smallest:\n        smallest = n2\n    return smallest\nmain()",
          "options": [
            "5",
            "51",
            "3",
            "None"
          ],
          "answer": 2,
          "explanation": "min(5, 6) returns 5, min(51, 3) returns 3, and min(5, 3) returns 3."
        },
        {
          "id": "cpit_ch6_q32",
          "num": 32,
          "q": "What is the exact output of the following code from Check Point #9?\ndef printHi(name):\n    message = \"Hi \" + name\ndef printHello(name):\n    message = \"Hello \" + name\n    print(message)\ndef getHello(name):\n    return \"Hello \" + name\nprintHi(\"Omar\")\ngetHello(\"Ali\")\nprintHello(\"Ahmad\")\nprint(\"#\", getHello(\"Jamal\"), \"#\")",
          "options": [
            "Hi Omar\nHello Ali\nHello Ahmad\n# Hello Jamal #",
            "Hello Ahmad\n# Hello Jamal #",
            "None\nHello Ali\nHello Ahmad\n# Hello Jamal #",
            "Hi Omar\nHello Ahmad\n# Hello Jamal #"
          ],
          "answer": 1,
          "explanation": "printHi() neither prints nor returns; getHello('Ali') returns a string that is never printed; printHello('Ahmad') prints 'Hello Ahmad'; and print('#', getHello('Jamal'), '#') prints '# Hello Jamal #'."
        },
        {
          "id": "cpit_ch6_q33",
          "num": 33,
          "q": "What is the exact output of the following code from Check Point #10?\ndef A():\n    return 1\n    print(\"A\")\n    return 2\ndef B():\n    print(\"B\")\n    if not True:\n        return 10\n    else:\n        return 3\n    return 5\nr = A()\nr += B()\nprint(r)",
          "options": [
            "A\nB\n7",
            "B\n11",
            "A\nB\n4",
            "B\n4"
          ],
          "answer": 3,
          "explanation": "A() returns 1 immediately (skipping print('A') and return 2); B() prints 'B', enters else (since not True is False), and returns 3; r = 1 + 3 = 4, printing B then 4."
        },
        {
          "id": "cpit_ch6_q34",
          "num": 34,
          "q": "In SumManyNumbersUsingFunctions.py (Program 1), the function sum(i1, i2) loops over range(i1, i2 + 1) and accumulates result. What value is returned by the function call sum(1, 10)?",
          "options": [
            "55",
            "45",
            "10",
            "513"
          ],
          "answer": 0,
          "explanation": "range(1, 11) includes 1 through 10 inclusive; 1+2+3+4+5+6+7+8+9+10 = 55."
        },
        {
          "id": "cpit_ch6_q35",
          "num": 35,
          "q": "During the execution of TestMax.py (Program 2), main() sets i = 5 and j = 2, then invokes k = max(i, j). Inside max's activation record, what values are stored for num1, num2, and result right before return result executes?",
          "options": [
            "num1 = 2, num2 = 5, result = 2",
            "num1 = 5, num2 = 2, result = 2",
            "num1 = 5, num2 = 2, result = 5",
            "num1 = 0, num2 = 0, result = 5"
          ],
          "answer": 2,
          "explanation": "Calling max(5, 2) binds num1 = 5 and num2 = 2; since 5 > 2, result is set to 5 right before returning."
        },
        {
          "id": "cpit_ch6_q36",
          "num": 36,
          "q": "Regarding variable scope in Python functions (Objective 6.9), where can a local variable created inside a function (such as result inside max) be referenced?",
          "options": [
            "Anywhere in the entire script file, even before the function is called.",
            "Only inside the function in which it is created, while that function is executing.",
            "Inside any other function in the same file without passing it as an argument.",
            "Only after the function finishes and its activation record is popped from the stack."
          ],
          "answer": 1,
          "explanation": "Local variables exist strictly within the scope and lifetime of the function where they are created."
        },
        {
          "id": "cpit_ch6_q37",
          "num": 37,
          "q": "When invoking a function using positional arguments (Objective 6.5), how does Python match actual arguments to formal parameters?",
          "options": [
            "By matching each argument in sequential order to the corresponding parameter in the function header.",
            "By matching arguments alphabetically by variable name.",
            "By randomly assigning arguments to parameters of the same data type.",
            "By matching arguments from right to left starting with the last parameter."
          ],
          "answer": 0,
          "explanation": "Positional arguments are assigned one-to-one in exact left-to-right order matching the formal parameters in the header."
        },
        {
          "id": "cpit_ch6_q38",
          "num": 38,
          "q": "When a function is defined with default argument values (Objective 6.10), what happens if the caller invokes the function without passing arguments for those parameters?",
          "options": [
            "Python raises a TypeError for missing required arguments.",
            "The parameters are automatically initialized to None.",
            "The function skips executing its body and returns 0.",
            "The parameters automatically assume their specified default values."
          ],
          "answer": 3,
          "explanation": "When a caller omits an argument that has a default value in the def header, Python automatically fills in that default value."
        },
        {
          "id": "cpit_ch6_q39",
          "num": 39,
          "q": "How can a Python function return multiple values at once to its caller (Objective 6.11)?",
          "options": [
            "By writing multiple sequential return statements one after another.",
            "Python functions are strictly limited to returning a single value and cannot return multiple values.",
            "By listing the values separated by commas in a single return statement (e.g., return val1, val2), which can be unpacked by the caller.",
            "By using the print() keyword instead of return."
          ],
          "answer": 2,
          "explanation": "Writing return val1, val2 returns a tuple of values that the caller can unpack directly (e.g., a, b = func())."
        },
        {
          "id": "cpit_ch6_q40",
          "num": 40,
          "q": "According to Objective 6.7, why is breaking a program into modular functions considered essential in software development?",
          "options": [
            "It eliminates the need to test programs for logic errors.",
            "It creates reusable, modular code that is easier to read, debug, and maintain.",
            "It forces all variables to become global constants.",
            "It allows Python programs to run without an interpreter."
          ],
          "answer": 1,
          "explanation": "Modularizing programs into focused functions improves reusability, readability, debugging, and long-term maintenance."
        }
      ]
    },
    {
      "id": "cpit_ch7",
      "code": "CH07",
      "week": "Unit 4",
      "department": "Applied Python",
      "title": "AI-Assisted Problem Solving and Programming",
      "subtitle": "Generative AI workflow, limitations, ethics & security, GitHub Copilot in PyCharm, understanding & debugging code",
      "tag": "",
      "questions": [
        {
          "id": "cpit_ch7_q1",
          "num": 1,
          "q": "How is Generative AI defined in Chapter 7?",
          "options": [
            "A rule-based compiler that translates Python code into binary machine instructions.",
            "A type of Artificial Intelligence that can create new content based on patterns learned from large amounts of data.",
            "A hardware component that stores variables in a call stack during program execution.",
            "A debugging utility built into PyCharm that automatically executes unit tests."
          ],
          "answer": 1,
          "explanation": "Generative AI creates brand-new content (text, code, media) by predicting patterns learned from massive training datasets."
        },
        {
          "id": "cpit_ch7_q2",
          "num": 2,
          "q": "Which of the following sets lists examples of content that Generative AI models can produce when provided with a prompt?",
          "options": [
            "CPU registers, RAM chips, and network cables.",
            "Syntax trees, memory addresses, and operating systems.",
            "Flowcharts, pseudocode compilers, and BIOS firmware.",
            "Text (including code), images, music, and video."
          ],
          "answer": 3,
          "explanation": "Given a prompt, Generative AI models can generate diverse outputs including text/code, images, music, and video."
        },
        {
          "id": "cpit_ch7_q3",
          "num": 3,
          "q": "Which statement accurately describes how Generative AI models operate?",
          "options": [
            "They reason logically like humans and fully comprehend the meaning of the code they write.",
            "They verify every line of code against real-world specifications before outputting it.",
            "They produce outputs similar to the data they were trained on, without thinking, reasoning, or understanding the content they generate.",
            "They always generate 100% bug-free code regardless of how vague the prompt is."
          ],
          "answer": 2,
          "explanation": "Generative AI produces statistically probable outputs resembling its training data without genuine human reasoning or comprehension."
        },
        {
          "id": "cpit_ch7_q4",
          "num": 4,
          "q": "What is the definition of AI-Assisted Programming?",
          "options": [
            "The practice of using AI tools to help write, review, explain, and improve code while the programmer remains responsible for the final result.",
            "Delegating full responsibility for software correctness and security to an AI model without human review.",
            "Replacing all high-level programming languages with natural English prompts.",
            "Training a custom neural network from scratch every time a new Python script is created."
          ],
          "answer": 0,
          "explanation": "AI-Assisted Programming uses AI tools to draft, explain, review, and refine code while the human programmer stays fully accountable for the final result."
        },
        {
          "id": "cpit_ch7_q5",
          "num": 5,
          "q": "According to the AI-Assisted Programming workflow diagram in Section 7.1, what is the iterative process between the programmer and the AI assistant to produce final code?",
          "options": [
            "AI Assistant -> Compile -> Execute -> Deploy -> Ignore",
            "Programmer -> Prompt -> AI Assistant -> Review -> Improve -> Final Code",
            "Prompt -> Syntax Error -> Runtime Error -> Logic Error -> Final Code",
            "Programmer -> Install Plugin -> Restart IDE -> Final Code"
          ],
          "answer": 1,
          "explanation": "The Chapter 7 workflow is iterative: Programmer → Prompt → AI Assistant → Review → Improve → Final Code."
        },
        {
          "id": "cpit_ch7_q6",
          "num": 6,
          "q": "Which of the following are listed in the slides as examples of AI coding assistants?",
          "options": [
            "PyCharm, IDLE, and Notepad",
            "Python, Java, and C++",
            "GitHub Copilot, Gemini Code Assist, and Amazon Q Developer",
            "Linux, Windows, and macOS"
          ],
          "answer": 2,
          "explanation": "GitHub Copilot, Gemini Code Assist, and Amazon Q Developer are major AI coding assistants highlighted in the lecture."
        },
        {
          "id": "cpit_ch7_q7",
          "num": 7,
          "q": "Which AI coding assistant is used for all practical activities in Chapter 7?",
          "options": [
            "GitHub Copilot",
            "Amazon Q Developer",
            "Gemini Code Assist",
            "ChatGPT Web Interface"
          ],
          "answer": 0,
          "explanation": "Chapter 7 uses GitHub Copilot across all hands-on PyCharm coding activities."
        },
        {
          "id": "cpit_ch7_q8",
          "num": 8,
          "q": "What does the Generative AI limitation \"Correctness\" refer to?",
          "options": [
            "Generative AI models refuse to answer any prompt that contains a spelling mistake.",
            "Generative AI models automatically correct all logic errors in a user's prompt.",
            "Generative AI models can only generate mathematically proven algorithms.",
            "Generative AI models can produce incorrect or misleading content."
          ],
          "answer": 3,
          "explanation": "The Correctness limitation warns that Generative AI can confidently output inaccurate, buggy, or misleading content (hallucinations)."
        },
        {
          "id": "cpit_ch7_q9",
          "num": 9,
          "q": "Why can Generative AI models produce biased content?",
          "options": [
            "Because the Python interpreter prioritizes certain data types over others.",
            "Because biases present in the training data can be reflected in the output of the model.",
            "Because GitHub Copilot restricts access to certain programming libraries.",
            "Because AI models intentionally alter user prompts to favor specific outcomes."
          ],
          "answer": 1,
          "explanation": "Because models learn statistical patterns from human-created datasets, biases embedded in training data can appear in generated outputs."
        },
        {
          "id": "cpit_ch7_q10",
          "num": 10,
          "q": "What does the limitation \"Easy to Confuse\" mean regarding Generative AI?",
          "options": [
            "Generative AI cannot process Python programs longer than 10 lines.",
            "Generative AI confuses integers with floating-point numbers during division.",
            "Generative AI can be misled by incorrect or ambiguous prompts.",
            "Generative AI stops working if two functions share the same variable name."
          ],
          "answer": 2,
          "explanation": "Generative AI is 'easy to confuse'—vague, incorrect, or ambiguous prompts frequently steer the model toward wrong answers."
        },
        {
          "id": "cpit_ch7_q11",
          "num": 11,
          "q": "Which ethical concern involves Generative AI models being trained on copyrighted data or generating content that infringes on existing copyright or trademarks?",
          "options": [
            "Intellectual property infringement, which can be viewed as a form of stealing and damage creators' livelihoods.",
            "Environmental degradation caused by e-waste from personal laptops.",
            "Accidental exposure of patient medical records in public repositories.",
            "Introduction of syntax errors into open-source Python libraries."
          ],
          "answer": 0,
          "explanation": "Training on or reproducing copyrighted code/art without authorization raises intellectual property infringement concerns affecting creators."
        },
        {
          "id": "cpit_ch7_q12",
          "num": 12,
          "q": "Why does training Generative AI models raise environmental concerns?",
          "options": [
            "It requires printing thousands of pages of source code for manual review.",
            "It forces personal computers to run infinite loops continuously.",
            "It damages local network routers through excessive packet transmission.",
            "It requires large amounts of computational resources, resulting in a significant carbon footprint that contributes to climate change."
          ],
          "answer": 3,
          "explanation": "Training large AI models consumes enormous compute and electricity, producing a substantial carbon footprint."
        },
        {
          "id": "cpit_ch7_q13",
          "num": 13,
          "q": "How can Generative AI facilitate a dishonest representation of a person's abilities or knowledge?",
          "options": [
            "By automatically submitting bug reports to software companies without permission.",
            "By allowing a job applicant to generate a fake portfolio of work or answers to interview questions.",
            "By modifying a student's grades directly inside a university database.",
            "By hiding syntax errors inside compiled machine-code files."
          ],
          "answer": 1,
          "explanation": "Candidates can misuse Generative AI to fabricate portfolios or live interview answers, dishonestly misrepresenting their real skills."
        },
        {
          "id": "cpit_ch7_q14",
          "num": 14,
          "q": "What is the risk of incorporating content produced by Generative AI models into scientific research publications?",
          "options": [
            "It violates Python's PEP 8 indentation guidelines.",
            "It increases the file size of PDF documents beyond server limits.",
            "It risks introducing hallucinations and mistakes into the scientific record, which could hamper the long-term progress of science.",
            "It prevents other researchers from citing the publication in future studies."
          ],
          "answer": 2,
          "explanation": "Unverified AI hallucinations entering academic papers pollute the scientific record and undermine future research."
        },
        {
          "id": "cpit_ch7_q15",
          "num": 15,
          "q": "What is a primary Data Security risk when using certain Generative AI tools?",
          "options": [
            "Some tools store prompts on the service provider's servers and later train on them, potentially providing answers to other users based on your prompt information.",
            "AI tools automatically delete all local files in your PyCharm project folder after generating code.",
            "AI tools broadcast your GitHub password in plain text inside code comments.",
            "Using an AI plugin disables your computer's firewall and antivirus software."
          ],
          "answer": 0,
          "explanation": "Some AI services store and retrain on user prompts, risking leaking proprietary or private information into future answers for other users."
        },
        {
          "id": "cpit_ch7_q16",
          "num": 16,
          "q": "Which types of sensitive data does Chapter 7 specifically warn against providing to Generative AI tools that store or train on prompts?",
          "options": [
            "Public open-source code, standard math formulas, and Python keywords.",
            "Personal data, patient data, and confidential data.",
            "Built-in function names, loop counters, and print statements.",
            "Variable names, indentation spaces, and blank lines."
          ],
          "answer": 1,
          "explanation": "Chapter 7 specifically warns never to enter personal data, patient medical data, or confidential information into prompt-storing AI tools."
        },
        {
          "id": "cpit_ch7_q17",
          "num": 17,
          "q": "How is GitHub Copilot defined in Section 7.2?",
          "options": [
            "A free, open-source Python compiler developed by JetBrains.",
            "A tool produced by GitHub that can use a number of different large-language models.",
            "A built-in Python module imported via import copilot.",
            "A hardware accelerator required to run PyCharm on Windows."
          ],
          "answer": 1,
          "explanation": "GitHub Copilot is GitHub's AI coding assistant capable of running on multiple underlying large language models."
        },
        {
          "id": "cpit_ch7_q18",
          "num": 18,
          "q": "What are the two basic account requirements before using GitHub Copilot in PyCharm?",
          "options": [
            "A paid JetBrains Professional license and a Linux operating system.",
            "A Microsoft Azure subscription and an Oracle database account.",
            "A GitHub account and having GitHub Copilot enabled in that GitHub account.",
            "A university faculty email and a local GPU server."
          ],
          "answer": 2,
          "explanation": "Using GitHub Copilot in PyCharm requires an active GitHub account with GitHub Copilot enabled on it."
        },
        {
          "id": "cpit_ch7_q19",
          "num": 19,
          "q": "How can students and educators obtain access to the Pro version of GitHub Copilot, and how long may approval take?",
          "options": [
            "By registering for GitHub Education; it may take up to 10 days to receive access.",
            "By purchasing a textbook access code; access is granted within 10 seconds.",
            "By submitting a Python project to PyCharm; it takes 30 days to verify.",
            "By enabling Inline Chat in IDLE; access is automatic with any Gmail account."
          ],
          "answer": 0,
          "explanation": "Students and educators can get GitHub Copilot Pro free via GitHub Education, though verification can take up to 10 days."
        },
        {
          "id": "cpit_ch7_q20",
          "num": 20,
          "q": "In PyCharm, what is the correct sequence of steps to install the GitHub Copilot plugin?",
          "options": [
            "File -> New Project -> Python Packages -> Download Copilot -> Run",
            "Open Settings or Preferences -> Open Plugins -> Search for GitHub Copilot -> Install the plugin",
            "Tools -> Python Console -> Type pip install copilot -> Close PyCharm",
            "View -> Tool Windows -> Terminal -> Clone Repository"
          ],
          "answer": 1,
          "explanation": "In PyCharm, plugins are installed via Settings/Preferences → Plugins → search 'GitHub Copilot' → Install."
        },
        {
          "id": "cpit_ch7_q21",
          "num": 21,
          "q": "After clicking \"Install\" on the GitHub Copilot plugin in PyCharm's Marketplace, what must you do next before signing in?",
          "options": [
            "Reinstall Python 3 from python.org.",
            "Restart PyCharm (Restart IDE).",
            "Create a new main.py file and run it.",
            "Disable all other plugins in Settings."
          ],
          "answer": 1,
          "explanation": "After installing the GitHub Copilot plugin from the PyCharm Marketplace, you must restart the IDE before signing in."
        },
        {
          "id": "cpit_ch7_q22",
          "num": 22,
          "q": "How do you activate and verify GitHub Copilot in PyCharm after installing and restarting the IDE?",
          "options": [
            "Open Terminal, type copilot --start, and check for a green checkmark in the editor.",
            "Open Settings -> Keymap -> Enable Copilot -> Click Apply.",
            "Sign in to GitHub (via Tools -> GitHub Copilot), authorize the GitHub Copilot IDE Plugin, and confirm \"status: Ready\".",
            "Right-click any .py file and select \"Compile with Copilot\"."
          ],
          "answer": 2,
          "explanation": "Activating Copilot requires signing into GitHub via Tools → GitHub Copilot, authorizing the IDE plugin, and checking 'status: Ready'."
        },
        {
          "id": "cpit_ch7_q23",
          "num": 23,
          "q": "In which of the following situations is using GitHub Copilot (or a similar tool) to examine existing code particularly useful?",
          "options": [
            "When receiving someone else's code, understanding web examples, or reviewing code generated by Copilot.",
            "When formatting a hard drive or installing a new operating system.",
            "When calculating exact floating-point arithmetic without rounding errors.",
            "When converting Python scripts into standalone hardware circuits."
          ],
          "answer": 0,
          "explanation": "Using Copilot to explain existing code is especially valuable when reading teammates' code, web snippets, or Copilot's own generated output."
        },
        {
          "id": "cpit_ch7_q24",
          "num": 24,
          "q": "According to Section 7.2, what are the three main ways using Copilot to explain code helps a programmer?",
          "options": [
            "It eliminates the need for testing, removes all comments, and speeds up CPU execution.",
            "It encrypts source code, hides variable names, and blocks unauthorized users.",
            "It replaces functions with loops, removes parameters, and converts strings to integers.",
            "It helps understand the code, integrate it into your own codebase, and expand your knowledge of what is possible in the language."
          ],
          "answer": 3,
          "explanation": "Asking Copilot to explain code helps you comprehend it, integrate it safely into your project, and learn new language patterns."
        },
        {
          "id": "cpit_ch7_q25",
          "num": 25,
          "q": "What is the easiest way to get an explanation of a specific piece of code using GitHub Copilot?",
          "options": [
            "Delete the code and ask Copilot to rewrite the entire project from memory.",
            "Highlight the code you want to understand and write a message in the Copilot chat asking it to explain the code.",
            "Run the code in debug mode until it crashes and copy the traceback into a browser.",
            "Rename all variables to single letters and run the Python interpreter."
          ],
          "answer": 1,
          "explanation": "The fastest way to understand a block is to highlight the target lines and ask Copilot Chat to explain them."
        },
        {
          "id": "cpit_ch7_q26",
          "num": 26,
          "q": "When using Copilot to understand functions, what is the key point to keep in mind?",
          "options": [
            "Always accept Copilot's first explanation without reading the code yourself.",
            "Only ask Copilot about built-in functions, never user-defined functions.",
            "Consider what you understand, what you don't understand, and how you want to use the code.",
            "Avoid asking follow-up questions so Copilot's context stays empty."
          ],
          "answer": 2,
          "explanation": "Effective learning with Copilot means actively checking what you understand, what remains unclear, and how you plan to apply the code."
        },
        {
          "id": "cpit_ch7_q27",
          "num": 27,
          "q": "In the \"Exercise: Understanding Code\" slides, how is Inline Chat opened and configured in PyCharm to ask questions about selected code?",
          "options": [
            "Select code -> right-click -> Open Inline Chat -> use Ask mode.",
            "Double-click the line number -> open Terminal -> select Debug mode.",
            "Highlight code -> press Delete -> open Settings -> select Agent mode.",
            "Click Run -> Edit Configurations -> select Inline Chat."
          ],
          "answer": 0,
          "explanation": "In PyCharm, you open Inline Chat by selecting the code, right-clicking, choosing Open Inline Chat, and using Ask mode."
        },
        {
          "id": "cpit_ch7_q28",
          "num": 28,
          "q": "Consider the following code from the Chapter 7 exercise:\ndef calculate_discount(price, member):\n    if member == \"yes\":\n        return price * 0.9\n    return price\nprice = float(input(\"Enter the price: \"))\nmember = input(\"Are you a member? \")\nfinal_price = calculate_discount(price, member)\nprint(\"Final price:\", final_price)\nWhat information and data type does the variable member hold?",
          "options": [
            "A Boolean value (True or False) converted automatically by input().",
            "An integer (1 or 0) representing the customer's membership ID.",
            "A floating-point discount percentage such as 0.9.",
            "The user's answer to whether they are a member, stored as a string value such as \"yes\" or \"no\"."
          ],
          "answer": 3,
          "explanation": "Because input() always returns text without casting here, member stores a string such as 'yes' or 'no'."
        },
        {
          "id": "cpit_ch7_q29",
          "num": 29,
          "q": "In the calculate_discount exercise, what data type is the variable price and why?",
          "options": [
            "A string, because input() always returns text.",
            "A floating-point value (float), because the user input is converted using float().",
            "An integer (int), because prices cannot contain decimal points.",
            "A Boolean (bool), because it is checked inside an if statement."
          ],
          "answer": 1,
          "explanation": "Wrapping input() inside float(...) converts the user's entered price into a floating-point number (float)."
        },
        {
          "id": "cpit_ch7_q30",
          "num": 30,
          "q": "In the calculate_discount exercise, if the user enters 100 for the price and \"yes\" for member, what does calculate_discount(price, member) do and what is printed?",
          "options": [
            "It reduces the price by 10% (price * 0.9) and prints Final price: 90.0.",
            "It reduces the price by 90% and prints Final price: 10.0.",
            "It leaves the price unchanged and prints Final price: 100.0.",
            "It raises a TypeError because \"yes\" cannot be compared with ==."
          ],
          "answer": 0,
          "explanation": "Since member == 'yes' is True, calculate_discount returns 100.0 * 0.9 = 90.0 and prints 'Final price: 90.0'."
        },
        {
          "id": "cpit_ch7_q31",
          "num": 31,
          "q": "In the calculate_discount exercise, what happens if the user enters 100 for the price and \"no\" for member?",
          "options": [
            "The function returns None and prints Final price: None.",
            "The function applies a 10% discount and prints Final price: 90.0.",
            "The function returns the original price unchanged and prints Final price: 100.0.",
            "The program enters an infinite loop asking \"Are you a member? \"."
          ],
          "answer": 2,
          "explanation": "When member is 'no', the if condition is False, so the function skips the discount and returns 100.0 unchanged."
        },
        {
          "id": "cpit_ch7_q32",
          "num": 32,
          "q": "According to the \"Learning Programming\" slide, what is the proper role of AI coding assistants for students learning to program?",
          "options": [
            "They completely replace the need to study syntax, trace code, or practice writing programs.",
            "They should only be used during exams to generate complete solutions without reading them.",
            "They are designed exclusively for senior software engineers and cannot explain basic concepts.",
            "They cannot replace studying and practicing programming, but act as useful supplementary tools to explain concepts, provide code examples, and answer follow-up questions."
          ],
          "answer": 3,
          "explanation": "AI assistants cannot replace studying and coding practice—they serve best as tutors that explain concepts, show examples, and answer follow-ups."
        },
        {
          "id": "cpit_ch7_q33",
          "num": 33,
          "q": "Which three tasks are covered under \"Editing Existing Code\" in Section 7.2?",
          "options": [
            "Compiling bytecode, managing memory, and installing packages.",
            "Documenting and commenting code, improving code, and fixing code.",
            "Designing flowcharts, writing pseudocode, and creating GitHub accounts.",
            "Encrypting passwords, configuring firewalls, and backing up servers."
          ],
          "answer": 1,
          "explanation": "Section 7.2 divides editing existing code into three core tasks: documenting/commenting, improving readability/quality, and fixing bugs."
        },
        {
          "id": "cpit_ch7_q34",
          "num": 34,
          "q": "Why is documenting and commenting code important, and how can coding assistants help with it?",
          "options": [
            "Comments speed up Python execution, and coding assistants delete unnecessary comments.",
            "Comments prevent runtime errors, and coding assistants convert comments into executable code.",
            "Proper documentation and comments make code easier to understand and maintain when sharing or collaborating, and coding assistants can generate clear comments from existing code.",
            "Comments are required by Python syntax before every for loop, and coding assistants enforce this rule."
          ],
          "answer": 2,
          "explanation": "Clear comments make code maintainable for collaborators, and AI assistants can draft helpful explanations directly from existing logic."
        },
        {
          "id": "cpit_ch7_q35",
          "num": 35,
          "q": "In the \"Improving Code\" slide, a student has a function def f(n): using variables s = 0 and x in range(1, n + 1). After asking \"How can I make this code more readable?\", what improvements did Copilot suggest?",
          "options": [
            "Renaming the function to calculate_sum and renaming variables s and x to total and number.",
            "Replacing the for loop with three nested while loops and removing the return statement.",
            "Converting n to a string and using eval() inside the loop.",
            "Removing all whitespace and shortening variable names to single letters."
          ],
          "answer": 0,
          "explanation": "Copilot improved readability by giving meaningful names: calculate_sum instead of f, total instead of s, and number instead of x."
        },
        {
          "id": "cpit_ch7_q36",
          "num": 36,
          "q": "Which of the following is a recommended best practice when prompting a coding assistant to fix errors in existing code?",
          "options": [
            "Paste your entire multi-file project without mentioning what is wrong or what output you expect.",
            "Include or describe any error message, explain the expected result if the output is wrong, and isolate the smallest part of the code where the problem occurs.",
            "Never tell the assistant the expected output so it can guess the program's purpose independently.",
            "Accept every suggested code edit immediately without testing the program afterward."
          ],
          "answer": 1,
          "explanation": "Effective bug-fixing prompts provide the exact error message, describe expected vs. actual output, and isolate the smallest faulty snippet."
        },
        {
          "id": "cpit_ch7_q37",
          "num": 37,
          "q": "Why does Chapter 7 emphasize that suggested code changes from an AI assistant must always be reviewed before accepting them?",
          "options": [
            "Because PyCharm will crash if AI-generated code is accepted without a 10-second delay.",
            "Because the AI tool does not automatically know what the program is supposed to do and can introduce or leave behind errors.",
            "Because GitHub Copilot charges a fee every time a suggestion is accepted.",
            "Because AI assistants always write code in C++ instead of Python."
          ],
          "answer": 1,
          "explanation": "Because an AI assistant cannot automatically know your exact intent, unreviewed edits can introduce new bugs or miss logic flaws."
        },
        {
          "id": "cpit_ch7_q38",
          "num": 38,
          "q": "In the \"Exercise: Editing Existing Code\" walkthrough for calculate_sum(n), what happened when the user first prompted \"Add clear comments explaining this function.\" on the buggy code?",
          "options": [
            "Copilot fixed both the syntax error and the logic error automatically without adding comments.",
            "Copilot deleted the for loop and replaced it with math.sum(n).",
            "Copilot added clear comments explaining each step, while the syntax and logic errors remained unfixed.",
            "Copilot refused to comment the code until the syntax error was manually fixed first."
          ],
          "answer": 2,
          "explanation": "Prompting Copilot strictly to add comments made it document each line clearly without altering or fixing the underlying syntax and logic bugs."
        },
        {
          "id": "cpit_ch7_q39",
          "num": 39,
          "q": "In the calculate_sum(n) exercise, what syntax error prevented the function header def calculate_sum(n) from running?",
          "options": [
            "A missing colon (:) at the end of the function definition line.",
            "Using def instead of function.",
            "Missing parentheses around total = 0.",
            "Using return inside a function with one parameter."
          ],
          "answer": 0,
          "explanation": "Python requires a colon (:) at the end of every def function header; omitting it causes a SyntaxError."
        },
        {
          "id": "cpit_ch7_q40",
          "num": 40,
          "q": "In the calculate_sum(n) exercise, after fixing the syntax error, calling calculate_sum(5) returned 10 instead of the expected 15. What caused this logic error and how was it fixed?",
          "options": [
            "total was initialized to 1 instead of 0; fixed by setting total = 0.",
            "total = total + i subtracted i instead of adding; fixed by using total += i.",
            "range(1, n) generated [1, 2, 3, 4] and excluded n; fixed by changing it to range(1, n + 1).",
            "The return total statement was indented inside the for loop; fixed by unindenting it."
          ],
          "answer": 2,
          "explanation": "range(1, n) stops at n - 1 (summing 1+2+3+4 = 10 for n = 5); changing it to range(1, n + 1) includes 5 to yield 15."
        }
      ]
    }
  ],
  "upcoming": []
};
