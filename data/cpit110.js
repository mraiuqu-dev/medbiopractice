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
          "explanation": "Computer Science is fundamentally about designing algorithmic, computational solutions to problems rather than just building machines or moving bits.",
          "wrongReasons": {
            "0": "Hardware assembly is physical computer engineering/technician work, not the defining core focus of Computer Science.",
            "2": "Network routing is one specialized subfield of networking, not the overarching focus of the entire discipline.",
            "3": "Data storage is a supporting infrastructure task rather than the central goal of Computer Science."
          }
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
          "explanation": "When handed a real-world problem in CS, the ultimate goal is formulating a clear, step-by-step algorithm that reliably solves it.",
          "wrongReasons": {
            "0": "Existing computers can run any algorithm; solving a problem rarely requires physically building new hardware.",
            "2": "Programming languages are only tools for expressing algorithms, not the end goal of problem solving.",
            "3": "Comments document code for humans but do not solve the underlying problem on their own."
          }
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
          "explanation": "An algorithm is an ordered, unambiguous, step-by-step sequence of instructions designed to solve a specific problem or complete a task.",
          "wrongReasons": {
            "0": "Algorithms are strict, ordered logical procedures—never random guidelines for hardware.",
            "1": "Graphical representations describe charts or flowcharts, not the definition of an algorithm itself.",
            "3": "Python is a programming language used to implement algorithms, not an algorithm itself."
          }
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
          "explanation": "The 'Obvious' (unambiguous/definite) characteristic requires every algorithmic instruction to be crystal clear with only one exact interpretation.",
          "wrongReasons": {
            "0": "Sequential refers to performing steps in the proper chronological order, not the clarity/unambiguity of each step.",
            "1": "Logical refers to sound reasoning that leads from valid inputs to the right output, not phrasing clarity.",
            "2": "Interpreted describes how a programming language is executed line-by-line, not an algorithm characteristic."
          }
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
          "explanation": "A 'Logical' algorithm reasons validly from defined inputs to an accurate result; using undefined variables and producing wrong answers breaks logical soundness.",
          "wrongReasons": {
            "1": "Sequential strictly concerns step ordering (e.g., step 1 before step 2), whereas flawed reasoning/incorrect output indicates a logical failure.",
            "2": "Obvious means instructions are clearly stated and unambiguous, not whether the underlying math/variables are valid.",
            "3": "Compiled refers to translating source code into machine code, not a property of an algorithm."
          }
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
          "explanation": "'Sequential' mandates that instructions execute in a strict chronological order—for example, initializing or reading a variable before computing with it.",
          "wrongReasons": {
            "0": "Obvious means each step is precise and unambiguous, not about step ordering.",
            "1": "Logical concerns valid reasoning and accurate outputs rather than chronological sequencing.",
            "3": "Executable is not one of the three core algorithm characteristics taught in Chapter 1 (Obvious, Logical, Sequential)."
          }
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
          "explanation": "Computers execute instructions blindly without intelligence; the human programmer acts as the 'brain' who analyzes the problem and invents the algorithm.",
          "wrongReasons": {
            "0": "A compiler only translates human-written source code into machine code; it cannot invent a solution.",
            "2": "An interpreter executes source statements line-by-line mechanically without independent thought.",
            "3": "An operating system manages hardware resources and processes; it does not design problem-solving algorithms."
          }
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
          "explanation": "The Problem-Solving Phase happens before touching the keyboard: analyzing the problem, specifying inputs/outputs/data types, designing the algorithm, and manually verifying it.",
          "wrongReasons": {
            "1": "The Implementation Phase translates the already-verified algorithm into a programming language and runs it on a computer.",
            "2": "The Maintenance Phase occurs after deployment to fix newly discovered bugs or update features.",
            "3": "Execution refers to running finished code on the CPU, not designing or desk-checking an algorithm."
          }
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
          "explanation": "Verifying (desk-checking) means hand-tracing the algorithm with sample inputs before coding to confirm the logic produces the right answer.",
          "wrongReasons": {
            "0": "Translating the algorithm into Python happens later during the Implementation Phase.",
            "1": "Running code on the computer to catch syntax errors is part of Implementation/testing, not pre-coding verification.",
            "3": "Updating software for changing requirements belongs to the Maintenance Phase."
          }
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
          "explanation": "The Implementation Phase converts the verified algorithm into concrete source code in a programming language (like Python) and tests it on the machine.",
          "wrongReasons": {
            "0": "Decomposing the problem into smaller sub-steps is part of the Problem-Solving Phase.",
            "2": "Defining inputs and outputs is the very first step of the Problem-Solving Phase.",
            "3": "Developing the initial general solution happens during Problem-Solving before implementation begins."
          }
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
          "explanation": "Maintenance is the ongoing post-release phase where programmers fix latent bugs and update the software as user needs evolve over time.",
          "wrongReasons": {
            "0": "Manually verifying pseudocode happens up front in the Problem-Solving Phase.",
            "2": "Defining inputs, processing, and outputs (IPO) is Step 1 of Program Development, not Maintenance.",
            "3": "Drawing flowcharts is an early design activity in the Problem-Solving Phase."
          }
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
          "explanation": "Step 1 of the 7 Steps in Program Development is defining the problem clearly in terms of its inputs, processing steps, and required outputs (IPO).",
          "wrongReasons": {
            "0": "Coding the algorithm comes much later (Step 5) after outlining, refining, and desk-checking.",
            "1": "Outlining the solution (Step 2) can only happen after the problem itself has been defined.",
            "3": "Manually testing the algorithm (Step 4) comes after developing the outline into an algorithm."
          }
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
          "explanation": "Desk-checking an algorithm by hand catches conceptual logic errors early—before investing time translating flawed logic into Python code.",
          "wrongReasons": {
            "0": "Syntax errors only appear in formal programming-language code, not in high-level algorithms.",
            "1": "Runtime errors occur when compiled/interpreted code crashes during execution on a computer.",
            "3": "Indentation is a Python syntax rule checked during coding, not while manually tracing an algorithm."
          }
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
          "explanation": "Pseudocode is structured, English-like text that bridges human reasoning and formal code—it outlines logic cleanly without being directly runnable.",
          "wrongReasons": {
            "0": "Machine language consists of raw binary (0s and 1s) executed directly by the CPU, not English-like text.",
            "2": "A flowchart is a visual diagram made of geometric shapes and arrows, not an English-like text format.",
            "3": "Source code is formal, runnable code written in an actual programming language like Python."
          }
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
          "explanation": "Pseudocode strips away strict language syntax (brackets, colons, semicolons, exact types) so programmers can concentrate purely on sound algorithm logic.",
          "wrongReasons": {
            "0": "CPUs only execute machine code; pseudocode is never directly runnable.",
            "2": "Writing pseudocode does not automatically generate a flowchart—they are two separate planning tools.",
            "3": "Because pseudocode is not executed by a computer, it cannot detect runtime errors automatically."
          }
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
          "explanation": "A flowchart visually maps program control flow using standardized geometric shapes (ovals, rectangles, parallelograms, diamonds) linked by directional arrows.",
          "wrongReasons": {
            "0": "Source code is text-based instructions in a programming language, not a graphical diagram.",
            "1": "Pseudocode is text-based English-like steps rather than a visual chart.",
            "3": "A compiler is a translator program that turns source code into machine code."
          }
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
          "explanation": "In standard flowcharting, an Oval (terminal symbol) marks both the Start and End points of a program.",
          "wrongReasons": {
            "0": "A Diamond represents a conditional decision branch (True/False), not Start/End.",
            "1": "A Rectangle represents a processing step or calculation, not program terminals.",
            "2": "A Parallelogram represents Input/Output operations (reading input or printing output)."
          }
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
          "explanation": "A Parallelogram is the standard flowchart symbol for Input (e.g., reading a number from the user) and Output (e.g., displaying a result).",
          "wrongReasons": {
            "0": "An Oval marks only the Start or End of the flowchart.",
            "2": "A Rectangle represents internal processing/calculations rather than user I/O.",
            "3": "A Diamond denotes a Boolean decision point, not input or output."
          }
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
          "explanation": "A Rectangle represents a processing action—such as arithmetic formulas, computing area, or assigning a value to a variable.",
          "wrongReasons": {
            "1": "A Parallelogram is used for Input/Output operations, not internal math calculations.",
            "2": "A Diamond is reserved for Yes/No or True/False decision branches.",
            "3": "An Oval denotes the Start or End terminal of a flowchart."
          }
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
          "explanation": "A Diamond denotes a decision node containing a condition that branches control flow along alternate paths (such as True vs. False).",
          "wrongReasons": {
            "0": "An Arrow (flow line) simply connects shapes to show direction; it does not evaluate a condition.",
            "1": "A Rectangle indicates a single sequential processing step, not a two-way branch.",
            "2": "A Parallelogram represents Input or Output operations."
          }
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
          "explanation": "Decision structures (like if-then-else) enable selective execution—running one block of statements when a condition is True and another when it is False.",
          "wrongReasons": {
            "0": "Repeating a block of code is done by loops (while/for), not decision structures.",
            "2": "Decision structures cannot detect or ignore logic errors; flawed conditions actually cause logic errors.",
            "3": "Converting pseudocode into Python is done manually by the programmer during implementation."
          }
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
          "explanation": "A condition such as A > B is a logical (Boolean) expression because it evaluates strictly to either True or False.",
          "wrongReasons": {
            "0": "A syntax error is a grammar mistake that prevents Python from running—not a valid condition.",
            "2": "Source code refers to the entire program file, not specifically a conditional test.",
            "3": "A flow line is the arrow connecting symbols in a flowchart, not the condition inside a diamond."
          }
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
          "explanation": "Python uses double equals (==) as the relational equality operator to test whether two values are identical.",
          "wrongReasons": {
            "0": "A single equals sign (=) is the assignment operator that stores a value in a variable, not a comparison test.",
            "2": "!= checks whether two values are NOT equal to each other.",
            "3": ">= checks whether the left value is greater than or equal to the right value."
          }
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
          "explanation": "In !=, the exclamation mark signifies logical negation, so != tests whether two operands are not equal (returning True when they differ).",
          "wrongReasons": {
            "1": "Less than or equal to is written <=, not !=.",
            "2": "Equal to is written ==, the exact opposite of !=.",
            "3": "Greater than is written >, not !=."
          }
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
          "explanation": "A computer comprises physical Hardware and invisible Software—the programs and instructions that tell hardware what tasks to perform.",
          "wrongReasons": {
            "0": "Hardware refers to the tangible physical components you can touch, not the invisible instructions.",
            "1": "CPUs are physical hardware processors that execute instructions, not the instructions themselves.",
            "3": "Monitors are physical output hardware devices."
          }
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
          "explanation": "Python is a high-level language: readable, English-like, abstracted from CPU details, and portable across platforms.",
          "wrongReasons": {
            "0": "Binary code (raw 0s and 1s) is the lowest-level representation directly read by hardware.",
            "1": "Machine language is CPU-specific binary instructions—a low-level language.",
            "2": "Assembly language uses short hardware mnemonics (like MOV/ADD) tied closely to CPU architecture—a low-level language."
          }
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
          "explanation": "Human-written high-level instructions stored in a file (like script.py) are called source code.",
          "wrongReasons": {
            "0": "Machine code is the translated binary output executed by the CPU, not the programmer's high-level file.",
            "1": "Hardware refers to physical machinery, not saved program files.",
            "3": "Object code is intermediate/compiled machine-level output produced by a compiler, not the original high-level text."
          }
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
          "explanation": "An interpreter reads, translates, and executes source code line-by-line immediately, whereas a compiler translates the entire source program upfront into a separate machine-code executable file.",
          "wrongReasons": {
            "0": "This reverses the two definitions—compilers translate the whole file at once, while interpreters process one statement at a time.",
            "2": "Both interpreters and compilers detect syntax errors; interpreters simply report them as they reach each line.",
            "3": "This is backwards—Python is an interpreted language, whereas C++ is a compiled language."
          }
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
          "explanation": "Interpreters translate and execute one statement at a time, so execution halts immediately upon hitting a broken line.",
          "wrongReasons": {
            "0": "An assembler specifically translates low-level Assembly language into machine code.",
            "2": "A compiler scans and translates the entire program file before executing any of it.",
            "3": "An operating system manages system hardware and processes; it is not a language translator."
          }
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
          "explanation": "Object-oriented programming (OOP) models data and behavior as objects instantiated from classes, making software modular and reusable.",
          "wrongReasons": {
            "0": "Executing line-by-line describes an interpreted language, not object-oriented design.",
            "2": "Python is a general-purpose language used in data science, AI, scripting, and desktop apps—not only web development.",
            "3": "Hardware cannot solve logic errors; OOP is a software design paradigm."
          }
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
          "explanation": "Interactive Mode opens the Python REPL shell (prompted by >>>), letting you enter single statements and see results immediately.",
          "wrongReasons": {
            "0": "Script Mode saves a full multi-line program in a .py file and runs it all at once rather than typing at >>>.",
            "1": "Object Mode is not a Python execution mode.",
            "3": "Maintenance Mode is not a Python shell mode (Maintenance is a software lifecycle phase)."
          }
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
          "explanation": "In Script Mode, you write and save complete code inside a .py file using an editor or IDE (like PyCharm) and execute the entire script from top to bottom.",
          "wrongReasons": {
            "0": "Interactive Mode executes one command at a time directly in the >>> shell without saving a .py file.",
            "2": "Python does not have a 'Compiler Mode' as one of its two operating modes.",
            "3": "Debugging is the process of finding bugs, not the general name for running saved .py scripts."
          }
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
          "explanation": "Instead of curly braces {}, Python uses consistent whitespace indentation to group statements into code blocks (such as inside if, loops, and functions).",
          "wrongReasons": {
            "0": "Paragraph comments are ignored notes for humans and do not define executable code blocks.",
            "2": "Python does not require semicolons to terminate lines or form blocks (unlike C++ or Java).",
            "3": "Capitalization affects variable/keyword names due to case sensitivity, not block structure."
          }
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
          "explanation": "Case sensitivity means uppercase and lowercase letters are completely distinct in Python, so 'Area' and 'area' refer to two separate variables.",
          "wrongReasons": {
            "0": "Because Python is case-sensitive, print() is the valid built-in function while Print() raises a NameError.",
            "2": "Almost all Python keywords are lowercase (like if, while, def); only True, False, and None start with a capital letter.",
            "3": "Comments are ignored by Python—case sensitivity applies strictly to active identifiers and keywords."
          }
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
          "explanation": "The pound/hash symbol (#) starts a single-line comment in Python; everything after # on that line is ignored by the interpreter.",
          "wrongReasons": {
            "0": "// is Python's integer floor-division operator (single-line comments use // in C++/Java, not Python).",
            "1": "/* ... */ is used for block comments in C/C++/Java/CSS, not in Python.",
            "3": "<!-- ... --> is HTML comment syntax, which causes a SyntaxError in Python."
          }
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
          "explanation": "Python encloses multi-line paragraph comments (and docstrings) inside triple quotes—either three single quotes (''') or three double quotes (\"\"\").",
          "wrongReasons": {
            "1": "### is simply a single-line comment starting with # followed by two literal # characters; it does not span multiple lines.",
            "2": "Parentheses () group expressions, tuples, and function arguments—not comments.",
            "3": "Double slashes (//) perform integer floor division in Python, not comments."
          }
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
          "explanation": "An unclosed string quotation mark breaks Python's grammar rules, so the interpreter stops parsing immediately and raises a SyntaxError.",
          "wrongReasons": {
            "0": "A logic error occurs when valid code runs without crashing but outputs the wrong answer.",
            "1": "A runtime error happens only after valid syntax starts executing (such as dividing by zero).",
            "3": "System Error is not one of the three standard programming error categories (Syntax, Runtime, Logic)."
          }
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
          "explanation": "Because the syntax is valid, the program starts running and then crashes mid-execution when trying to convert alphabetic text into a number—a classic Runtime Error.",
          "wrongReasons": {
            "0": "A logic error does not crash the program; it completes normally with an incorrect result.",
            "1": "A syntax error would prevent the program from running at all, before asking for any user input.",
            "2": "Python is interpreted and the problem occurs dynamically during execution, not during compilation."
          }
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
          "explanation": "A Logic Error happens when code has valid syntax and finishes without crashing, yet computes an incorrect result because of a mistake in the algorithm or formula.",
          "wrongReasons": {
            "0": "Syntax errors prevent the interpreter from running the code at all.",
            "1": "Runtime errors terminate the program abruptly with an exception while running.",
            "2": "Execution Error is just another name for a runtime crash, whereas a wrong formula that finishes cleanly is a Logic Error."
          }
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
          "explanation": "Logic errors are hardest to catch because Python reports zero error messages or line numbers—the program finishes smoothly while silently returning wrong results.",
          "wrongReasons": {
            "0": "Logic errors in Python scripts do not crash physical computer hardware.",
            "1": "Refusing to parse/build source code happens with Syntax Errors, which pinpoint the broken line right away.",
            "3": "Python does not delete error messages; logic errors simply never trigger an error message in the first place."
          }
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
          "explanation": "Debugging is the systematic process of tracking down, isolating, and fixing errors (bugs) in code.",
          "wrongReasons": {
            "0": "Compiling translates high-level source code into machine code, rather than locating and fixing bugs.",
            "1": "Interpreting executes source code line-by-line rather than fixing defects.",
            "3": "Verifying is manually desk-checking an algorithm before coding, whereas debugging fixes errors in code."
          }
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
          "explanation": "Adding temporary print() statements right after a variable is assigned lets you inspect its actual runtime value and pinpoint where calculations go wrong.",
          "wrongReasons": {
            "0": "Reinstalling Python never fixes a bug in your own code logic.",
            "2": "Converting to Assembly language makes code far harder to read and does not inspect variable states.",
            "3": "Comments are ignored by Python, so changing comment styles has zero effect on finding a variable's value."
          }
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
          "explanation": "Python's built-in input() function displays an optional prompt, pauses for the user to type a response, and returns that entry as a string.",
          "wrongReasons": {
            "0": "eval() evaluates a string as a Python expression (e.g., turning '5' into 5); it does not read input from the keyboard on its own.",
            "1": "print() outputs data to the console—the opposite of receiving user input.",
            "2": "get() is not a standalone built-in Python function for reading console input."
          }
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
          "explanation": "A variable is a named reference to a value stored in memory whose value can be accessed and updated throughout the program.",
          "wrongReasons": {
            "0": "Float division is performed by the / operator, not by variables.",
            "1": "Variables are mutable bindings meant to change during execution (unchanging values are named constants by convention).",
            "3": "Importing modules is done with the import keyword, not by variables."
          }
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
          "explanation": "Python is dynamically typed—you never declare types manually; the interpreter infers a variable's data type automatically from whatever value is assigned to it.",
          "wrongReasons": {
            "0": "Explicit type declarations (like int x = 5;) belong to statically typed languages like C++ or Java, not Python.",
            "2": "Python variables can store integers, floats, strings, booleans, objects, and more.",
            "3": "A Python variable can be reassigned to a value of a completely different type later in the same program."
          }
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
          "explanation": "Referencing an identifier before any value has been assigned to it triggers a NameError (name '...' is not defined).",
          "wrongReasons": {
            "0": "Python never auto-initializes undefined variables to 0.",
            "2": "TypeError occurs when combining incompatible types (like '20' + 30), not when a variable name doesn't exist yet.",
            "3": "Python stops execution immediately on an undefined name rather than silently ignoring it."
          }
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
          "explanation": "No matter whether the user types letters, integers, or decimals, input() ALWAYS returns the entered keystrokes as a string (str).",
          "wrongReasons": {
            "0": "input() never returns an int automatically; you must convert it with int() or eval().",
            "1": "input() never returns a float automatically; you must convert it with float() or eval().",
            "3": "input() returns text like 'True' as a string, not a Boolean value."
          }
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
          "explanation": "In this course, eval() parses a numeric string and automatically converts it to an int (e.g., '5' -> 5) or a float (e.g., '5.2' -> 5.2).",
          "wrongReasons": {
            "1": "convert() is not a built-in Python function.",
            "2": "str() converts a number INTO a string—the reverse of converting a string into a number.",
            "3": "num() does not exist in Python's built-in functions."
          }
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
          "explanation": "Python is strongly typed and refuses to mix a string ('20') and an integer (30) with +, raising a TypeError instead of guessing.",
          "wrongReasons": {
            "0": "String concatenation ('2030') would only happen if both operands were strings: '20' + '30'.",
            "1": "Numeric addition (50) would only happen if both operands were numbers: 20 + 30 or int('20') + 30.",
            "2": "Python neither adds mismatched types nor converts the result into '50'."
          }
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
          "explanation": "Placing a backslash (\\) at the very end of a line tells Python's parser that the logical statement continues on the next physical line.",
          "wrongReasons": {
            "0": "Forward slash (/) is the float division operator, not a line-continuation symbol.",
            "2": "+ is the addition/concatenation operator and cannot continue an unparenthesized statement by itself.",
            "3": "% is the modulo (remainder) operator, not a line continuation character."
          }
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
          "explanation": "IPO stands for Input, Process, Output—the classic three-stage flow of taking data in, computing results, and displaying them.",
          "wrongReasons": {
            "0": "'Integer' is a single data type, whereas the 'I' in IPO stands for general Input.",
            "2": "'Program' and 'Operator' are not the stages of the IPO software model.",
            "3": "'Identifier' refers to variable/function names, not the Input stage of IPO."
          }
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
          "explanation": "Valid Python identifiers must start with a letter (A–Z, a–z) or an underscore (_), may contain letters/digits/underscores thereafter, and cannot be reserved keywords.",
          "wrongReasons": {
            "0": "Identifiers are strictly forbidden from starting with a digit (e.g., 2A is illegal).",
            "1": "Uppercase letters are completely legal in Python identifiers (e.g., ComputeArea or MAX_VALUE).",
            "3": "Special characters like @ and # are invalid inside identifiers (# even starts a comment)."
          }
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
          "explanation": "ComputeArea begins with a letter, contains only letters, and is not a reserved Python keyword—making it completely valid.",
          "wrongReasons": {
            "0": "2A is illegal because an identifier cannot begin with a numeric digit.",
            "1": "test# is illegal because # is a special character (and starts a comment in Python).",
            "2": "elif is a reserved Python keyword used in selection statements and cannot be used as an identifier."
          }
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
          "explanation": "Words like import, True, if, and elif are reserved Python keywords with fixed grammatical meanings, so Python forbids using them as variable names.",
          "wrongReasons": {
            "0": "None of these words contain special characters—they are purely alphabetic.",
            "1": "Identifier length has no minimum beyond 1 character (single-letter names like x or i are completely valid).",
            "3": "Starting with an underscore is optional, not required for variable names."
          }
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
          "explanation": "Chained assignments are right-associative (evaluated right-to-left): 1 is assigned to k first, then k's value to j, and finally j's value to i.",
          "wrongReasons": {
            "0": "i is on the far left and therefore receives the value last, not first.",
            "1": "j is assigned second—after k has already received 1.",
            "3": "Assignment has a defined right-to-left evaluation order; it is not unordered."
          }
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
          "explanation": "In Python, = is assignment, not algebraic equality: Python first evaluates the right-hand side (x + 1) using x's current value, then stores that new value back into x.",
          "wrongReasons": {
            "0": "Testing equality requires double equals (==), not a single equals sign (=).",
            "1": "x = x + 1 is completely valid and one of the most common counter-increment statements in programming.",
            "3": "Assignment updates x's value cleanly; it does not lock x from changing again."
          }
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
          "explanation": "x, y = y, x evaluates the entire right-hand side (y, x) first before unpacking and assigning both values simultaneously—swapping them cleanly without a temp variable.",
          "wrongReasons": {
            "0": "x = y = x simply copies x into y and back into x, losing y's original value.",
            "2": "swap() is not a built-in Python function.",
            "3": "x, y = x, y reassigns each variable back to itself, changing nothing."
          }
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
          "explanation": "By Python convention (PEP 8 and the textbook), named constants use ALL_CAPS with underscores separating words (e.g., MAX_VALUE, PI).",
          "wrongReasons": {
            "0": "camelCase (maxValue) is used for regular variables and functions in the textbook, not constants.",
            "2": "All lowercase is used for regular variable names, making constants indistinguishable from mutable variables.",
            "3": "Putting # in front turns the rest of the line into an ignored comment, not a valid constant name."
          }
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
          "explanation": "Following the textbook's naming convention, multi-word variables start with a lowercase letter and capitalize subsequent words in camelCase (interestRate).",
          "wrongReasons": {
            "0": "ALL_CAPS (INTEREST_RATE) is reserved for named constants, not regular variables.",
            "1": "Starting with an uppercase letter (PascalCase, InterestRate) is reserved for class names.",
            "3": "Interest_rate starts with a capital letter, violating the lowercase-start convention for variables."
          }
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
          "explanation": "A literal is a fixed value written directly into source code—such as numeric literals (1.0, 42) or string literals (\"Ahmad\").",
          "wrongReasons": {
            "0": "A variable is a symbolic name pointing to memory, not the raw value itself.",
            "2": "A keyword is a reserved language command (like if or while), not a data value like \"Ahmad\".",
            "3": "A function is a reusable block of executable code (like print() or round())."
          }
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
          "explanation": "The single slash (/) performs true float division and always returns a float—even when dividing evenly (e.g., 4 / 2 returns 2.0).",
          "wrongReasons": {
            "0": "// performs integer floor division, truncating the fractional part (e.g., 5 // 2 returns 2).",
            "1": "% computes the modulo (remainder after division), not a quotient.",
            "3": "** computes exponentiation (raising to a power)."
          }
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
          "explanation": "The floor-division operator (//) divides 5 by 2 (2.5) and discards the fractional part, returning the integer quotient 2.",
          "wrongReasons": {
            "0": "2.5 is the result of float division (5 / 2), not integer division (5 // 2).",
            "2": "// floors (rounds down) toward negative infinity; it never rounds 2.5 up to 3.",
            "3": "1 is the remainder from modulo (5 % 2), not the integer quotient."
          }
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
          "explanation": "The modulo operator (%) returns the remainder of integer division: 13 fits into 20 once (13 × 1 = 13), leaving a remainder of 20 − 13 = 7.",
          "wrongReasons": {
            "0": "1 is the integer quotient (20 // 13), not the remainder.",
            "1": "1.53... is the float quotient (20 / 13), not the modulo remainder.",
            "3": "13 is the divisor; a remainder from % 13 must always be strictly less than 13 (0 to 12)."
          }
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
          "explanation": "Double asterisks (**) compute exponentiation in Python (e.g., 2 ** 3 = 8 and 9 ** 0.5 = 3.0).",
          "wrongReasons": {
            "0": "In Python, ^ is the bitwise XOR operator, NOT exponentiation (a very common math-to-Python trap!).",
            "1": "A single asterisk (*) performs multiplication, not exponentiation.",
            "2": "// performs integer floor division."
          }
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
          "explanation": "Scientific notation literals in Python use e or E for ×10^power: 1.23456e2 equals 1.23456 × 10² = 123.456.",
          "wrongReasons": {
            "0": "^ is bitwise XOR in Python and causes a TypeError with floats; it does not represent scientific notation.",
            "2": "1.23456*10^2 is an invalid arithmetic expression (not a floating-point literal, and ^ is not exponentiation).",
            "3": "123456e-3 equals 123456 × 10⁻³ = 123.456 mathematically, but standard normalized scientific notation places one non-zero digit before the decimal (1.23456e2)."
          }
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
          "explanation": "Underflow happens when a floating-point value is closer to zero than the smallest representable positive float, so Python rounds it down to 0.0.",
          "wrongReasons": {
            "0": "Overflow is the opposite—when a number is too LARGE to fit in memory.",
            "2": "Truncation discards fractional digits (like int(5.9) -> 5), not tiny near-zero floating-point limits.",
            "3": "Type conversion explicitly or implicitly changes data types (e.g., int to float), not rounding tiny numbers to zero."
          }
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
          "explanation": "Binary IEEE 754 floating-point storage cannot represent decimals like 0.9 or 0.1 with exact finite bits, so 1.0 - 0.9 yields 0.09999999999999998.",
          "wrongReasons": {
            "0": "Exact 0.1 is what decimal math gives, but binary floating-point introduces a tiny rounding artifact.",
            "1": "Subtracting 0.9 from 1.0 is nowhere near the maximum float limit, so no OverflowError occurs.",
            "3": "Python keeps floats as floats during subtraction and never auto-truncates them to integer 0."
          }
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
          "explanation": "In Python's arithmetic precedence hierarchy (PEMDAS), Exponentiation (**) has higher precedence than multiplication, division, addition, or subtraction.",
          "wrongReasons": {
            "0": "Multiplication (*) sits below exponentiation (**) in operator precedence.",
            "1": "Float division (/) shares the same level as *, below exponentiation (**).",
            "3": "Addition (+) has the lowest precedence among these four arithmetic operators."
          }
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
          "explanation": "In mixed-type numeric expressions (int + float), Python performs implicit widening type conversion—promoting the integer to a float so no decimal precision is lost.",
          "wrongReasons": {
            "0": "Python supports mixed int/float arithmetic seamlessly without raising a TypeError (unlike mixing str and int).",
            "1": "Converting the float to an integer would destroy its fractional digits; Python widens int to float instead.",
            "3": "Python preserves the full floating-point decimal result rather than truncating it."
          }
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
          "explanation": "Augmented assignment combines the arithmetic operator immediately before the equals sign (variable += expr), so i += 8 is shorthand for i = i + 8.",
          "wrongReasons": {
            "0": "The left side of an assignment must be a single variable target, never an expression like i + 8.",
            "1": "Python does not have a ++ operator; i ++ 8 treats ++ as two unary plus signs or causes a SyntaxError.",
            "2": "i =+ 8 assigns positive (+8) to i, overwriting i with 8 instead of adding 8 to its old value."
          }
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
          "explanation": "Augmented assignment operators have the lowest precedence: Python evaluates the ENTIRE right-hand expression (4 + 5.5 * 1.5 = 12.25) first, then computes x = x / 12.25.",
          "wrongReasons": {
            "0": "If /= ran first, it would compute (x / 4) + 5.5 * 1.5—which is wrong because assignment always happens last.",
            "1": "Augmented assignment does not share precedence with multiplication; it waits until all arithmetic on the right completes.",
            "3": "Exponentiation is near the top of precedence, whereas assignment is at the very bottom."
          }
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
          "explanation": "int(5.6) truncates (chops off) everything after the decimal point without rounding, returning the integer 5.",
          "wrongReasons": {
            "0": "Rounding 5.6 up to 6 is what round(5.6) does—int() always truncates toward zero.",
            "2": "Converting a valid float to an int is a core feature of int() and never raises a TypeError.",
            "3": "int(x) returns a brand-new integer value; it leaves the original variable untouched unless reassigned."
          }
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
          "explanation": "Python 3 uses banker's rounding (round half to even): exact .5 ties always round to the nearest EVEN integer, so both 6.5 and 5.5 round to 6.",
          "wrongReasons": {
            "0": "Truncating 6.5 -> 6 and 5.5 -> 5 is what int() does, not round().",
            "1": "Rounding both .5 ties upward (7 and 6) is traditional schoolbook rounding, not Python 3's round-half-to-even rule.",
            "3": "7 and 5 are both odd integers—the exact opposite of Python 3's round-half-to-even rule."
          }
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
          "explanation": "Numbers in Python are immutable, so int(x) and round(x) return new converted values without modifying x unless you explicitly write x = int(x) or x = round(x).",
          "wrongReasons": {
            "0": "Calling int(x) alone leaves x's stored value and data type completely unchanged.",
            "2": "Whether a number is odd or even never makes int() or round() mutate the original variable.",
            "3": "Augmented assignment cannot even be placed inside a function argument, and the functions never mutate variables in place."
          }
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
          "explanation": "int(\"003\") safely parses base-10 numeric strings with leading zeros and returns 3, whereas eval(\"003\") fails.",
          "wrongReasons": {
            "1": "eval(\"003\") raises a SyntaxError in Python 3 because leading zeros are forbidden in Python integer literals.",
            "2": "str(\"003\") simply keeps it as the string \"003\" without converting it to a number.",
            "3": "round(\"003\") raises a TypeError because round() only works on numeric types, not strings."
          }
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
          "explanation": "The modulo operator (%) gives the remainder after dividing by 2: n % 2 == 0 means n is even, while n % 2 == 1 means n is odd.",
          "wrongReasons": {
            "0": "Float division (/) yields halves like 3.5 or 4.0, not a simple 0 or 1 remainder.",
            "1": "Integer floor division (//) returns the quotient (how many times 2 fits), not whether a remainder is left over.",
            "3": "Exponentiation (**) raises a number to a power and does not test divisibility."
          }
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
          "explanation": "Mathematically, √x = x^(1/2) = x^0.5, so in Python you compute a square root using the exponentiation operator: (expression) ** 0.5.",
          "wrongReasons": {
            "0": "Multiplying by 0.5 divides the value in half rather than taking its square root.",
            "1": "//= performs floor division and assignment, not a square root.",
            "3": "% computes the integer remainder of division, unrelated to square roots."
          }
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
          "explanation": "max() is one of Python's core built-in functions (alongside min(), abs(), pow(), round()), so it is always available without importing any module.",
          "wrongReasons": {
            "0": "exp() lives inside the math module (math.exp()) and raises a NameError unless you import math first.",
            "1": "sin() is part of the math module (math.sin()), not a standalone built-in function.",
            "3": "ceil() requires importing the math module (math.ceil())."
          }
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
          "explanation": "pow(2, 3) raises the base (2) to the exponent (3): 2 × 2 × 2 = 8 (equivalent to 2 ** 3).",
          "wrongReasons": {
            "0": "5 is the sum (2 + 3), not exponentiation.",
            "1": "6 is the product (2 * 3), not 2 raised to the 3rd power.",
            "3": "9 is 3 ** 2 (pow(3, 2))—argument order matters in pow(base, exp)."
          }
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
          "explanation": "Python 3 uses Banker's Rounding ('round half to even'): whenever a value sits exactly halfway between two integers (.5), round() returns the nearest even integer (4.5 -> 4, 5.5 -> 6).",
          "wrongReasons": {
            "0": "Always rounding .5 upward is traditional school arithmetic, not Python 3's round-half-to-even rule (e.g., round(4.5) is 4, not 5).",
            "1": "Always rounding down describes math.floor() (and int() for positive numbers), not round() (e.g., round(5.5) is 6, not 5).",
            "3": "Truncating the decimal part is what int(x) does, whereas round(x) rounds to the nearest integer."
          }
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
          "explanation": "round(5.466, 2) keeps 2 decimal places; since the 3rd decimal digit is 6 (>= 5), the hundredths digit rounds up from 6 to 7, yielding 5.47.",
          "wrongReasons": {
            "0": "5.4 truncates to 1 decimal place instead of rounding to 2.",
            "1": "5.46 truncates the trailing 6 rather than rounding up.",
            "3": "5.5 rounds to 1 decimal place (round(5.466, 1)), not 2 decimal places."
          }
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
          "explanation": "Python uses the 'import' keyword (import math) to load the standard math module and access functions like math.sin() and math.sqrt().",
          "wrongReasons": {
            "0": "'include' (#include) is C/C++ preprocessor syntax, not valid Python.",
            "2": "'load' is not a Python keyword for importing modules.",
            "3": "'using' is C++/C# namespace syntax and raises a SyntaxError in Python."
          }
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
          "explanation": "math.ceil(x) (ceiling) rounds x UP toward positive infinity to the smallest integer >= x (e.g., math.ceil(2.1) -> 3, math.ceil(-2.1) -> -2).",
          "wrongReasons": {
            "0": "Rounding down to the nearest integer <= x is performed by math.floor(x), the opposite of ceil().",
            "2": "Returning the absolute value is done by abs(x) or math.fabs(x).",
            "3": "Computing the square root is done by math.sqrt(x) or x ** 0.5."
          }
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
          "explanation": "math.floor(x) returns the largest integer <= x (moving left on the number line). Because -3 < -2.1 < -2, flooring -2.1 yields -3.",
          "wrongReasons": {
            "0": "-2 is GREATER than -2.1—that is what int(-2.1) or math.ceil(-2.1) returns, not math.floor(-2.1).",
            "2": "math.floor() always returns an integer, never an unchanged decimal like -2.1.",
            "3": "math.floor() never flips a negative number to positive."
          }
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
          "explanation": "All trigonometric functions in Python's math module (sin, cos, tan) expect angles in radians—use math.radians(deg) to convert from degrees first.",
          "wrongReasons": {
            "0": "Passing degrees directly (e.g., math.sin(90)) treats 90 as 90 radians, giving the wrong answer unless converted with math.radians(90).",
            "2": "Gradients (gradians) are not used by Python's math library.",
            "3": "Pi is a mathematical constant (math.pi ≈ 3.14159), not a unit of angle measurement."
          }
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
          "explanation": "Unlike C++ or Java, Python has no separate char data type—a single character like 'A' is simply a str object of length 1.",
          "wrongReasons": {
            "0": "Python does not have a built-in char primitive type.",
            "2": "Characters have ASCII/Unicode integer codes accessible via ord(), but they are stored as 1-character strings, not raw integers.",
            "3": "Escape sequences (like \\n or \\t) are only special notations for non-printable/special characters inside strings."
          }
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
          "explanation": "ord(ch) ('ordinal') takes a single-character string and returns its integer ASCII/Unicode code point (e.g., ord('a') returns 97, ord('A') returns 65).",
          "wrongReasons": {
            "0": "String length is returned by len(), and a single character always has length 1 anyway.",
            "1": "Converting a numeric code back into a character is the reverse function: chr(code).",
            "3": "Checking if a character is alphabetic is done by ch.isalpha(), not ord()."
          }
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
          "explanation": "Lowercase letters are stored consecutively in ASCII: 'a' is 97, so 98 is the very next letter 'b', and chr(98) converts that code back to the character 'b'.",
          "wrongReasons": {
            "0": "'a' corresponds to ASCII code 97, not 98.",
            "1": "Uppercase 'A' starts at ASCII 65 (uppercase 'B' is 66), well below lowercase codes.",
            "3": "chr() converts an integer into a 1-character string, never returning the integer 98 unchanged."
          }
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
          "explanation": "\\n stands for newline (linefeed), moving output to the start of the next line.",
          "wrongReasons": {
            "0": "\\t inserts a horizontal tab space, not a newline.",
            "1": "\\r is carriage return (moves cursor back to the start of the current line without advancing to a new line).",
            "3": "\\b is backspace (moves the cursor back one character)."
          }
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
          "explanation": "Inside a double-quoted string, \\\" escapes the inner double quote so Python prints it as a literal character instead of ending the string early.",
          "wrongReasons": {
            "1": "\\\\ prints a single literal backslash character (\\), not a double quote.",
            "2": "\\q is not a recognized Python escape sequence.",
            "3": "Double quotes can easily be printed inside double-quoted strings by escaping them with \\\"."
          }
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
          "explanation": "The \\t escape sequence renders as a horizontal tab character, separating ABC and DEF with a tab gap.",
          "wrongReasons": {
            "0": "A newline would require \\n, not \\t.",
            "2": "A literal backslash would require \\\\, not \\t.",
            "3": "ABDEF would happen with a backspace (\"ABC\\bDEF\") deleting the 'C', not with \\t."
          }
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
          "explanation": "print() defaults to end=\"\\n\" (advancing to a new line); passing end=\"\" overrides that terminator so the next print stays on the same line.",
          "wrongReasons": {
            "0": "break is a loop-exit keyword and is not a valid print() parameter (using it raises a SyntaxError).",
            "1": "newline is not a keyword argument accepted by print() and raises a TypeError.",
            "3": "stop is not a valid parameter of Python's print() function."
          }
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
          "explanation": "str(value) converts numbers (or other objects) into strings so they can be concatenated with text or formatted as strings.",
          "wrongReasons": {
            "0": "Reading text from the console is done by input(), not str().",
            "1": "Evaluating a string as a math expression is done by eval(), not str().",
            "3": "Right-justifying text within a field width is done by format(text, \">20s\"), not str()."
          }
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
          "explanation": "When both operands are strings, + acts as the string concatenation operator, joining them end-to-end into \"Welcome to Python\".",
          "wrongReasons": {
            "0": "A TypeError only occurs when mixing a string with a non-string (e.g., \"Age: \" + 20), not when adding two strings.",
            "1": "+ joins the text contents; adding lengths would require len(s1) + len(s2).",
            "3": "Concatenation preserves every character—including spaces—verbatim."
          }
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
          "explanation": "input() reads the user's keyboard entry and always returns it verbatim as a raw string without any numeric conversion.",
          "wrongReasons": {
            "0": "eval() parses and evaluates a string as a Python expression/number—it does not read from the keyboard and would try to convert digits into numbers.",
            "2": "str() converts an already-existing value into a string; it cannot read input from the user.",
            "3": "ord() returns the integer ASCII code of a single character."
          }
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
          "explanation": "A trailing backslash (\\) at the end of a line explicitly tells the Python interpreter that the statement continues on the next physical line.",
          "wrongReasons": {
            "1": "Forward slash (/) is the float division operator, not a line-continuation symbol.",
            "2": "+ is an arithmetic/concatenation operator; at the end of an unparenthesized line it causes a SyntaxError.",
            "3": "& is the bitwise AND operator, not a line-continuation character."
          }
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
          "explanation": "In \"10.2f\", 10 is the total field width, .2 is the precision (digits after the decimal), and f is the floating-point conversion code.",
          "wrongReasons": {
            "0": "The field width is specified by the leading number 10, not the letter f.",
            "1": "f indicates fixed-point floating-point display, not the word 'Function'.",
            "2": "f stands specifically for floating-point format (contrast d for decimal integer, s for string, % for percentage)."
          }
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
          "explanation": "In \"10.2f\", 10 sets the minimum total character width of the output string (counting digits, sign, decimal point, and leading padding spaces).",
          "wrongReasons": {
            "0": "The number of digits after the decimal point is controlled by the .2 precision part, not the 10.",
            "2": "Format specifiers only change how a number is displayed; they never multiply the underlying value by 10.",
            "3": "10 is the TOTAL width (value + padding), not the exact number of spaces prepended."
          }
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
          "explanation": "The % format conversion code automatically multiplies the number by 100, rounds to the requested decimal places, and appends a '%' sign (0.53457 -> '    53.46%').",
          "wrongReasons": {
            "0": "Dividing by 100 would go the wrong way—decimals like 0.53 must be multiplied by 100 to display as 53%.",
            "2": "Modulo remainder is the % arithmetic operator, not the % presentation code inside format().",
            "3": "The .2 in \"10.2%\" keeps 2 decimal places (with rounding); it does not truncate the decimal point."
          }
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
          "explanation": "By default in Python's format(), numeric values (int and float) are right-justified inside their allocated field width so decimal points and columns line up neatly.",
          "wrongReasons": {
            "0": "Left-justification is the default for strings (s), not for numbers (d, f, e, %).",
            "1": "Centering requires explicitly adding the ^ alignment modifier (e.g., \"^10.2f\").",
            "3": "format() always applies an explicit default alignment (right for numbers, left for strings) whenever a width is given."
          }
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
          "explanation": "Think of the arrow direction: < points left to force left-justification within the field width (e.g., format(57.4, \"<10.2f\")).",
          "wrongReasons": {
            "0": "> points right and forces right-justification.",
            "1": "^ centers the item within its field width.",
            "3": "= places padding after the sign (+/-) before digits, rather than left-justifying the item."
          }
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
          "explanation": "The conversion code d ('decimal integer') formats base-10 integers inside format() (e.g., format(42, \"5d\")).",
          "wrongReasons": {
            "0": "i is not a valid Python format() conversion code (using it raises a ValueError).",
            "1": "s is the conversion code for strings, not integers.",
            "3": "f formats numbers as floating-point decimals with fractional digits, not plain decimal integers."
          }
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
          "explanation": "Unlike numbers (which default to right-aligned), strings formatted with the s specifier are left-justified within their field width by default.",
          "wrongReasons": {
            "0": "Right-justification is the default for numbers; strings require '>' to right-justify.",
            "2": "Centering is never the default—it requires explicitly adding '^'.",
            "3": "When a wider width is specified (like \"20s\"), Python pads with trailing spaces to reach 20 characters rather than shrinking to word length."
          }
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
          "explanation": "The '>' alignment modifier overrides strings' default left alignment, placing \"Python\" at the right edge of a 20-character field (14 leading spaces + 6 letters).",
          "wrongReasons": {
            "0": "Left-justification would be the default (\"20s\") or \"<20s\", not \">20s\".",
            "2": "Centering uses '^' (\"^20s\"), not '>'.",
            "3": "Strings fully support alignment modifiers (<, >, ^) inside format() without any syntax error."
          }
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
          "explanation": "Because computers store floats in binary (IEEE 754), 2.675 is actually stored as ~2.6749999999999998 (slightly under halfway), so round(2.675, 2) rounds down to 2.67.",
          "wrongReasons": {
            "0": "This is expected IEEE 754 binary floating-point behavior across all modern programming languages, not a Python syntax bug.",
            "1": "round() performs rounding (not truncation)—for example, round(5.466, 2) correctly rounds up to 5.47.",
            "3": "round(2.675, 2) definitely uses the precision parameter 2 to produce 2 decimal places."
          }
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
          "explanation": "The built-in abs(-5) preserves the input's integer type and returns int 5, whereas math.fabs(-5) always converts the result to float 5.0.",
          "wrongReasons": {
            "0": "math.fabs() stands for 'float absolute value' and ALWAYS returns a float (e.g., 5.0 even for integer -5).",
            "2": "math.floor() rounds downward (e.g., math.floor(-5) returns -5, not +5).",
            "3": "ord() returns the ASCII code of a character, not an absolute value."
          }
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
          "explanation": "\\b is the backspace escape sequence, shifting the cursor back one character position.",
          "wrongReasons": {
            "0": "A literal backslash is represented by \\\\, not \\b.",
            "1": "Blank spaces are typed directly or inserted as tabs with \\t, not \\b.",
            "3": "\\b has nothing to do with binary code representation."
          }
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
          "explanation": "Selection statements (if, if-else, if-elif-else) let a program evaluate conditions and choose which branch of statements to execute.",
          "wrongReasons": {
            "0": "Assignment statements (=) simply store values in variables without branching.",
            "1": "Iteration statements (while, for loops) repeat a block of code rather than choosing among alternative branches.",
            "3": "Import statements load external modules (like math or random) into your script."
          }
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
          "explanation": "A Boolean expression uses relational or logical operators (like x > 5 or a == b) and always evaluates strictly to either True or False.",
          "wrongReasons": {
            "0": "Generating random numbers is handled by the random module, not Boolean expressions.",
            "2": "Assigning strings uses an assignment statement (=), not a Boolean expression.",
            "3": "Truncating floating-point numbers is performed by int(), not Boolean expressions."
          }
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
          "explanation": "Double equals (==) is Python's relational comparison operator for testing whether two values are equal.",
          "wrongReasons": {
            "0": "Single equals (=) is the assignment operator—using it where a comparison is expected causes a SyntaxError.",
            "2": "!= tests 'not equal to', the opposite of equality.",
            "3": "<= tests 'less than or equal to', not strict equality."
          }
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
          "explanation": "Writing if x = 5: instead of if x == 5: is a classic beginner pitfall because = assigns a value rather than comparing, causing an immediate SyntaxError.",
          "wrongReasons": {
            "0": "Choosing >= vs. > is an inequality boundary mistake, not an equality-comparison pitfall.",
            "2": "Comparing a string to a boolean with == is legal in Python (it simply returns False) and is not the main equality pitfall.",
            "3": "Boolean types (True/False) are built right into Python—there is no 'boolean module' to import."
          }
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
          "explanation": "In Python, bool is a subclass of int where int(True) == 1 and int(False) == 0.",
          "wrongReasons": {
            "0": "True is represented as +1 (never -1); only False is 0.",
            "2": "False is 0 (not -1); in fact, bool(-1) evaluates to True!",
            "3": "This swaps the two values—True is 1 and False is 0."
          }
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
          "explanation": "In Python's truthiness rules for numbers, ONLY zero (0 or 0.0) converts to False; every non-zero number (positive or negative) converts to True.",
          "wrongReasons": {
            "0": "-1 is non-zero, so bool(-1) returns True (negative numbers are NOT False!).",
            "1": "1 is non-zero (and equals True internally), so bool(1) returns True.",
            "3": "15 is non-zero, so bool(15) returns True."
          }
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
          "explanation": "random.randint(a, b) returns a random integer N satisfying a <= N <= b, meaning BOTH endpoints a and b are inclusive.",
          "wrongReasons": {
            "1": "random.randrange(a, b) EXCLUDES the upper endpoint b (returns a <= N < b).",
            "2": "random.random() takes ZERO arguments and returns a float in [0.0, 1.0)—passing (a, b) raises a TypeError.",
            "3": "random.int() does not exist in Python's random module."
          }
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
          "explanation": "random.randint(0, 10) can return 0 through 10 inclusive (11 possible values), whereas random.randrange(0, 10) mirrors range(0, 10) and stops at 9 (excluding 10).",
          "wrongReasons": {
            "0": "Both randint() and randrange() generate integers—neither generates floats.",
            "2": "This reverses the endpoint behavior: randint includes 10, while randrange excludes 10.",
            "3": "They differ by the upper boundary (10 is possible with randint, impossible with randrange)."
          }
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
          "explanation": "random.random() returns a random floating-point number in the half-open interval [0.0, 1.0): 0.0 is possible, while 1.0 is strictly excluded.",
          "wrongReasons": {
            "0": "random.random() never produces values >= 1.0.",
            "1": "1.0 is strictly excluded (< 1.0), not <= 1.0.",
            "3": "random.random() never returns negative numbers; its minimum is 0.0."
          }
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
          "explanation": "Multiplying random.random() by the width (b - a) produces a float in [0, b - a), and adding the starting floor a shifts it cleanly into [a, b).",
          "wrongReasons": {
            "0": "a * random.random() * b scales from 0 up to a*b instead of starting at a and ending at b.",
            "2": "(a + b) * random.random() spans [0, a + b) rather than [a, b).",
            "3": "random.random() accepts no arguments; passing (a, b) causes a TypeError (use random.uniform(a, b) or the scaling formula)."
          }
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
          "explanation": "In standard flowcharting, a Diamond represents a Boolean condition/decision where control branches along True or False paths.",
          "wrongReasons": {
            "0": "An Oval is the terminal symbol for Start and End.",
            "1": "A Rectangle represents a sequential processing step or calculation.",
            "3": "A Parallelogram represents Input or Output operations."
          }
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
          "explanation": "A one-way if statement runs its indented body if and only if the Boolean condition evaluates to True.",
          "wrongReasons": {
            "0": "When the condition is False, the if block is skipped completely.",
            "1": "If it ran regardless of the condition, the if statement would have no selective effect.",
            "3": "Valid syntax/parsing allows the program to run, but execution of the if block still depends strictly on the condition evaluating to True at runtime."
          }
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
          "explanation": "Python defines the body of an if statement by indenting all statements inside the block by the same consistent number of spaces (typically 4 spaces).",
          "wrongReasons": {
            "0": "Curly braces {} delimit blocks in C++/Java/JavaScript, NOT in Python (where {} creates a dictionary or set).",
            "2": "Python uses a colon (:) after the if condition—not a semicolon—and still relies on indentation for block membership.",
            "3": "Parentheses wrap expressions or tuples, not multi-statement if blocks."
          }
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
          "explanation": "With no else branch, a False condition in a one-way if statement simply skips the indented block and continues with the next statement after it.",
          "wrongReasons": {
            "0": "A False condition is completely normal runtime behavior and never causes a SyntaxError.",
            "1": "Executing the body on False would defeat the entire purpose of an if statement.",
            "3": "Python never auto-generates an else block—nothing happens when the if branch is skipped."
          }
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
          "explanation": "A two-way if-else statement guarantees mutually exclusive execution: the if block runs when True, and the else block runs when False.",
          "wrongReasons": {
            "0": "A one-way if statement has no alternative branch when the condition is False.",
            "1": "Nested if statements put one if inside another for multi-level conditions, rather than a simple True/False fork.",
            "3": "A conditional expression picks between two single values inline, whereas a two-way if-else statement executes blocks of actions."
          }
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
          "explanation": "A multi-way if-elif-else chain checks multiple mutually exclusive conditions sequentially at a single clean indentation level.",
          "wrongReasons": {
            "0": "A single if-else only handles two outcomes (True vs. False).",
            "1": "Nested if statements can handle multiple cases, but they force progressively deeper rightward indentation that hurts readability.",
            "3": "Sequential independent if statements test every condition separately (multiple could fire) and do not behave as mutually exclusive alternatives."
          }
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
          "explanation": "Python evaluates if-elif-else strictly top-to-bottom and stops at the first True branch—so an elif condition is tested ONLY if every preceding if/elif condition was False.",
          "wrongReasons": {
            "0": "Conditions are never evaluated in parallel; order matters because earlier True branches short-circuit the rest.",
            "2": "Testing every condition regardless of prior matches is what separate sequential if statements do, not elif.",
            "3": "The else block is the final fallback and runs last only if all if and elif conditions failed."
          }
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
          "explanation": "Because Python uses whitespace alone to mark block boundaries, accidental indentation mismatches either raise an IndentationError or silently execute lines outside the intended if/else block.",
          "wrongReasons": {
            "0": "Python allows as many elif clauses as your logic needs without error.",
            "1": "Selection statements do not require importing the math module.",
            "3": "Capital letters in variable names are completely legal (as long as you are consistent with case sensitivity)."
          }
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
          "explanation": "Floating-point numbers are binary approximations (e.g., 1.0 - 0.9 == 0.09999999999999998 != 0.1), so direct == comparisons can unexpectedly return False—check abs(a - b) < EPSILON instead.",
          "wrongReasons": {
            "0": "Python does support == on floats syntactically; the problem is mathematical inaccuracy, not lack of support.",
            "1": "== performs an exact bit-level value comparison and never auto-rounds numbers.",
            "3": "Comparing floats never causes a memory overflow; it simply evaluates to False when tiny rounding errors differ."
          }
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
          "explanation": "Any statement that runs identically in both the if and else branches doesn't depend on the condition—factor it out right after the if-else block to keep code DRY and maintainable.",
          "wrongReasons": {
            "0": "Deleting the else block would remove the unique alternative logic that actually belongs in else.",
            "2": "Duplicating code even more times creates maintenance bugs whenever that logic needs to change.",
            "3": "A while loop repeats code; it does not eliminate duplicated statements inside a selection branch."
          }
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
          "explanation": "A chained if-elif-else maps a continuous numeric score (like BMI) cleanly into mutually exclusive ranges (Underweight, Normal, Overweight, Obese) in order.",
          "wrongReasons": {
            "0": "Deeply nested if statements work in theory but create cluttered, hard-to-read staircase indentation.",
            "2": "A single one-way if can only test one threshold, not four distinct BMI categories.",
            "3": "eval() converts strings to numbers; it is not a selection structure."
          }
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
          "explanation": "The logical conjunction 'and' returns True if and only if BOTH the left and right operands evaluate to True.",
          "wrongReasons": {
            "0": "'or' returns True as soon as at least one operand is True.",
            "1": "'not' is a unary operator that negates a single Boolean operand.",
            "3": "== tests whether two operands are equal—for example, False == False returns True even though neither operand is True."
          }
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
          "explanation": "The logical disjunction 'or' returns True whenever AT LEAST ONE operand is True (and False only when both operands are False).",
          "wrongReasons": {
            "0": "'and' requires BOTH operands to be True.",
            "2": "'not' only takes a single operand and flips its truth value.",
            "3": "!= checks inequality—True != True is False even though both operands are True."
          }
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
          "explanation": "For A and B, if A is False the entire conjunction can never be True, so Python short-circuits immediately to False without even evaluating B.",
          "wrongReasons": {
            "0": "Python always evaluates the left operand first (left-to-right).",
            "1": "If the left operand of 'and' is True, Python MUST still evaluate the right operand to know whether the whole expression is True or False.",
            "3": "Short-circuiting works by skipping unnecessary evaluation, not by converting booleans to integers."
          }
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
          "explanation": "For A or B, as soon as A evaluates to True the overall disjunction is guaranteed True, so Python short-circuits and skips evaluating B.",
          "wrongReasons": {
            "0": "If the left operand of 'or' is False, Python MUST evaluate the right operand to see if it is True.",
            "2": "'or' never negates its operands; negation is performed by 'not'.",
            "3": "Boolean expressions are evaluated immediately when reached during execution, never delayed to program end."
          }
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
          "explanation": "De Morgan's Law states that pushing 'not' inside parentheses negates each operand AND flips 'and' into 'or': not (A and B) ≡ (not A) or (not B).",
          "wrongReasons": {
            "0": "Forgetting to flip 'and' to 'or' breaks equivalence—for example, if A=True and B=False, not(A and B) is True, but (not A and not B) is False.",
            "1": "Both operands must be negated when distributing 'not'; leaving condition2 unnegated changes the truth table.",
            "3": "Dropping 'not' completely reverses the meaning when both conditions are True."
          }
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
          "explanation": "By De Morgan's Law, distributing 'not' over an 'or' negates both operands AND flips 'or' into 'and': not (A or B) ≡ (not A) and (not B).",
          "wrongReasons": {
            "1": "Forgetting to flip 'or' into 'and' breaks equivalence whenever one operand is True and the other is False.",
            "2": "Dropping the negation gives the opposite meaning when both conditions are True.",
            "3": "Only negating condition2 leaves condition1 unnegated and fails to flip 'or' to 'and'."
          }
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
          "explanation": "A year is a leap year if it is divisible by 4 AND NOT a century year (year % 4 == 0 and year % 100 != 0), OR if it is divisible by 400 (year % 400 == 0).",
          "wrongReasons": {
            "0": "year % 100 == 0 and year % 400 != 0 are both inverted—this would mark 1900 (not leap) as leap and exclude regular years like 2024.",
            "1": "Using 'and (year % 400 == 0)' requires EVERY leap year to be divisible by 400, rejecting normal leap years like 2024.",
            "2": "Using float division (/) instead of modulo (%) tests whether year / 4 equals 0 (only true when year == 0), not divisibility."
          }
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
          "explanation": "Python's ternary conditional expression places the True value first, followed by 'if condition else' and the False value: expression1 if boolean-expression else expression2.",
          "wrongReasons": {
            "0": "Colons (:) belong to full if/else statement blocks, not inline conditional expressions.",
            "2": "condition ? expr1 : expr2 is C/C++/Java/JavaScript ternary syntax—it raises a SyntaxError in Python.",
            "3": "Putting 'else' before 'if' violates Python's conditional expression grammar."
          }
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
          "explanation": "When x = -5, the condition x > 0 (-5 > 0) evaluates to False, so the conditional expression selects the 'else' branch and assigns -1 to y.",
          "wrongReasons": {
            "0": "1 is only selected when x > 0 is True.",
            "1": "0 does not appear as either output option in this conditional expression.",
            "3": "-5 is the value of x, not the else result (-1) assigned to y."
          }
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
          "explanation": "Exponentiation (**) sits above *, /, +, -, relational operators, and all logical operators (not, and, or) in Python's precedence table.",
          "wrongReasons": {
            "0": "Multiplication (*) is evaluated after exponentiation (**).",
            "1": "Logical negation (not) has much lower precedence than all arithmetic and relational operators.",
            "3": "Addition (+) is evaluated after both exponentiation (**) and multiplication (*)."
          }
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
          "explanation": "Among Python's three logical operators, 'not' binds tightest (highest), followed by 'and', and 'or' is evaluated last (lowest).",
          "wrongReasons": {
            "0": "'not' has higher precedence than both 'and' and 'or', never lowest.",
            "2": "This reverses the entire hierarchy—'or' is lowest and 'not' is highest.",
            "3": "'and' has higher precedence than 'or' (just like multiplication comes before addition)."
          }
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
          "explanation": "When two adjacent operators share identical precedence (like - and +, or * and /), operator associativity defines whether Python groups them left-to-right or right-to-left.",
          "wrongReasons": {
            "0": "Python never orders operator evaluation alphabetically.",
            "1": "Expression evaluation in Python is 100% deterministic—never randomized.",
            "3": "Short-circuit rules only decide whether to skip the right operand of 'and'/'or', not how equal-precedence arithmetic operators group."
          }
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
          "explanation": "Nearly all binary operators in Python evaluate left-to-right, EXCEPT assignment operators (a = b = 1) and exponentiation (2 ** 3 ** 2 = 2 ** 9 = 512), which are right-associative.",
          "wrongReasons": {
            "0": "Relational operators are evaluated left-to-right (or chained like a < b < c).",
            "2": "Logical operators 'and' and 'or' are strictly left-associative (essential for short-circuit evaluation).",
            "3": "Integer division (//) and modulo (%) are left-associative along with * and /."
          }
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
          "explanation": "Logic flaws that allow code to run without crashing while producing incorrect or unintended outputs are classically termed 'bugs'.",
          "wrongReasons": {
            "0": "Syntax errors are grammar mistakes caught before the program runs.",
            "1": "Runtime errors are execution-time crashes (like ZeroDivisionError), not silent logic errors.",
            "3": "Exceptions are runtime error objects raised when an illegal operation happens during execution."
          }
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
          "explanation": "For large, complex codebases, an IDE's integrated debugger (like PyCharm's) is far more efficient than scattering print() calls because it lets you set breakpoints, step line-by-line, and inspect every variable live.",
          "wrongReasons": {
            "1": "Reinstalling the interpreter never fixes logic bugs in your own program.",
            "2": "Adding unnecessary nested if statements makes code more complex and harder to debug.",
            "3": "Comments are ignored at runtime, so deleting them has zero effect on finding bugs."
          }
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
          "explanation": "A debugger is a diagnostic inspection tool—it lets you step, pause at breakpoints, and watch variables, but it CANNOT automatically invent new algorithms to fix your logic.",
          "wrongReasons": {
            "0": "Stepping through a single statement at a time (Step Over / Step Into) is a core debugger feature.",
            "2": "Setting breakpoints to pause execution at specific lines is one of the primary uses of a debugger.",
            "3": "Displaying and watching live variable values in memory is a central capability of IDE debuggers."
          }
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
          "explanation": "A loop construct automates repetition by repeatedly running a block of statements as long as a condition remains True or across every item in a sequence.",
          "wrongReasons": {
            "0": "Evaluating a single Boolean comparison once to choose a branch is what an if statement does, not a loop.",
            "2": "Converting floating-point numbers into integers is done by int() or round(), not loops.",
            "3": "Loops control repetition and have nothing to do with locking permanent constants."
          }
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
          "explanation": "A while loop is condition-controlled (it keeps repeating while a Boolean expression stays True), whereas a for loop is count/sequence-controlled (it iterates over a predetermined sequence or range).",
          "wrongReasons": {
            "0": "This reverses the two loop types—while is condition-controlled and for is count-controlled.",
            "2": "while loops do not require a fixed count; they frequently use sentinel values or user confirmation.",
            "3": "Both while and for are built-in Python keywords that never require importing the math module."
          }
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
          "explanation": "One complete single execution of the statements inside a loop body is formally called an iteration.",
          "wrongReasons": {
            "0": "A sentinel is a special input value (like 0 or -1) used to signal the end of a loop, not one pass of the body.",
            "1": "Associativity governs evaluation direction for equal-precedence operators, unrelated to loop terminology.",
            "3": "A sequence is a collection of items (like range(5) or a string) that a for loop iterates over."
          }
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
          "explanation": "A while loop checks its continuation condition before each iteration; once it evaluates to False, the loop exits immediately and execution resumes at the first statement after the loop.",
          "wrongReasons": {
            "0": "Python's while loop is a pre-test loop—it does NOT run one extra final time after the condition turns False.",
            "2": "Loop control variables keep their final value after the loop ends; Python never resets them to zero automatically.",
            "3": "A False loop condition is the normal way every while loop stops—it never raises a SyntaxError."
          }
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
          "explanation": "The loop starts at i = 1 and adds i while i < 10, so it sums 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45 (stopping when i becomes 10).",
          "wrongReasons": {
            "0": "55 would be the sum from 1 to 10 inclusive (while i <= 10:), but i < 10 excludes 10.",
            "2": "36 is the sum of 1 through 8 only—it misses i = 9, which still satisfies 9 < 10.",
            "3": "10 is the final value of i after the loop finishes, not the accumulated sum."
          }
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
          "explanation": "Because i = i + 1 is unindented outside the while block, only sum = sum + i runs inside the loop; i stays stuck at 1 forever, so i < 10 never becomes False.",
          "wrongReasons": {
            "0": "Initializing sum = 0 is completely correct for an accumulator; starting at 1 would inflate the sum by 1.",
            "1": "The < relational operator is standard and completely valid in while conditions.",
            "3": "Placing print() outside the loop is intentional so the total prints once at the end—it does not cause an infinite loop."
          }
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
          "explanation": "In PyCharm's Run tool window, clicking the red square Stop button immediately interrupts and terminates a runaway infinite loop.",
          "wrongReasons": {
            "0": "Pressing Enter in the console only sends blank input lines if the program is waiting for input(); it cannot stop an infinite loop.",
            "2": "Typing 'break' into the output console does nothing because 'break' is Python source code, not an interactive terminal kill command.",
            "3": "Python never auto-skips an infinite loop after 10 seconds—it runs until stopped manually or the process is killed."
          }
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
          "explanation": "Starting at count = 0 with count <= 100 runs for 0, 1, 2, ..., 100—which is 101 times instead of 100, a textbook off-by-one error (fix: use count < 100).",
          "wrongReasons": {
            "0": "Underflow occurs when a floating-point number is too close to zero to represent in memory, not from loop boundary mistakes.",
            "1": "while count <= 100: is completely valid Python syntax—it is a logic (off-by-one) error, not a syntax error.",
            "3": "A sentinel error involves mishandling a special termination input value, not miscounting a counter boundary by 1."
          }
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
          "explanation": "Section 5.2 recommends three structured steps: (1) identify the statements to repeat, (2) wrap them inside a while True: loop, and (3) replace True with the proper continuation condition and add control statements.",
          "wrongReasons": {
            "0": "Removing indentation breaks Python's loop block syntax completely.",
            "2": "You do not start with a for loop and convert it to a while loop with break as the general design strategy.",
            "3": "Not every loop needs a sentinel value or the random module."
          }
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
          "explanation": "Coding incrementally means first writing and verifying the core logic for ONE pass (without any loop), then wrapping that working code inside a loop to repeat it.",
          "wrongReasons": {
            "0": "Writing inner nested loops before the outer structure is not what incremental loop coding means.",
            "2": "Incrementing variables by 2 is simply a step size of 2, unrelated to incremental program development.",
            "3": "Using eval() on every line is unnecessary and unrelated to incremental coding."
          }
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
          "explanation": "Guessing the midpoint 50 applies binary search: whether 50 is too high or too low, half of the 0–100 search space is eliminated in a single guess (guaranteeing the answer in at most 7 guesses).",
          "wrongReasons": {
            "0": "random.randint(0, 100) is uniform—every integer from 0 to 100 has the exact same 1/101 probability.",
            "2": "50 is just a midpoint guess, not a sentinel value that exits the loop.",
            "3": "Python integers have arbitrary precision and numbers above 50 never cause an overflow error."
          }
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
          "explanation": "Since number is drawn from 0..100 inclusive, setting guess = 0 creates a 1/101 (~0.99%) chance that guess == number before the user even guesses once—skipping the while loop entirely. Using -1 guarantees entering the loop.",
          "wrongReasons": {
            "0": "guess = 0 defines guess cleanly and never raises a NameError.",
            "2": "Python while loops accept any starting value (0, positive, negative, strings); -1 is chosen solely because it lies outside [0, 100].",
            "3": "Assigning integer 0 to guess never converts number into a float."
          }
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
          "explanation": "Asking the user at the end of each pass whether to continue ('Y' or 'N') is called controlling a loop with user confirmation.",
          "wrongReasons": {
            "0": "A counter-controlled loop runs a fixed, predetermined number of times using a numeric counter.",
            "1": "A sentinel-controlled loop watches for a special termination data value (like 0 or -1) mixed directly into the data stream, rather than a separate 'Continue? Y/N' prompt.",
            "3": "A nested for loop places one count-controlled loop inside another."
          }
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
          "explanation": "A sentinel value is a special designated input (e.g., 0 or -1) that marks the end of data entry when the program doesn't know in advance how many inputs the user will type.",
          "wrongReasons": {
            "0": "The starting value of a for loop counter is the start argument of range(), not a sentinel value.",
            "2": "The math module holds constants like math.pi and math.e, not sentinel values.",
            "3": "An infinite loop never terminates and has no finite iteration count."
          }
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
          "explanation": "Because SentinelValue.py reads data before the loop and tests while data != 0:, entering 0 first makes the condition False immediately—the body runs 0 times and sum prints 0.",
          "wrongReasons": {
            "0": "The pre-test condition data != 0 fails immediately on 0, so the loop body does not execute even once.",
            "1": "Entering the sentinel value first is a valid edge case and never crashes the program.",
            "3": "0 IS the sentinel that stops the loop—it is not added while waiting for -1."
          }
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
          "explanation": "Binary floating-point approximations accumulate tiny rounding errors (e.g., 1.0 - 0.1 repeated 10 times is ~1.38e-16, not 0.0), so while item != 0: stays True forever and creates an infinite loop.",
          "wrongReasons": {
            "0": "Floats support -= without any issue; the problem is binary precision drift, not the operator.",
            "2": "Python never auto-rounds 0.1 to 0.",
            "3": "!= works on all Python types including ints and floats; it's just unsafe for exact float equality checks."
          }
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
          "explanation": "At Point A (right after entering while count < 100:), count < 100 is always True. At Point B (after count += 1), count < 100 is True for counts 1..99 and False once when count hits 100. At Point C (after exiting), it is always False.",
          "wrongReasons": {
            "0": "At Point B, on the final iteration count increments from 99 to 100, making count < 100 False once—so Point B is NOT always True.",
            "2": "Point A can never be reached unless count < 100 is True, and Point C is only reached once count < 100 becomes False.",
            "3": "This completely inverts Point A (always True) and Point C (always False)."
          }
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
          "explanation": "number starts at 2 (max = 2), then updates through 3 (max = 3), 4 (max = 4), 5 (max = 5), and finally reads 0 (0 > 5 is False, so max stays 5 and the loop stops with number = 0).",
          "wrongReasons": {
            "0": "The loop exits only after number is overwritten with the sentinel 0, so number prints 0, not 5.",
            "1": "max only updates when number > max; since 0 is not greater than 5, max stays 5.",
            "3": "2 was only the initial value of max before 3, 4, and 5 updated it."
          }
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
          "explanation": "Python's for loop iterates directly over elements of any sequence using: for var in sequence:.",
          "wrongReasons": {
            "0": "for (i = 0; i < n; i++) is C/C++/Java syntax and causes a SyntaxError in Python.",
            "2": "Condition-based looping uses while, not for condition == True:.",
            "3": "Python uses the keyword 'in', not 'to', in for loops."
          }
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
          "explanation": "In range(start, stop, step), omitted start defaults to 0, omitted step defaults to 1, and stop is strictly exclusive (generates up to stop - 1 for positive steps).",
          "wrongReasons": {
            "0": "start defaults to 0 (not 1), and stop is always exclusive (not inclusive).",
            "2": "step defaults to 1—a step of 0 is illegal in range() and raises a ValueError.",
            "3": "Default step is +1 (counting up), start defaults to 0, and stop is exclusive."
          }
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
          "explanation": "range(3, 9, 2) starts at 3, steps by +2 (3 -> 5 -> 7 -> 9), and stops strictly before 9 because stop is exclusive, producing 3, 5, 7.",
          "wrongReasons": {
            "0": "9 is excluded because the stop argument in range() is strictly exclusive.",
            "1": "3, 4, 5, 6, 7, 8 uses step 1 (range(3, 9)), ignoring the step of 2.",
            "3": "2, 4, 6, 8 starts at 2 instead of 3."
          }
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
          "explanation": "With step = -1, range(5, 1, -1) counts downward from 5 and stops right before the exclusive stop value 1, yielding 5, 4, 3, 2.",
          "wrongReasons": {
            "0": "range(5, 1) with default step +1 would be empty, but step -1 explicitly counts backward from 5 toward 1.",
            "2": "1 is excluded because stop is always exclusive—even when counting backward.",
            "3": "Negative step values are completely legal in range() for counting downward (only step = 0 raises a ValueError)."
          }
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
          "explanation": "Python's range() accepts integers ONLY; passing a float like 6.5 immediately raises TypeError: 'float' object cannot be interpreted as an integer.",
          "wrongReasons": {
            "0": "range() never auto-truncates floats to integers.",
            "1": "range() never rounds floats up to integers.",
            "3": "The program crashes immediately with a TypeError before executing even a single iteration."
          }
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
          "explanation": "When step is omitted it defaults to +1 (counting upward). Since start (2) is already greater than stop (-3), no value can be generated, yielding an empty sequence [].",
          "wrongReasons": {
            "0": "Counting down [2, 1, 0, -1, -2] requires explicitly passing a negative step: range(2, -3, -1).",
            "1": "Even with step -1, -3 would still be excluded because stop is exclusive.",
            "3": "range(2, -3) does not swap start and stop automatically."
          }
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
          "explanation": "range(5) generates 0, 1, 2, 3, 4 (5 iterations). Summing 2 + 3 + 4 + 5 + 0 = 14, and count retains its final sequence value of 4 after the loop finishes.",
          "wrongReasons": {
            "0": "5 is excluded from range(5); count ends at 4, not 5.",
            "2": "2 + 3 + 4 + 5 + 0 equals 14 (not 15), and count ends at 4.",
            "3": "Summing all 5 inputs gives 14, not 9 (9 would omit the 5)."
          }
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
          "explanation": "Any count-controlled for loop can be rewritten as an equivalent while loop with a manual counter, but event/sentinel-controlled while loops (unknown repetition count) cannot always be written as simple for loops.",
          "wrongReasons": {
            "0": "This reverses the relationship—for loops can always become while loops, not the other way around.",
            "2": "for loops convert directly into while loops by initializing and incrementing a counter manually.",
            "3": "Sentinel or user-confirmation while loops don't have a fixed sequence ahead of time, so they cannot always be directly written as standard for loops."
          }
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
          "explanation": "For counter-controlled loops, a for loop states the exact iteration range cleanly in one header line and updates the loop variable automatically—preventing forgotten-increment infinite loops.",
          "wrongReasons": {
            "0": "range() only accepts integers, so for loops cannot iterate over floating-point ranges directly.",
            "2": "A for loop still checks whether more items remain on every iteration; it does not skip condition checking.",
            "3": "Every Python loop body (both for and while) strictly requires indentation."
          }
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
          "explanation": "count starts at 5 and increases by 3 per iteration until count >= n. The distance to cover is (n - 5), and dividing by step 3 rounded up gives ceil((n - 5) / 3) iterations (for n > 5).",
          "wrongReasons": {
            "0": "n - 5 would be the count if count increased by 1 each time (count += 1), not by 3.",
            "1": "n // 3 ignores both the starting offset of 5 and the partial final step.",
            "3": "n times would require starting at 0 and stepping by 1."
          }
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
          "explanation": "On every single pass of the outer loop, execution re-enters the inner loop from scratch, resetting the inner loop's control variable to its initial value.",
          "wrongReasons": {
            "0": "The inner loop does not resume where it left off; it starts completely fresh each outer pass.",
            "1": "The inner loop runs on EVERY iteration of the outer loop, not just the first one.",
            "3": "Nested loops execute sequentially (the inner loop finishes all its iterations before the outer loop advances by 1), never in parallel."
          }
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
          "explanation": "i takes values 1, 2, 3. For each i, j prints 0 up to i-1 on one line followed by print() newline: row 1 is '0', row 2 is '0 1', row 3 is '0 1 2', then 'Done' prints once after the outer loop.",
          "wrongReasons": {
            "1": "range(1, 4) stops at 3 (excluding 4), so it never prints a '0 1 2 3' row, and row 1 starts with just '0'.",
            "2": "j is initialized to 0 (not 1), so each line begins with 0, not 1.",
            "3": "There is an empty print() at the end of every outer iteration, which puts each row on its own separate line rather than all on one line."
          }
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
          "explanation": "Nested loop counts multiply: 1,000 × 1,000 × 1,000 = 1,000,000,000 inner executions—at 1 ms each, that is 1,000,000 seconds (~277.8 hours)!",
          "wrongReasons": {
            "0": "Python supports arbitrary loop nesting depth, not just two levels.",
            "2": "Three nested loops are completely valid Python syntax—the issue is runtime performance, not syntax.",
            "3": "As long as you use distinct loop variable names (i, j, k), inner loops do not overwrite outer variables."
          }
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
          "explanation": "For i = 0..9, range(i) runs i times: 0 + 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 9 × 10 / 2 = 45 executions.",
          "wrongReasons": {
            "0": "100 times would occur if the inner loop were range(10) instead of range(i).",
            "1": "90 times would be 10 × 9, not the triangular sum 0 + 1 + ... + 9.",
            "3": "55 times is 1 + 2 + ... + 10 (if the inner loop were range(i + 1) instead of range(i))."
          }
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
          "explanation": "On the first outer pass, i = 5, so j runs 5 times (range(1, 6)). num starts at 1, prints with 'xxx', and doubles each time: 1 -> 2 -> 4 -> 8 -> 16, printing 1xxx2xxx4xxx8xxx16xxx.",
          "wrongReasons": {
            "0": "num is printed BEFORE num *= 2, so the first number printed is 1, not 2.",
            "2": "num *= 2 doubles num (powers of 2), rather than adding 2 for odd numbers.",
            "3": "The loop prints num (which doubles), not the loop counter j (1, 2, 3, 4, 5)."
          }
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
          "explanation": "Adding 0.01 repeatedly in binary floating-point accumulates tiny upward drift, so on the last step i becomes ~1.0000000000000007 (> 1.0)—making while i <= 1.0: False and skipping the final 1.0 (50.5 - 1.0 = 49.5).",
          "wrongReasons": {
            "0": "0.01 is a float, never truncated to integer 0.",
            "2": "+= preserves full float precision; it does not truncate decimal places.",
            "3": "while loops syntactically allow <= with floats—the issue is floating-point imprecision, not syntax."
          }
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
          "explanation": "Controlling the loop with an exact integer counter (for count in range(100):) guarantees the exact intended number of iterations (100) without floating-point boundary drift.",
          "wrongReasons": {
            "0": "Using == with floats is even WORSE than <= because float imprecision almost guarantees an infinite loop.",
            "2": "eval() only parses strings and does nothing to fix binary float precision.",
            "3": "math.ceil(i) would jump 0.01 immediately to 1, destroying the entire series."
          }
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
          "explanation": "divisor divides number evenly if and only if the remainder of number divided by divisor is 0: if number % divisor == 0:.",
          "wrongReasons": {
            "0": "number / divisor == 0 is only True when number is 0, never for positive divisors.",
            "1": "number // divisor == 1 only checks if the quotient rounds to 1 (e.g., 5 // 3 == 1 even though 3 is not a divisor of 5).",
            "3": "divisor % number == 0 reverses the operands—for divisor < number, divisor % number equals divisor (never 0)."
          }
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
          "explanation": "Increasing a number by x% means keeping 100% plus x%, i.e., multiplying by (100 + x) / 100 (for x = 7, multiplying by 1.07).",
          "wrongReasons": {
            "0": "number * ((100 - x) / 100) DECREASES the number by x% (a discount), rather than increasing it.",
            "2": "number + (x / 100) adds a tiny flat decimal (like +0.07) instead of x% of the number.",
            "3": "Dividing by (100 + x) / 100 shrinks the number instead of increasing it."
          }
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
          "explanation": "Starting at $10,000 × 1.07^year: after 10 years tuition is $19,671.51 (still < $20,000), and after 11 years it reaches $21,048.52 (>= $20,000), so it takes 11 years.",
          "wrongReasons": {
            "0": "After 7 years tuition is only ~$16,058, well short of doubling.",
            "1": "After 10 years tuition is $19,671.51—just $328.49 shy of $20,000, so the loop must run one more year.",
            "3": "14 years would be roughly right for 5% growth, not 7% (at 7% tuition is already ~$25,785 by year 14)."
          }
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
          "explanation": "break immediately aborts the entire enclosing loop and transfers execution straight to the first statement after that loop.",
          "wrongReasons": {
            "0": "Skipping only the rest of the current iteration and moving to the next iteration is what 'continue' does, not 'break'.",
            "2": "Pausing for Enter is done by input(), never by break.",
            "3": "break exits the loop completely; it never restarts it from iteration 1."
          }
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
          "explanation": "continue ends only the current iteration—skipping any remaining statements in the loop body—and jumps right back to start the next iteration.",
          "wrongReasons": {
            "0": "Exiting the entire loop immediately is what 'break' does, not 'continue'.",
            "2": "continue only affects the current loop iteration; it does not terminate the whole program.",
            "3": "continue keeps the loop running (and can even CAUSE an infinite loop if it skips updating the control variable!)."
          }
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
          "explanation": "Overusing break and continue scatters multiple abrupt exit/jump paths inside a loop, making the control flow harder to read, trace, and debug.",
          "wrongReasons": {
            "0": "break and continue are lightweight control-flow jumps; they do not double memory usage.",
            "2": "Neither keyword converts a for loop into a while loop.",
            "3": "print() works normally before or after break/continue as long as the statement is actually reached."
          }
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
          "explanation": "Summing 1 + 2 + ... + 13 gives sum = 91 (< 100), so the loop continues. At number = 14, sum becomes 91 + 14 = 105 (>= 100), triggering break—printing 'The number is 14' and 'The sum is 105'.",
          "wrongReasons": {
            "0": "20 and 210 would happen only if there were no break statement stopping at sum >= 100.",
            "1": "At number = 13, sum is 91, which does NOT satisfy sum >= 100 yet, so the loop runs once more.",
            "3": "The loop breaks as soon as sum hits 105 (at number = 14), so it never reaches 15."
          }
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
          "explanation": "The full sum 1..20 is 210. Skipping number == 10 and number == 11 via continue omits 10 + 11 = 21 from the sum, leaving 210 - 21 = 189.",
          "wrongReasons": {
            "0": "210 includes both 10 and 11, ignoring the continue statement.",
            "1": "200 only subtracts 10 and forgets to skip 11.",
            "2": "199 only subtracts 11 and forgets to skip 10."
          }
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
          "explanation": "Subtracting 9 from 1000 leaves balance = 1 (< 9) after 111 steps. Loop (a) hits break and exits cleanly (printing 1), while Loop (b) hits continue inside while True:, skipping subtraction and looping infinitely with balance stuck at 1.",
          "wrongReasons": {
            "0": "Loop (b) uses continue instead of break inside while True:, so it never exits the loop.",
            "2": "This swaps Loop (a) and Loop (b)—break exits cleanly while continue causes the infinite loop.",
            "3": "1000 is not divisible by 9 (1000 = 111 × 9 + 1), so balance reaches 1, not 0."
          }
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
          "explanation": "In a for loop, the counter advances automatically even when continue runs. In a while loop, if continue executes BEFORE i += 1, i never increments—re-testing the exact same value forever in an infinite loop.",
          "wrongReasons": {
            "0": "Initializing i = 0 is normal and valid before a while loop.",
            "2": "Testing if i % 3 == 0: inside a while loop is completely valid as long as i still increments.",
            "3": "Placing print(sum) outside the while loop is correct so the final total prints once."
          }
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
          "explanation": "A break statement always exits ONLY the single innermost loop that directly contains it; control resumes at the next line of the outer loop.",
          "wrongReasons": {
            "0": "break never exits an outer enclosing loop automatically.",
            "2": "Skipping only the current iteration is what 'continue' does, not 'break'.",
            "3": "The outer loop continues normally with the rest of its current iteration rather than restarting from scratch."
          }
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
          "explanation": "break and continue are convenience keywords only—any loop using them can always be rewritten using a Boolean flag variable (e.g., done = False) in the loop condition or structured if-else blocks.",
          "wrongReasons": {
            "0": "A while True: loop with break can always be replaced by while not done: using a Boolean flag.",
            "2": "import math has nothing to do with replacing loop control flow.",
            "3": "Any continue inside an if condition can be rewritten cleanly by putting the remaining body inside the opposite if/else branch."
          }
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
          "explanation": "CheckPrime.py assumes isPrime = True, checks candidate divisors from 2 up to number - 1 (or number // 2), and as soon as number % divisor == 0 sets isPrime = False and breaks early.",
          "wrongReasons": {
            "0": "Being odd (number % 2 != 0) does not guarantee primality—for example, 9, 15, and 21 are odd but NOT prime.",
            "2": "A prime number has exactly 2 positive divisors (1 and itself), never 3.",
            "3": "Dividing by 0.5 doubles a number; checking primality requires testing divisibility across candidate divisors."
          }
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
          "explanation": "A function is a named, reusable collection of indented statements grouped together to perform a specific operation whenever invoked.",
          "wrongReasons": {
            "0": "Terminating a loop immediately is done by the 'break' keyword, not a function.",
            "2": "Decimal numbers are stored by the 'float' data type, not functions.",
            "3": "A memory location holding a constant value describes a named constant, not a function."
          }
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
          "explanation": "Check Point #1 highlights three core benefits of functions: reusing code (write once, call many times), reducing program complexity through modularization, and making code much easier to maintain and debug.",
          "wrongReasons": {
            "0": "Functions do not change CPU clock speed, auto-fix syntax errors, or create unlimited RAM.",
            "1": "Functions still use variables, rely strictly on indentation, and run through the Python interpreter.",
            "3": "Type conversion, random numbers, and string sorting are specific tasks, not the general architectural benefits of functions."
          }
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
          "explanation": "random.randint(a, b) is a predefined function supplied by Python's standard random library, ready to call once you import random.",
          "wrongReasons": {
            "1": "printGrade(score) is a custom user-defined example function written in Chapter 6 (Program 3).",
            "2": "getCommission(...) is a custom user-defined function from the Chapter 6 Check Point exercises.",
            "3": "monthlyPayment(...) is a custom user-defined function, not part of Python's standard library."
          }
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
          "explanation": "Every Python function definition consists of three essential components: the function name, the parameter list inside parentheses, and the indented function body.",
          "wrongReasons": {
            "0": "Imports, loops, and sentinels are optional program elements, not the three structural parts of a function definition.",
            "1": "Caller, activation record, and call stack describe runtime function execution in memory, not the static definition components.",
            "2": "Relational operators and print statements are optional statements, not required definition components."
          }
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
          "explanation": "When Python encounters a def block, it only registers the function object in memory; the statements inside its body execute ONLY when the function is actually called (invoked).",
          "wrongReasons": {
            "0": "Reading the def header defines the function without running its body.",
            "2": "Functions never execute automatically before main() unless explicitly called.",
            "3": "A function runs when called regardless of whether it has 0, 1, or many parameters."
          }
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
          "explanation": "A Python function header starts with the keyword def, followed by the function name, parentheses containing optional formal parameters, and ends with a colon (:).",
          "wrongReasons": {
            "0": "JavaScript uses 'function' and semicolons—Python uses 'def', formal parameters, and a trailing colon (:).",
            "2": "'return' goes inside the function body, never at the start of the header, and headers end with ':' not '.'.",
            "3": "Python does not use curly braces {} for function bodies and does not require a parameter or the name 'main'."
          }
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
          "explanation": "Formal parameters are the placeholder variable names defined in the function header (def max(num1, num2):), whereas actual parameters (arguments) are the concrete values passed in at the call site (max(5, 2)).",
          "wrongReasons": {
            "1": "Both formal and actual parameters can represent any Python data type (int, float, str, bool, etc.).",
            "2": "Formal parameters are defined in the function header (not inside main()), and arguments do not have to be global constants.",
            "3": "Both void and value-returning functions can accept formal parameters and receive actual arguments."
          }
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
          "explanation": "Parameters are completely optional in Python—a function with no inputs simply uses empty parentheses (), such as def main(): or random.random().",
          "wrongReasons": {
            "0": "Many functions take zero parameters (e.g., main(), random.random()).",
            "1": "Python functions can define any number of formal parameters (0, 1, 2, 3, or more).",
            "2": "ALL_CAPS is the convention for constants, not formal parameters (which use lowercase/camelCase)."
          }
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
          "explanation": "The function body is the indented block of statements directly beneath the def header that specifies what operations the function performs.",
          "wrongReasons": {
            "0": "Import statements are normally placed at the top of the file, not exclusively inside function bodies.",
            "2": "The def keyword and formal parameter list form the function HEADER, not the body.",
            "3": "Activation records are runtime memory frames managed on the call stack, not lines of code inside a function body."
          }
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
          "explanation": "Executing return immediately ends execution of the current function (skipping any lines below it in that function) and passes control—and any return value—back to the caller.",
          "wrongReasons": {
            "0": "Skipping one loop iteration is what 'continue' does; 'return' exits the entire function immediately.",
            "1": "return is normal function termination and never aborts the program with a runtime error.",
            "3": "The caller's activation record and local variables remain completely intact on the call stack when a called function returns."
          }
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
          "explanation": "Multi-word Python function names start lowercase and follow either camelCase (textbook convention, e.g., computeArea) or snake_case with underscores (PEP 8, e.g., compute_area).",
          "wrongReasons": {
            "1": "Spaces are illegal in Python identifiers (SyntaxError), and ALL_CAPS is reserved for constants.",
            "2": "Identifiers cannot begin with a digit (1ComputeArea is a SyntaxError).",
            "3": "Double quotes create a string literal, not a valid function identifier."
          }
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
          "explanation": "The 'caller' is the program or parent function that invokes (calls) another function and receives control back when that function finishes.",
          "wrongReasons": {
            "0": "'return' is the keyword used by the called function (callee) to send control back.",
            "2": "A parameter without a default value is simply a required parameter, not a caller.",
            "3": "Missing parentheses cause a SyntaxError or return a function reference, unrelated to the term 'caller'."
          }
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
          "explanation": "A value-returning function produces a result meant to be used inside an expression (e.g., k = max(i, j) or print(max(i, j))), whereas a void function returns None and is invoked as a standalone statement (e.g., printGrade(85)).",
          "wrongReasons": {
            "0": "This is backwards—value-returning functions ARE commonly passed to print(), whereas printing a void function awkwardly prints 'None'.",
            "1": "Assigning a void function to a variable only stores None, whereas value-returning functions are specifically meant to be assigned or used in expressions.",
            "3": "Void functions never use eval() when called."
          }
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
          "explanation": "Python allows calling a value-returning function as a standalone statement (like getHello(\"Ali\")); the function runs normally and Python simply discards the returned value without printing or raising an error.",
          "wrongReasons": {
            "0": "Ignoring a return value is completely valid syntax and never raises a SyntaxError.",
            "1": "No TypeError is raised—Python silently discards unused return values.",
            "2": "In Script Mode, an unassigned return value is NOT printed to the console unless wrapped in print()."
          }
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
          "explanation": "When a function is invoked, program control jumps to the first line of the called function and returns right back to the caller's exact call point once a return statement runs or the function body finishes.",
          "wrongReasons": {
            "1": "Standard function calls are synchronous—the caller pauses and waits until the called function returns.",
            "2": "Control always returns to the caller once the called function finishes (unless the program terminates).",
            "3": "Function calls execute normally regardless of whether a loop is present."
          }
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
          "explanation": "Python lets you define functions in any order within a .py file (e.g., main() before or after helper functions) as long as every function is already defined in memory by the moment it is actually called.",
          "wrongReasons": {
            "0": "main() does not have to be on line 1—in fact, TestMax.py defines max() first and main() second.",
            "2": "There is no ordering rule between void and value-returning functions.",
            "3": "Python never requires alphabetical ordering of function definitions."
          }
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
          "explanation": "Every time a function is invoked, Python creates an activation record (stack frame) in memory to store that specific call's parameters and local variables.",
          "wrongReasons": {
            "0": "A sentinel value is a special input that terminates a loop, not a function memory frame.",
            "1": "A syntax tree is built when parsing source code, not created dynamically per function call to hold local variables.",
            "3": "A module header is not a runtime storage structure for local variables."
          }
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
          "explanation": "Activation records live in the call stack (execution stack) and are pushed and popped in Last-In, First-Out (LIFO) order so the most recently invoked function finishes first.",
          "wrongReasons": {
            "1": "The call stack is in RAM (not a text file) and uses LIFO, not FIFO.",
            "2": "Activation records are runtime memory frames, not stored alphabetically inside the math module.",
            "3": "Activation records exist temporarily in RAM and are popped/freed as soon as each function returns."
          }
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
          "explanation": "While max(i, j) executes, main()'s activation record stays intact underneath on the call stack while max's record is pushed on top; once max returns, its record is popped off so main() resumes with all its local variables preserved.",
          "wrongReasons": {
            "0": "main()'s activation record is never deleted during a child call—it must stay alive so main() can resume.",
            "1": "Both frames stay on the stack while max is running (main below, max on top).",
            "2": "Each function call gets its own separate, isolated activation record so local variables don't collide."
          }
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
          "explanation": "A function that carries out an action (like printing output) without returning a computed value to the caller is termed a void function (in Python, it implicitly returns None).",
          "wrongReasons": {
            "0": "A recursive function is one that calls itself—it can either return a value or be void.",
            "2": "A value-returning function explicitly returns a data value via return expr, the opposite of a void function.",
            "3": "'Sentinel function' is not a standard programming category for non-returning functions."
          }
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
          "explanation": "Every Python function technically returns a value; if execution reaches the end of the body with no explicit return value, Python automatically returns the special singleton object None.",
          "wrongReasons": {
            "0": "Python never defaults missing returns to integer 0.",
            "1": "Missing returns produce None, not Boolean False.",
            "3": "Missing returns do not produce an empty string \"\"."
          }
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
          "explanation": "None is Python's special keyword representing 'no value / no object referenced'; after x = None, checking x == None (or x is None) evaluates to True.",
          "wrongReasons": {
            "1": "None is distinct from integer 0, and x == None is True, not False.",
            "2": "None is a built-in Python keyword (capital N), so it never raises a NameError.",
            "3": "Equality comparisons return a Boolean (True/False), never None, and have nothing to do with infinite loops."
          }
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
          "explanation": "sum(1, 2) calculates total = 3 inside its local scope but lacks a return statement, so it implicitly returns None—and print(sum(1, 2)) outputs None.",
          "wrongReasons": {
            "0": "3 would only print if the function ended with 'return total'.",
            "1": "'total' is a local variable name inside sum(), not printed text.",
            "2": "Python returns None (not 0) when a function omits a return statement."
          }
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
          "explanation": "Writing bare 'return' or 'return None' inside a void function is completely valid Python—it is often used for early exit (e.g., exiting immediately if score < 0 or score > 100).",
          "wrongReasons": {
            "0": "Bare 'return' without an expression is 100% valid syntax in Python and never raises a SyntaxError.",
            "2": "Bare 'return' returns None, never integer 0.",
            "3": "return can be placed anywhere inside a function body (not just inside loops)."
          }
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
          "explanation": "Returning the grade letter from getGrade(score) decouples computation from display—the caller can print it, store it, write it to a file, or use it in further logic, whereas printGrade(score) can only print to the console.",
          "wrongReasons": {
            "0": "Both printGrade() and getGrade() use the exact same if-elif-else grading ladder, not a while loop.",
            "1": "getGrade(score) still requires the score parameter.",
            "3": "Using getGrade() still pairs cleanly with a main() driver function."
          }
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
          "explanation": "Python's inline conditional expression syntax is 'value_if_true if condition else value_if_false', so max(num1, num2) simplifies to: return num1 if num1 > num2 else num2.",
          "wrongReasons": {
            "1": "Putting 'if ... :' directly after return is invalid Python syntax.",
            "2": "? : is C++/Java ternary syntax and raises a SyntaxError in Python.",
            "3": "Calling return max(num1, num2) inside def max(num1, num2): causes infinite recursion (RecursionError)!"
          }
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
          "explanation": "Printing a formatted monthly calendar directly performs console output without producing a single computed value for the caller, so it naturally fits a void function.",
          "wrongReasons": {
            "0": "Computing a sales commission produces a numeric amount that should be returned to the caller.",
            "1": "Computing a square root produces a numeric result that should be returned.",
            "2": "Testing whether a number is even produces a True/False Boolean that should be returned."
          }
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
          "explanation": "A predicate function testing a yes/no property like evenness should accept the number as a parameter (def isEven(value):) and return a Boolean (True or False) so callers can use it in if statements.",
          "wrongReasons": {
            "0": "Printing 'Even' and returning None prevents the caller from using isEven(x) inside an if condition.",
            "2": "Taking no parameters leaves the function with no number to test, and returning 0 is not a Boolean.",
            "3": "Passing a second parameter 'even' and omitting return fails to return a True/False result."
          }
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
          "explanation": "In Check Point #6, indenting def function2(n): unevenly causes a SyntaxError, and calling function2(3.4) inside function1(n, m) ignores the caller's parameter n (and discards the return value).",
          "wrongReasons": {
            "0": "elif statements are completely allowed inside any Python function.",
            "1": "Python functions can freely return negative numbers like -1.",
            "3": "Passing float arguments like 3.4 to Python functions is completely legal."
          }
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
          "explanation": "min(n1, n2) correctly finds smallest = 5, but it FORGETS the 'return smallest' statement! Therefore min(5, 6) implicitly returns None, and print(min(5, 6)) displays None.",
          "wrongReasons": {
            "1": "5 would only be printed if min() included 'return smallest' at the end.",
            "2": "6 is the larger value and nothing is returned anyway.",
            "3": "smallest IS defined inside min(); there is no NameError—just a missing return statement."
          }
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
          "explanation": "Here min() properly includes 'return smallest'. Python evaluates the inner calls first: min(5, 6) -> 5 and min(51, 3) -> 3, then the outer call min(5, 3) -> 3, printing 3.",
          "wrongReasons": {
            "0": "5 is only the result of the first inner call min(5, 6), before comparing with 3.",
            "1": "51 is the largest number and is discarded by min(51, 3).",
            "3": "Unlike Check Point #7, Check Point #8 DOES have 'return smallest', so it returns 3, not None."
          }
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
          "explanation": "Trace each call: printHi('Omar') neither prints nor returns; getHello('Ali') returns 'Hello Ali' but it is never printed; printHello('Ahmad') prints 'Hello Ahmad'; print('#', getHello('Jamal'), '#') prints '# Hello Jamal #'.",
          "wrongReasons": {
            "0": "printHi('Omar') has no print() call, and getHello('Ali')'s return value is ignored (not printed).",
            "2": "Calling printHi('Omar') as a standalone statement does NOT print its None return value.",
            "3": "printHi('Omar') only assigns message locally and never calls print()."
          }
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
          "explanation": "A() hits 'return 1' on line 1 (immediately exiting, so print('A') and return 2 are unreachable). B() prints 'B', skips 'if not True:' (False), enters else and returns 3. Then r = 1 + 3 = 4, printing B then 4.",
          "wrongReasons": {
            "0": "print('A') is dead code after 'return 1' so 'A' never prints, and B() returns 3 (not 6).",
            "1": "'not True' is False, so B() enters the else branch (returning 3), NOT the if branch (10).",
            "2": "'A' is never printed because 'return 1' terminates A() before print('A') is reached."
          }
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
          "explanation": "range(1, 10 + 1) = range(1, 11) produces integers 1 through 10 inclusive, whose sum is 1+2+3+4+5+6+7+8+9+10 = 55.",
          "wrongReasons": {
            "1": "45 is the sum of 1..9 (if the loop had forgotten the + 1 and used range(i1, i2)).",
            "2": "10 is only the upper bound i2, not the accumulated sum.",
            "3": "513 is the sum of a different range in Program 1 (e.g., sum(20, 37)), not sum(1, 10)."
          }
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
          "explanation": "Positional arguments bind in order: i (5) -> num1 = 5, j (2) -> num2 = 2. Because 5 > 2 is True, result is assigned num1 (5) right before return result runs.",
          "wrongReasons": {
            "0": "This swaps num1 and num2 (positional arguments match left-to-right: num1=5, num2=2) and picks the minimum instead of maximum.",
            "1": "result stores the larger value (5), not the smaller value (2).",
            "3": "num1 and num2 receive the passed values 5 and 2, not 0 and 0."
          }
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
          "explanation": "A local variable's scope is restricted strictly to the function where it is created, and it exists only while that function's activation record is active on the call stack.",
          "wrongReasons": {
            "0": "Local variables are invisible outside their function—referencing them elsewhere raises a NameError.",
            "2": "Other functions cannot directly access another function's local variables unless values are passed via arguments or returned.",
            "3": "Once a function finishes and its activation record is popped, its local variables are destroyed."
          }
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
          "explanation": "Positional arguments match actual values to formal parameters strictly in left-to-right sequential order (1st argument -> 1st parameter, 2nd -> 2nd, etc.).",
          "wrongReasons": {
            "1": "Python never matches positional arguments alphabetically by name (keyword arguments match explicitly by name, not alphabetically).",
            "2": "Argument binding is 100% deterministic by position, never random.",
            "3": "Positional binding goes left-to-right starting at the FIRST parameter, not right-to-left."
          }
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
          "explanation": "Default parameter values (e.g., def printArea(width = 1, height = 2):) serve as automatic fallbacks whenever the caller omits those arguments.",
          "wrongReasons": {
            "0": "TypeError for missing arguments only happens when a parameter has NO default value.",
            "1": "Omitted default parameters take their explicitly defined default values, not None (unless None was set as the default).",
            "2": "The function runs its full body normally using the default values."
          }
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
          "explanation": "Python lets a single return statement return comma-separated values (return val1, val2), packing them into a tuple that the caller can unpack directly (a, b = func()).",
          "wrongReasons": {
            "0": "Only the VERY FIRST return statement executes—any subsequent return statement immediately below it is unreachable dead code.",
            "1": "Unlike C++/Java, Python natively supports returning multiple values via tuple packing/unpacking.",
            "3": "print() only displays text to the screen and returns None; it cannot send values back to the caller."
          }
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
          "explanation": "Modularizing a program into focused functions eliminates duplicate code, keeps each unit small and readable, simplifies debugging, and makes future updates clean.",
          "wrongReasons": {
            "0": "Testing for logic errors is still essential—functions make testing easier, not unnecessary.",
            "2": "Functions actually promote LOCAL variables (encapsulation) rather than turning everything into global constants.",
            "3": "Python programs with functions still execute through the Python interpreter."
          }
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
          "explanation": "Generative AI is a branch of Artificial Intelligence trained on vast datasets so it can synthesize brand-new outputs (text, code, media) by predicting patterns it learned during training.",
          "wrongReasons": {
            "0": "A rule-based compiler deterministically translates source code into binary machine code; it cannot generate novel content from learned data patterns.",
            "2": "Storing local variables in a call stack is a RAM/runtime memory management mechanism, not Generative AI.",
            "3": "PyCharm's built-in test runner/debugger executes deterministic checks rather than generating new content with AI models."
          }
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
          "explanation": "When prompted, modern Generative AI models can synthesize multimodal digital content including text (and source code), images, music/audio, and video.",
          "wrongReasons": {
            "0": "CPU registers, RAM chips, and network cables are physical computer hardware components—AI models generate digital media, not physical hardware.",
            "1": "Syntax trees and memory addresses are internal compiler/runtime structures, and an AI prompt doesn't simply output a full OS kernel as a standard media category.",
            "2": "BIOS firmware and pseudocode compilers are specialized low-level/translation tools, not the four core Generative AI output modalities listed in Chapter 7."
          }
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
          "explanation": "Generative AI predicts statistically likely tokens resembling its training corpus—it does NOT genuinely think, reason logically, or understand the meaning of what it generates.",
          "wrongReasons": {
            "0": "AI models simulate fluency via statistical pattern prediction; they lack true human comprehension or logical understanding.",
            "1": "Models do not run real-world formal verification against your project specifications before outputting code—they can emit plausible-looking bugs.",
            "3": "Vague or ambiguous prompts frequently produce buggy, incomplete, or completely wrong code."
          }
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
          "explanation": "AI-Assisted Programming pairs AI coding tools (for drafting, explaining, reviewing, and refining code) with human oversight—the programmer always stays responsible for correctness, security, and final decisions.",
          "wrongReasons": {
            "1": "Delegating full accountability without human review is unsafe because AI can hallucinate bugs or security flaws.",
            "2": "AI-assisted programming still produces and runs code in high-level languages like Python rather than eliminating programming languages.",
            "3": "Programmers call pre-trained AI assistants via plugins/APIs—they never train a brand-new neural network from scratch for each script."
          }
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
          "explanation": "Section 7.1 models AI-assisted development as an iterative human-in-the-loop cycle: Programmer → Prompt → AI Assistant → Review → Improve → Final Code.",
          "wrongReasons": {
            "0": "Deploying and ignoring AI output skips human prompting, review, and improvement—violating safe AI-assisted workflow.",
            "2": "Syntax, runtime, and logic errors are bug categories from Chapter 1, not the steps of the AI-assisted programming workflow.",
            "3": "Installing the plugin and restarting the IDE is a one-time setup step in Section 7.2, not the iterative coding workflow."
          }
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
          "explanation": "The Chapter 7 slides highlight GitHub Copilot, Gemini Code Assist, and Amazon Q Developer as leading real-world AI coding assistants.",
          "wrongReasons": {
            "0": "PyCharm, IDLE, and Notepad are code editors/IDEs, not AI coding assistants.",
            "1": "Python, Java, and C++ are high-level programming languages, not AI coding assistants.",
            "3": "Linux, Windows, and macOS are operating systems, not AI coding assistants."
          }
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
          "explanation": "While several assistants are introduced, Chapter 7 standardizes on GitHub Copilot integrated into PyCharm for every hands-on exercise.",
          "wrongReasons": {
            "1": "Amazon Q Developer is mentioned only as an example in Section 7.1, not used for the Chapter 7 lab exercises.",
            "2": "Gemini Code Assist is listed as an example assistant, not the tool installed in PyCharm for Chapter 7 activities.",
            "3": "Chapter 7 uses an IDE-integrated plugin (GitHub Copilot in PyCharm), not a standalone web chat interface."
          }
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
          "explanation": "The 'Correctness' limitation warns that Generative AI can confidently produce factually wrong, buggy, or misleading outputs (hallucinations), so every output must be verified.",
          "wrongReasons": {
            "0": "LLMs handle typos and spelling errors gracefully; they do not refuse to respond over a typo.",
            "1": "AI models do not reliably auto-detect and fix every logic flaw in a prompt—they often propagate flawed assumptions.",
            "2": "Generative AI predicts statistically plausible text rather than outputting mathematically proven algorithms."
          }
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
          "explanation": "Because Generative AI learns statistical associations from massive human-authored datasets, any social, cultural, or historical biases in that training data can resurface in the model's outputs.",
          "wrongReasons": {
            "0": "The Python interpreter executes code deterministically and has nothing to do with social bias in AI outputs.",
            "2": "Library access restrictions do not cause biased content generation.",
            "3": "AI models have no intentions or agency; bias is inherited statistically from training data, not deliberate tampering."
          }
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
          "explanation": "'Easy to Confuse' highlights that vague, contradictory, or subtly wrong prompts easily steer a Generative AI model off track into incorrect answers.",
          "wrongReasons": {
            "0": "Modern AI coding assistants easily process hundreds or thousands of lines of Python, not just 10 lines.",
            "1": "Confusing integer vs. float division is not what the 'Easy to Confuse' limitation refers to.",
            "3": "Local variables with identical names in separate functions are normal Python scoping and do not break AI tools."
          }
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
          "explanation": "Training on copyrighted works without permission or reproducing protected code/art raises intellectual property infringement concerns that can be seen as stealing and harm creators' livelihoods.",
          "wrongReasons": {
            "1": "Environmental impact concerns energy/carbon emissions from training compute, not copyright infringement or laptop e-waste.",
            "2": "Exposing patient medical records is a Data Security / privacy issue, not an intellectual property (copyright/trademark) issue.",
            "3": "Syntax errors are technical coding bugs, not copyright or trademark infringement."
          }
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
          "explanation": "Training massive Generative AI models requires huge data-center compute clusters consuming enormous electricity, generating a heavy carbon footprint that contributes to climate change.",
          "wrongReasons": {
            "0": "AI training is purely digital in data centers—it does not involve printing paper pages of code.",
            "1": "Training large models happens on cloud GPU/TPU clusters, not by running infinite loops on personal laptops.",
            "2": "Network routers are not physically damaged by training AI models."
          }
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
          "explanation": "Generative AI makes it easy to fabricate polished portfolios, assignments, or real-time interview responses, dishonestly misrepresenting a candidate's genuine skills and knowledge.",
          "wrongReasons": {
            "0": "Submitting bug reports automatically is unrelated to misrepresenting personal knowledge or qualifications.",
            "2": "Generative AI tools have no access to alter university grade databases.",
            "3": "Compiled machine code doesn't 'hide' syntax errors (syntax errors stop compilation) and isn't how AI misrepresents skills."
          }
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
          "explanation": "Because Generative AI can hallucinate fake citations, flawed analyses, or inaccurate facts, publishing unverified AI content risks polluting the scientific record and slowing long-term scientific progress.",
          "wrongReasons": {
            "0": "PEP 8 is Python's code style guide, unrelated to scientific publication integrity.",
            "1": "AI-generated text takes negligible storage and does not push PDF sizes past server limits.",
            "3": "AI content does not technically block citations—the danger is that future researchers might unknowingly cite fabricated or erroneous claims."
          }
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
          "explanation": "A major Data Security risk is that some AI services retain user prompts on their servers and later train future models on them—potentially surfacing your private information in answers given to other users.",
          "wrongReasons": {
            "1": "AI plugins do not automatically wipe local PyCharm project folders after generating code.",
            "2": "Copilot authenticates via OAuth tokens and never writes your GitHub password into code comments.",
            "3": "Installing an IDE plugin does not disable your operating system's firewall or antivirus."
          }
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
          "explanation": "Chapter 7 explicitly warns never to paste personal data, patient (medical) data, or confidential/proprietary data into Generative AI tools that log or train on prompts.",
          "wrongReasons": {
            "0": "Public open-source snippets, standard math formulas, and Python keywords are non-sensitive public knowledge.",
            "2": "Built-in function names, loop counters, and print statements contain zero private or confidential information.",
            "3": "Generic variable names, indentation, and blank lines carry no personal or confidential risk."
          }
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
          "explanation": "Section 7.2 defines GitHub Copilot as an AI coding tool built by GitHub that can run on top of several different large-language models (LLMs).",
          "wrongReasons": {
            "0": "GitHub Copilot is an AI assistant made by GitHub (not a Python compiler made by JetBrains).",
            "2": "Copilot is an IDE extension/service, not a standard Python module you import with 'import copilot'.",
            "3": "Copilot is cloud-backed software, not a physical hardware accelerator required for PyCharm."
          }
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
          "explanation": "Before activating Copilot inside PyCharm, you need two prerequisites: a GitHub account and having GitHub Copilot enabled on that account (free tier or Pro via GitHub Education).",
          "wrongReasons": {
            "0": "GitHub Copilot works on the free PyCharm Community edition and on Windows, macOS, and Linux—no paid Professional license or Linux requirement.",
            "1": "Neither an Azure subscription nor an Oracle database account is required to use GitHub Copilot.",
            "3": "Students (not just faculty) can use Copilot, and inference runs in the cloud—no local GPU server is needed."
          }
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
          "explanation": "Verified students and educators can claim GitHub Copilot Pro free by registering for GitHub Education, though verification and access approval may take up to 10 days.",
          "wrongReasons": {
            "1": "Copilot Pro for students is obtained through GitHub Education verification, not a 10-second textbook code.",
            "2": "Verification is handled by GitHub Education (up to 10 days), not by submitting a PyCharm project for 30 days.",
            "3": "IDLE does not have Copilot Inline Chat, and a generic Gmail account without GitHub Education verification does not automatically unlock Pro."
          }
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
          "explanation": "To install Copilot in PyCharm: open Settings (Windows/Linux) or Preferences (macOS) → go to Plugins → search Marketplace for 'GitHub Copilot' → click Install.",
          "wrongReasons": {
            "0": "Python Packages installs Python libraries (like numpy) for a project, not PyCharm IDE plugins like Copilot.",
            "2": "'pip install copilot' does not install the PyCharm IDE plugin.",
            "3": "Cloning a repository in Terminal downloads project source code rather than installing an IDE plugin."
          }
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
          "explanation": "After PyCharm finishes downloading and installing the GitHub Copilot plugin from the Marketplace, you must click 'Restart IDE' (restart PyCharm) before the plugin loads and lets you sign in.",
          "wrongReasons": {
            "0": "Reinstalling Python 3 is completely unnecessary when installing a PyCharm plugin.",
            "2": "Creating and running main.py will not load a newly installed plugin until PyCharm restarts.",
            "3": "You do not need to disable your other PyCharm plugins for Copilot to work."
          }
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
          "explanation": "Once PyCharm restarts, sign in to GitHub via Tools → GitHub Copilot, authorize the GitHub Copilot IDE Plugin in your browser, and verify the plugin displays 'status: Ready'.",
          "wrongReasons": {
            "0": "There is no 'copilot --start' terminal command to activate the PyCharm plugin.",
            "1": "Keymap settings configure keyboard shortcuts, not GitHub account authentication or activation.",
            "3": "Python isn't compiled with Copilot, and there is no 'Compile with Copilot' right-click option."
          }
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
          "explanation": "Using Copilot to examine existing code shines whenever you receive unfamiliar code from someone else, study examples found online, or carefully review code Copilot itself generated.",
          "wrongReasons": {
            "1": "Formatting drives and installing operating systems are system administration tasks outside IDE code explanation.",
            "2": "Copilot explains code—it does not alter IEEE 754 floating-point hardware precision.",
            "3": "Copilot does not convert Python scripts into standalone physical hardware circuits."
          }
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
          "explanation": "Section 7.2 lists three core benefits of asking Copilot to explain code: (1) understanding how the code works, (2) integrating it cleanly into your own codebase, and (3) expanding your knowledge of Python's capabilities.",
          "wrongReasons": {
            "0": "Explaining code never removes the need to test, shouldn't delete comments, and doesn't speed up CPU execution.",
            "1": "Copilot explanations clarify code rather than encrypting or obscuring it.",
            "2": "Explaining code does not rewrite functions into loops or change data types."
          }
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
          "explanation": "The simplest workflow is to highlight (select) the exact lines you want to understand and ask Copilot Chat to explain that selected code.",
          "wrongReasons": {
            "0": "Deleting the code removes the exact snippet you are trying to understand.",
            "2": "Forcing a crash only shows a traceback if an error occurs—it doesn't explain working code.",
            "3": "Shortening variables to single letters makes code LESS readable and harder to understand."
          }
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
          "explanation": "To truly learn when asking Copilot about functions, actively reflect on three things: what you already understand, what you still don't understand, and how you intend to use the code.",
          "wrongReasons": {
            "0": "Blindly accepting the first explanation without reading the code prevents real learning and misses AI mistakes.",
            "1": "Copilot is especially useful for explaining custom user-defined functions, not just built-ins.",
            "3": "Asking targeted follow-up questions is encouraged—it clarifies confusing parts using the conversation context."
          }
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
          "explanation": "In PyCharm's 'Exercise: Understanding Code', you select the target code, right-click it, choose 'Open Inline Chat', and switch to 'Ask' mode so Copilot explains without modifying your file.",
          "wrongReasons": {
            "1": "Double-clicking a line number doesn't open Inline Chat, and Terminal/Debug mode aren't Copilot chat modes.",
            "2": "Pressing Delete erases your selected code instead of asking about it.",
            "3": "Run → Edit Configurations manages Python run scripts and arguments, not Copilot Inline Chat."
          }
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
          "explanation": "Because member = input(\"Are you a member? \") calls input() without any type cast, member stores the user's raw text response as a string (str), such as \"yes\" or \"no\".",
          "wrongReasons": {
            "0": "input() NEVER auto-converts text into a Boolean—even typing 'True' returns a string.",
            "1": "The prompt asks whether the user is a member (compared against \"yes\"), not an integer ID.",
            "2": "0.9 is a constant multiplier inside the function, not what is stored in member."
          }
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
          "explanation": "Although input() initially returns a string, wrapping it in float(input(...)) immediately converts the entered price into a floating-point number (float) so arithmetic like price * 0.9 works.",
          "wrongReasons": {
            "0": "input() returns a string first, but float(...) converts it to a float before storing it in price.",
            "2": "float() explicitly produces a floating-point number (allowing decimals like 19.99), not an int.",
            "3": "price is never converted to a Boolean; the if statement checks member == \"yes\", not price."
          }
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
          "explanation": "price becomes 100.0 (float) and member == \"yes\" is True, so calculate_discount returns 100.0 * 0.9 = 90.0 (a 10% discount) and prints 'Final price: 90.0'.",
          "wrongReasons": {
            "1": "Multiplying by 0.9 keeps 90% of the price (a 10% discount), NOT a 90% discount (which would be price * 0.1 = 10.0).",
            "2": "Leaving the price unchanged (100.0) only happens when member != \"yes\".",
            "3": "Both member and \"yes\" are strings, so comparing them with == is completely valid and never raises a TypeError."
          }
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
          "explanation": "When member is \"no\", the condition member == \"yes\" evaluates to False, skipping the discount return and executing 'return price'—returning 100.0 unchanged and printing 'Final price: 100.0'.",
          "wrongReasons": {
            "0": "The function has a fallback 'return price' line right after the if block, so it returns 100.0 rather than None.",
            "1": "The 10% discount (90.0) is applied ONLY when member == \"yes\".",
            "3": "There is no loop anywhere in calculate_discount—it prompts once and exits cleanly."
          }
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
          "explanation": "The 'Learning Programming' slide stresses that AI assistants CANNOT replace studying fundamentals and practicing code yourself—they work best as supplementary tutors that explain concepts, show examples, and answer follow-up questions.",
          "wrongReasons": {
            "0": "Relying on AI instead of studying syntax, tracing, and coding leaves you unable to review or debug AI output.",
            "1": "Using AI to generate unread solutions during exams violates academic integrity and prevents learning.",
            "2": "AI coding assistants are very capable of explaining beginner concepts clearly when used responsibly."
          }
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
          "explanation": "Section 7.2 organizes 'Editing Existing Code' around three practical workflows: (1) documenting and commenting code, (2) improving code readability/quality, and (3) fixing errors in code.",
          "wrongReasons": {
            "0": "Compiling bytecode, memory management, and package installation are runtime/environment tasks, not the three editing workflows.",
            "2": "Flowcharts and pseudocode belong to Chapter 1's pre-coding design phase, not editing existing code.",
            "3": "Password encryption, firewalls, and server backups are IT/cybersecurity administration topics."
          }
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
          "explanation": "Clear documentation and comments make code far easier for teammates (and your future self) to understand and maintain, and AI assistants can quickly draft accurate comments from existing code.",
          "wrongReasons": {
            "0": "Python ignores comments completely at runtime, so comments never speed up execution.",
            "1": "Comments are non-executable text; they cannot prevent runtime errors or turn into runnable code.",
            "3": "Comments are always optional in Python syntax—never required before for loops."
          }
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
          "explanation": "To make def f(n): with s and x readable, Copilot suggested descriptive, self-documenting names: calculate_sum for the function, total for s, and number for x.",
          "wrongReasons": {
            "1": "Three nested while loops would break both readability and algorithmic correctness (and removing return returns None).",
            "2": "Converting n to a string and calling eval() inside a loop adds complexity and bugs instead of readability.",
            "3": "Shortening names to single letters and stripping whitespace makes code WORSE to read—the exact opposite of the improvement."
          }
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
          "explanation": "Giving the AI clear diagnostic context—the exact error message, what output you expected vs. got, and the smallest isolated buggy snippet—dramatically improves fix accuracy.",
          "wrongReasons": {
            "0": "Dumping an entire multi-file project with no error description overwhelms context and confuses the assistant.",
            "2": "Hiding the expected output forces the AI to guess your intent, increasing the chance of a wrong fix.",
            "3": "Accepting AI edits blindly without running and testing them risks introducing new bugs."
          }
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
          "explanation": "An AI assistant only guesses intent from your prompt—it doesn't truly know your program's exact requirements, so unreviewed edits can silently introduce new bugs or miss subtle logic errors.",
          "wrongReasons": {
            "0": "PyCharm never crashes from accepting suggestions quickly without a delay.",
            "2": "GitHub Copilot does not charge per accepted suggestion.",
            "3": "Copilot generates code in the language of your open file (Python here), not C++."
          }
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
          "explanation": "Because the prompt asked ONLY to add comments, Copilot faithfully added clear explanatory comments line-by-line while leaving both the missing colon (syntax error) and wrong range() bound (logic error) completely untouched.",
          "wrongReasons": {
            "0": "Copilot followed the prompt literally—it commented the buggy code without fixing either error until prompted to fix them.",
            "1": "There is no math.sum() function, and Copilot did not delete the for loop.",
            "3": "Copilot did not refuse—it readily added comments even while the syntax error was still present."
          }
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
          "explanation": "Every Python function definition header MUST end with a colon (:), so writing 'def calculate_sum(n)' without ':' raises a SyntaxError.",
          "wrongReasons": {
            "1": "'def' is the exact right Python keyword for defining functions ('function' is JavaScript, not Python).",
            "2": "Variable assignments like total = 0 never require parentheses.",
            "3": "Using return inside a one-parameter function is completely normal and valid."
          }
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
          "explanation": "Because range() excludes its stop value, range(1, 5) only generated [1, 2, 3, 4] (sum = 10) and skipped 5; changing it to range(1, n + 1) includes n to sum 1+2+3+4+5 = 15.",
          "wrongReasons": {
            "0": "Initializing total = 1 would have inflated the sum by +1 (to 11 or 16), not dropped it by 5.",
            "1": "total = total + i adds i (equivalent to total += i); it does not subtract.",
            "3": "Indenting return total inside the for loop would have exited on the very first iteration (returning 1, not 10)."
          }
        }
      ]
    }
  ],
  "upcoming": []
};
