import json
import re

text = """
Which line correctly assigns the value 5 to a Bash variable?
A. chapter_number = 5
B. chapter_number=5
C. let chapter_number : 5
D. set chapter_number=5
What is the output of:
expr 5 + 2

A. 52
B. 7
C. 3
D. 5 + 2

In Bash, why is \* used in expr 5 \* 2?
A. To comment the line
B. To escape the multiplication symbol
C. To create a pointer
D. To begin a subshell
Which command accepts user input from the keyboard?
A. echo
B. read
C. input
D. scan
If chapter_number=5, what does echo $chapter_number print?
A. $chapter_number
B. 0
C. 5
D. chapter_number
Which of the following correctly increases chapter_number by 1 according to the notes?
A. chapter_number++
B. let chapter_number=$chapter_number+1
C. inc chapter_number
D. chapter_number = chapter_number + 1
What does $# represent in a Bash script?
A. Script name
B. Last command status
C. Number of arguments
D. All arguments
What does $@ represent?
A. Current user
B. All script arguments
C. Number of files in directory
D. Arithmetic expansion
If a script is run as:
bash vars.sh 1 2 4 5

what is the value of $#?
A. 2
B. 4
C. 5
D. 1

Which relational operator means “greater than” for integers in Bash?
A. -ge
B. -gt
C. >
D. ==
Which operator means “equal to” for integer comparison?
A. ==
B. =
C. -eq
D. -is
Which if statement is syntactically correct in Bash?
A. if[$num -gt 10]; then
B. if [ $num -gt 10 ]; then
C. if ($num -gt 10) then
D. if [num > 10]
What will this code print if num=8?
if [ $num -gt 10 ]; then
  echo "Number is greater than 10."
else
  echo "Number is not greater than 10."
fi

A. Number is greater than 10.
B. Number is not greater than 10.
C. 8
D. Nothing

In the three-number comparison example with num1=7, num2=12, num3=9, which is the largest?
A. 7
B. 9
C. 12
D. They are equal
In Bash, && means:
A. OR
B. AND
C. NOT
D. pipe
In Bash, || means:
A. AND
B. append
C. OR
D. compare strings
In the purchase discount example, what discount is applied if total_purchase=1500?
A. 10%
B. 15%
C. 20%
D. 25%
In the purchase discount example, what discount is applied if total_purchase=2500?
A. 10%
B. 15%
C. 20%
D. 25%
In the file test example, -f checks whether:
A. a file is executable
B. a regular file exists
C. a directory exists
D. a file is writable
In the file test example, -d checks whether:
A. the file is readable
B. it is a directory
C. it is empty
D. the path is hidden
In the file test example, -r means:
A. random
B. readable
C. removable
D. root-owned
In the string test example, -z checks whether:
A. two strings are equal
B. string is uppercase
C. string is empty
D. string contains numbers
In the string test example, -n checks whether:
A. string is not empty
B. string is numeric
C. strings are not equal
D. command failed
If:
string1=hello
string2=hello

what will [[ ${string1} == ${string2} ]] evaluate to?
A. false
B. syntax error
C. true
D. only for integers

What does $? store?
A. Number of arguments
B. Exit status of the last command
C. Current process ID
D. Shell version
In the notes, after ls nonexistingfile, what does $? indicate?
A. Success
B. Failure
C. Number of missing files
D. Size of file
In the arrays example:
fruits=("apple" "banana" "orange")

what is ${fruits[0]}?
A. banana
B. orange
C. apple
D. 0

What does ${#fruits[@]} return for the fruit array above?
A. 0
B. 2
C. 3
D. apple banana orange
In Bash arrays, indexing starts at:
A. 1
B. 0
C. -1
D. depends on shell
What does:
echo {0..9}

produce?
A. 0 1 2 3 4 5 6 7 8 9
B. 0..9
C. 10 numbers on separate files
D. syntax error

What does:
echo {1..3}{A..C}

produce?
A. 1A 2B 3C
B. 1A 1B 1C 2A 2B 2C 3A 3B 3C
C. A1 B1 C1 A2 B2 C2
D. {1..3}{A..C}

If:
start=4
end=9
echo {$start..$end}

what is printed before using eval?
A. 4 5 6 7 8 9
B. {4..9}
C. $start..$end
D. 49

Which command from the notes correctly expands variables in brace expansion?
A. run echo {$start..$end}
B. expand echo {$start..$end}
C. eval echo {$start..$end}
D. brace echo {$start..$end}
In a for loop, which keyword marks the start of the loop body?
A. begin
B. do
C. then
D. start
How many times does this loop run?
for i in {1..3}
do
  echo $i
done

A. 2
B. 3
C. 4
D. infinite

What will this loop print?
count=3
while [[ $count -gt 0 ]]
do
  echo $count
  count=$(($count-1))
done

A. 0 1 2
B. 3 2 1
C. 3 2 1 0
D. infinite loop

Why does this version become an infinite loop?
count=3
while [[ $count -gt 0 ]]
do
  echo $count
  let count=$count+1
done

A. while cannot use [[ ]]
B. count never changes
C. count keeps increasing, so condition stays true
D. echo resets the loop

In the nested loop:
for number in {1..3}
do
  for letter in a b
  do
    echo "number is $number, letter is $letter"
  done
done

how many total lines are printed?
A. 3
B. 5
C. 6
D. 9

In the argument loop:
for arg in "$@"
do
  echo "Argument: $arg"
done

what does "$@" do best?
A. Combines all arguments into one word only
B. Iterates through each argument separately
C. Counts arguments
D. Reads user input

In the until example:
count=1
until [[ $count -gt 10 ]]
do
  echo $count
  ((count++))
done

what is printed?
A. 0 through 10
B. 1 through 10
C. 1 through 9
D. only 10

True or False: In Bash, spaces are allowed around = in variable assignment.
True or False: read response stores user input in the variable response.
True or False: [[ "$name" == "admin" ]] is appropriate for string comparison.
True or False: -eq should be used for comparing strings like "admin" and "root".
True or False: continue skips the rest of the current iteration and moves to the next one.
True or False: break 2 can exit the outer loop when used inside an inner loop.
True or False: In Bash, function calls use parentheses like hello(Adam).
True or False: Variables inside functions are global unless you use local.
True or False: my_sum=$(add_seq2 5 10 15 20) captures the output of the function into a variable.
True or False: Aliases are generally better than functions for portability inside shell scripts.
"""

answers = """
B
B
B
B
C
B
C
B
B
B
C
B
B
C
B
C
C
D
B
B
B
C
A
C
B
B
C
C
B
A
B
B
C
B
B
B
C
C
B
B
False
True
True
False
True
True
False
True
True
False
"""

q_blocks = re.split(r'\n(?=(?:Which|What|In|If|True|How|Why))', text.strip())
ans_list = answers.strip().split()

print(f"Num questions: {len(q_blocks)}, Num answers: {len(ans_list)}")
parsed = []

for i, (qb, ans) in enumerate(zip(q_blocks, ans_list)):
    if qb.startswith("True or False"):
        options = ["True", "False"]
        correct_idx = options.index(ans)
        q = qb.replace("True or False: ", "")
        parsed.append({"question": q, "options": options, "correct": correct_idx})
    else:
        lines = qb.split('\n')
        opts = []
        q_lines = []
        for line in lines:
            if re.match(r'^[A-D]\.', line):
                opts.append(line.split('.', 1)[1].strip())
            else:
                q_lines.append(line)
        q_text = "\n".join(q_lines).strip()
        correct_idx = ord(ans) - ord('A')
        parsed.append({"question": q_text, "options": opts, "correct": correct_idx})

with open("data.js", "w") as f:
    f.write("const quizData = " + json.dumps(parsed, indent=2) + ";\n")
