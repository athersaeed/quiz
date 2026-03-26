const quizData = [
  {
    "question": "Which line correctly assigns the value 5 to a Bash variable?",
    "options": [
      "chapter_number = 5",
      "chapter_number=5",
      "let chapter_number : 5",
      "set chapter_number=5"
    ],
    "correct": 1
  },
  {
    "question": "What is the output of:\nexpr 5 + 2",
    "options": [
      "52",
      "7",
      "3",
      "5 + 2"
    ],
    "correct": 1
  },
  {
    "question": "In Bash, why is \\* used in expr 5 \\* 2?",
    "options": [
      "To comment the line",
      "To escape the multiplication symbol",
      "To create a pointer",
      "To begin a subshell"
    ],
    "correct": 1
  },
  {
    "question": "Which command accepts user input from the keyboard?",
    "options": [
      "echo",
      "read",
      "input",
      "scan"
    ],
    "correct": 1
  },
  {
    "question": "If chapter_number=5, what does echo $chapter_number print?",
    "options": [
      "$chapter_number",
      "0",
      "5",
      "chapter_number"
    ],
    "correct": 2
  },
  {
    "question": "Which of the following correctly increases chapter_number by 1 according to the notes?",
    "options": [
      "chapter_number++",
      "let chapter_number=$chapter_number+1",
      "inc chapter_number",
      "chapter_number = chapter_number + 1"
    ],
    "correct": 1
  },
  {
    "question": "What does $# represent in a Bash script?",
    "options": [
      "Script name",
      "Last command status",
      "Number of arguments",
      "All arguments"
    ],
    "correct": 2
  },
  {
    "question": "What does $@ represent?",
    "options": [
      "Current user",
      "All script arguments",
      "Number of files in directory",
      "Arithmetic expansion"
    ],
    "correct": 1
  },
  {
    "question": "If a script is run as:\nbash vars.sh 1 2 4 5\n\nwhat is the value of $#?",
    "options": [
      "2",
      "4",
      "5",
      "1"
    ],
    "correct": 1
  },
  {
    "question": "Which relational operator means \u201cgreater than\u201d for integers in Bash?",
    "options": [
      "-ge",
      "-gt",
      ">",
      "=="
    ],
    "correct": 1
  },
  {
    "question": "Which operator means \u201cequal to\u201d for integer comparison?",
    "options": [
      "==",
      "=",
      "-eq",
      "-is"
    ],
    "correct": 2
  },
  {
    "question": "Which if statement is syntactically correct in Bash?",
    "options": [
      "if[$num -gt 10]; then",
      "if [ $num -gt 10 ]; then",
      "if ($num -gt 10) then",
      "if [num > 10]"
    ],
    "correct": 1
  },
  {
    "question": "What will this code print if num=8?\nif [ $num -gt 10 ]; then\n  echo \"Number is greater than 10.\"\nelse\n  echo \"Number is not greater than 10.\"\nfi",
    "options": [
      "Number is greater than 10.",
      "Number is not greater than 10.",
      "8",
      "Nothing"
    ],
    "correct": 1
  },
  {
    "question": "In the three-number comparison example with num1=7, num2=12, num3=9, which is the largest?",
    "options": [
      "7",
      "9",
      "12",
      "They are equal"
    ],
    "correct": 2
  },
  {
    "question": "In Bash, && means:",
    "options": [
      "OR",
      "AND",
      "NOT",
      "pipe"
    ],
    "correct": 1
  },
  {
    "question": "In Bash, || means:",
    "options": [
      "AND",
      "append",
      "OR",
      "compare strings"
    ],
    "correct": 2
  },
  {
    "question": "In the purchase discount example, what discount is applied if total_purchase=1500?",
    "options": [
      "10%",
      "15%",
      "20%",
      "25%"
    ],
    "correct": 2
  },
  {
    "question": "In the purchase discount example, what discount is applied if total_purchase=2500?",
    "options": [
      "10%",
      "15%",
      "20%",
      "25%"
    ],
    "correct": 3
  },
  {
    "question": "In the file test example, -f checks whether:",
    "options": [
      "a file is executable",
      "a regular file exists",
      "a directory exists",
      "a file is writable"
    ],
    "correct": 1
  },
  {
    "question": "In the file test example, -d checks whether:",
    "options": [
      "the file is readable",
      "it is a directory",
      "it is empty",
      "the path is hidden"
    ],
    "correct": 1
  },
  {
    "question": "In the file test example, -r means:",
    "options": [
      "random",
      "readable",
      "removable",
      "root-owned"
    ],
    "correct": 1
  },
  {
    "question": "In the string test example, -z checks whether:",
    "options": [
      "two strings are equal",
      "string is uppercase",
      "string is empty",
      "string contains numbers"
    ],
    "correct": 2
  },
  {
    "question": "In the string test example, -n checks whether:",
    "options": [
      "string is not empty",
      "string is numeric",
      "strings are not equal",
      "command failed"
    ],
    "correct": 0
  },
  {
    "question": "If:\nstring1=hello\nstring2=hello\n\nwhat will [[ ${string1} == ${string2} ]] evaluate to?",
    "options": [
      "false",
      "syntax error",
      "true",
      "only for integers"
    ],
    "correct": 2
  },
  {
    "question": "What does $? store?",
    "options": [
      "Number of arguments",
      "Exit status of the last command",
      "Current process ID",
      "Shell version"
    ],
    "correct": 1
  },
  {
    "question": "In the notes, after ls nonexistingfile, what does $? indicate?",
    "options": [
      "Success",
      "Failure",
      "Number of missing files",
      "Size of file"
    ],
    "correct": 1
  },
  {
    "question": "In the arrays example:\nfruits=(\"apple\" \"banana\" \"orange\")\n\nwhat is ${fruits[0]}?",
    "options": [
      "banana",
      "orange",
      "apple",
      "0"
    ],
    "correct": 2
  },
  {
    "question": "What does ${#fruits[@]} return for the fruit array above?",
    "options": [
      "0",
      "2",
      "3",
      "apple banana orange"
    ],
    "correct": 2
  },
  {
    "question": "In Bash arrays, indexing starts at:",
    "options": [
      "1",
      "0",
      "-1",
      "depends on shell"
    ],
    "correct": 1
  },
  {
    "question": "What does:\necho {0..9}\n\nproduce?",
    "options": [
      "0 1 2 3 4 5 6 7 8 9",
      "0..9",
      "10 numbers on separate files",
      "syntax error"
    ],
    "correct": 0
  },
  {
    "question": "What does:\necho {1..3}{A..C}\n\nproduce?",
    "options": [
      "1A 2B 3C",
      "1A 1B 1C 2A 2B 2C 3A 3B 3C",
      "A1 B1 C1 A2 B2 C2",
      "{1..3}{A..C}"
    ],
    "correct": 1
  },
  {
    "question": "If:\nstart=4\nend=9\necho {$start..$end}\n\nwhat is printed before using eval?",
    "options": [
      "4 5 6 7 8 9",
      "{4..9}",
      "$start..$end",
      "49"
    ],
    "correct": 1
  },
  {
    "question": "Which command from the notes correctly expands variables in brace expansion?",
    "options": [
      "run echo {$start..$end}",
      "expand echo {$start..$end}",
      "eval echo {$start..$end}",
      "brace echo {$start..$end}"
    ],
    "correct": 2
  },
  {
    "question": "In a for loop, which keyword marks the start of the loop body?",
    "options": [
      "begin",
      "do",
      "then",
      "start"
    ],
    "correct": 1
  },
  {
    "question": "How many times does this loop run?\nfor i in {1..3}\ndo\n  echo $i\ndone",
    "options": [
      "2",
      "3",
      "4",
      "infinite"
    ],
    "correct": 1
  },
  {
    "question": "What will this loop print?\ncount=3\nwhile [[ $count -gt 0 ]]\ndo\n  echo $count\n  count=$(($count-1))\ndone",
    "options": [
      "0 1 2",
      "3 2 1",
      "3 2 1 0",
      "infinite loop"
    ],
    "correct": 1
  },
  {
    "question": "Why does this version become an infinite loop?\ncount=3\nwhile [[ $count -gt 0 ]]\ndo\n  echo $count\n  let count=$count+1\ndone",
    "options": [
      "while cannot use [[ ]]",
      "count never changes",
      "count keeps increasing, so condition stays true",
      "echo resets the loop"
    ],
    "correct": 2
  },
  {
    "question": "In the nested loop:\nfor number in {1..3}\ndo\n  for letter in a b\n  do\n    echo \"number is $number, letter is $letter\"\n  done\ndone\n\nhow many total lines are printed?",
    "options": [
      "3",
      "5",
      "6",
      "9"
    ],
    "correct": 2
  },
  {
    "question": "In the argument loop:\nfor arg in \"$@\"\ndo\n  echo \"Argument: $arg\"\ndone\n\nwhat does \"$@\" do best?",
    "options": [
      "Combines all arguments into one word only",
      "Iterates through each argument separately",
      "Counts arguments",
      "Reads user input"
    ],
    "correct": 1
  },
  {
    "question": "In the until example:\ncount=1\nuntil [[ $count -gt 10 ]]\ndo\n  echo $count\n  ((count++))\ndone\n\nwhat is printed?",
    "options": [
      "0 through 10",
      "1 through 10",
      "1 through 9",
      "only 10"
    ],
    "correct": 1
  },
  {
    "question": "In Bash, spaces are allowed around = in variable assignment.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1
  },
  {
    "question": "read response stores user input in the variable response.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "question": "[[ \"$name\" == \"admin\" ]] is appropriate for string comparison.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "question": "-eq should be used for comparing strings like \"admin\" and \"root\".",
    "options": [
      "True",
      "False"
    ],
    "correct": 1
  },
  {
    "question": "continue skips the rest of the current iteration and moves to the next one.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "question": "break 2 can exit the outer loop when used inside an inner loop.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "question": "In Bash, function calls use parentheses like hello(Adam).",
    "options": [
      "True",
      "False"
    ],
    "correct": 1
  },
  {
    "question": "Variables inside functions are global unless you use local.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "question": "my_sum=$(add_seq2 5 10 15 20) captures the output of the function into a variable.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "question": "Aliases are generally better than functions for portability inside shell scripts.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1
  }
];
