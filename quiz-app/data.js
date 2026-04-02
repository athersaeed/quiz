const quizData = [
  // ============================================================
  // SECTION 1: SSH, MOSH, SCREEN, TMUX, AND BASH DEBUGGING
  // ============================================================
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "1. What does SSH stand for?",
    "options": ["System Shell", "Secure Shell", "Simple Socket Hub"],
    "correct": 1,
    "hint": "It's a cryptographic network protocol that provides a safe terminal environment."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "2. Which of the following is the correct syntax to connect to a remote server using SSH?",
    "options": ["ssh hostname@username", "ssh username@hostname", "ssh -c username hostname"],
    "correct": 1,
    "hint": "You need to specify \"who\" you are connecting as, followed by \"where\" you are connecting to."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "3. What is the default port number for an SSH connection?",
    "options": ["21", "22", "80"],
    "correct": 1,
    "hint": "It's one port higher than the default FTP port."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "4. Which flag is used in the ssh command to specify an identity file (private key)?",
    "options": ["-p", "-k", "-i"],
    "correct": 2,
    "hint": "The letter stands for \"identity\"."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "5. What command is used to securely copy files between a local and remote system over SSH?",
    "options": ["cp", "scp", "mosh"],
    "correct": 1,
    "hint": "It stands for \"Secure Copy Protocol\"."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "6. Which file can be created to define SSH configurations such as aliases, port numbers, and identity files for different hosts?",
    "options": ["/etc/ssh/ssh_config", "~/.ssh/config", "~/.bashrc"],
    "correct": 1,
    "hint": "It's located in the hidden SSH directory within your user's home folder."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "7. What is Mosh (Mobile Shell) particularly useful for?",
    "options": ["Transferring large files quickly", "Unstable or high-latency network connections", "Managing local databases"],
    "correct": 1,
    "hint": "Think about what happens to an SSH connection when you move between Wi-Fi networks."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "8. True or False: Mosh uses a completely different syntax than SSH for connecting to a remote server.",
    "options": ["True", "False"],
    "correct": 1,
    "hint": "Mosh was designed to be an easy drop-in replacement for SSH."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "9. What is the primary function of Screen and Tmux?",
    "options": ["They are compilers for bash scripts.", "They are network monitoring tools.", "They are terminal multiplexers that allow multiple sessions within a single connection."],
    "correct": 2,
    "hint": "They allow you to split your terminal and keep sessions running even if you disconnect."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "10. How do you start a named Screen session?",
    "options": ["screen -N session_name", "screen -S session_name", "screen --name session_name"],
    "correct": 1,
    "hint": "The flag is a capital letter standing for \"Session\"."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "11. What is the keyboard shortcut to detach from a current Screen session?",
    "options": ["Ctrl+C", "Ctrl+A, D", "Ctrl+B, D"],
    "correct": 1,
    "hint": "Screen's default command prefix is Ctrl+A, followed by a key that stands for \"Detach\"."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "12. What command is used to list currently running screen sessions to find their session IDs?",
    "options": ["screen -ls", "screen -list", "screen -show"],
    "correct": 0,
    "hint": "It uses the standard Linux command for \"list\" appended to a hyphen."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "13. If you have a detached screen session with ID 508, what command do you use to reconnect to it?",
    "options": ["screen -attach 508", "screen -r 508", "screen -c 508"],
    "correct": 1,
    "hint": "The flag stands for \"resume\" or \"reattach\"."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "14. How do you start a brand new Tmux session?",
    "options": ["tmux start", "tmux", "tmux new"],
    "correct": 1,
    "hint": "Simply invoking the tool's name is enough."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "15. What is the keyboard shortcut to detach from a current Tmux session?",
    "options": ["Ctrl+B, D", "Ctrl+A, D", "Ctrl+T, D"],
    "correct": 0,
    "hint": "Tmux uses a different default command prefix than Screen (Ctrl+B instead of Ctrl+A)."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "16. Which command re-attaches you to the last detached Tmux session?",
    "options": ["tmux -r", "tmux attach", "tmux resume"],
    "correct": 1,
    "hint": "It uses a full word rather than a single-letter flag."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "17. True or False: Screen and Tmux provide features like window splitting to persist sessions across network interruptions.",
    "options": ["True", "False"],
    "correct": 0,
    "hint": "These tools are specifically designed to keep your workspace intact if your SSH drops."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "18. True or False: SSH ensures confidentiality and integrity by providing encrypted communication over an unsecured network.",
    "options": ["True", "False"],
    "correct": 0,
    "hint": "This is the fundamental purpose of the protocol."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "19. What does Bash stand for?",
    "options": ["Basic Advanced Shell", "Bourne Again Shell", "Binary Application Shell"],
    "correct": 1,
    "hint": "It's a pun on the name of Stephen Bourne, the creator of its predecessor, the sh shell."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "20. Which built-in command can be added to inspect variable values and command outputs without using a dedicated debugger?",
    "options": ["print", "echo", "show"],
    "correct": 1,
    "hint": "It \"repeats\" back what you tell it to print to the terminal."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "21. How can you enable debug mode directly within a bash script?",
    "options": ["set -d", "set -x", "enable debug"],
    "correct": 1,
    "hint": "This flag traces the execution and prints each command before it runs."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "22. What happens when you run a script with debug mode (set -x) enabled?",
    "options": ["The script stops at the first error.", "Each line of the script is printed to the terminal before execution.", "It compiles the script into a binary executable."],
    "correct": 1,
    "hint": "It helps you visually trace what the script is actually doing step-by-step."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "23. If you want to STOP debugging a specific portion of your script after starting it with set -x, what command do you use?",
    "options": ["set +x", "set -stop", "set -x off"],
    "correct": 0,
    "hint": "In bash built-ins, a plus sign (+) often disables an option that a minus sign (-) enabled."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "24. What is Bashdb?",
    "options": ["A database management system for Bash", "A powerful debugger for Bash scripts", "A syntax highlighter for Bash"],
    "correct": 1,
    "hint": "The \"db\" in the name stands for debugger."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "25. What is the correct command to install Bashdb on a Debian/Ubuntu system?",
    "options": ["sudo yum install bashdb", "sudo apt-get install bashdb", "sudo pacman -S bashdb"],
    "correct": 1,
    "hint": "Debian/Ubuntu systems use the Advanced Package Tool."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "26. If you have a script named factorial.sh, how do you start debugging it using Bashdb?",
    "options": ["bashdb factorial.sh", "debug factorial.sh", "bash -d factorial.sh"],
    "correct": 0,
    "hint": "You invoke the debugger tool directly and pass the script as an argument."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "27. In the Bashdb debugger, what does the next or n command do?",
    "options": ["Steps into function calls", "Executes the current line and moves to the next line", "Skips the current line entirely"],
    "correct": 1,
    "hint": "It moves the execution forward by one line without diving deeper into subroutines."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "28. In the Bashdb debugger, which command steps *into* function calls?",
    "options": ["next or n", "step or s", "enter"],
    "correct": 1,
    "hint": "This command allows you to dive deep inside the logic of a function rather than passing over it."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "29. Which command sets a breakpoint at a specific line or function in Bashdb?",
    "options": ["break or b", "stop or s", "pause or p"],
    "correct": 0,
    "hint": "It tells the debugger where you want the execution to halt."
  },
  {
    "section": "SSH, Mosh, Screen, Tmux & Bash Debugging",
    "question": "30. True or False: In Bashdb, you can use the print or p command to inspect the value of a variable, such as print $a.",
    "options": ["True", "False"],
    "correct": 0,
    "hint": "Just like in standard gdb or Python's pdb, this is the standard way to evaluate variables."
  },

  // ============================================================
  // SECTION 2: THREADS IN C AND CONCURRENCY
  // ============================================================
  {
    "section": "Threads in C & Concurrency",
    "question": "31. Does the C programming language have built-in library support for multithreaded programming?",
    "options": ["Yes, it is natively supported in the core language.", "No, it relies on external third-party libraries like pthread.h.", "Yes, it uses the standard std-thread library.", "No, C cannot execute multithreaded programs under any circumstances."],
    "correct": 1,
    "hint": "Look closely at how C programs typically include headers for this functionality."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "32. What does the acronym POSIX stand for?",
    "options": ["Parallel Operating System Interface Execution", "Process Oriented Standard Interface", "Portable Operating System Interface", "Pre-Operation System Integration Extension"],
    "correct": 2,
    "hint": "It defines a standard that ensures compatibility across various Unix-like operating systems."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "33. True or False: In Linux, threads are essentially just processes with a shared address space.",
    "options": ["True", "False"],
    "correct": 0,
    "hint": "Linux handles them under the hood very similarly to lightweight processes."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "34. Which directory path can be used to count threads by looking at the total available sub-directories?",
    "options": ["/proc/<PID>/threads/", "/var/run/<PID>/", "/etc/<PID>/process/", "/proc/<PID>/task/"],
    "correct": 3,
    "hint": "Look for a directory that sounds like it holds smaller \"tasks\" of a process."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "35. When using the ps command, which argument is used to do a full-format listing?",
    "options": ["-e", "-f", "-L", "-a"],
    "correct": 1,
    "hint": "The flag stands for \"full\"."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "36. True or False: In the ps command output, LWP stands for Linux Window Protocol.",
    "options": ["True", "False"],
    "correct": 1,
    "hint": "It actually describes the nature of how Linux treats threads as \"light\" versions of something else."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "37. Which command shows threads per process using a tree-like structure?",
    "options": ["top", "ps", "pstree", "tree"],
    "correct": 2,
    "hint": "The name is a combination of \"ps\" and the visual structure it outputs."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "38. By default, does the top command display the thread count per process?",
    "options": ["Yes, it is always the first column displayed.", "Yes, it appears under the default THREADS column.", "No, you must add the 'nTH' column manually by configuring the displayed fields.", "No, the top command cannot display thread counts under any circumstances."],
    "correct": 2,
    "hint": "Top is highly customizable, but its default view focuses mostly on processes, CPU, and memory."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "39. What is a thread in the context of system programming?",
    "options": ["A heavy-weight process that isolates memory.", "A hardware component inside the CPU.", "A lightweight process that shares a common address space with the owner process.", "An external library used for formatting code."],
    "correct": 2,
    "hint": "It's a smaller unit of execution that lives inside a larger program."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "40. Why is context switching generally easier with user-level threads?",
    "options": ["Because it is handled directly by the CPU hardware.", "Because it requires kernel-mode privileges.", "Because it is done in the user space with a thread library.", "Because user-level threads do not use memory."],
    "correct": 2,
    "hint": "The operating system (kernel) doesn't have to intervene to switch between them."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "41. What is a significant disadvantage of user-level threads?",
    "options": ["They are very difficult to create.", "Multiprocessing is very difficult because it is independent of the kernel.", "They require kernel-mode privileges for thread switching.", "They are strictly platform-dependent."],
    "correct": 1,
    "hint": "Since the kernel doesn't know about them, it can't easily schedule them across multiple CPU cores."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "42. How does the kernel manage kernel-level threads?",
    "options": ["By using a program counter in the user space.", "By delegating management to an external thread library.", "By using a thread table that helps the kernel monitor all activities.", "By assigning them to a single core in the CPU."],
    "correct": 2,
    "hint": "The OS needs a data structure to keep track of their states."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "43. In terms of memory sharing, how do threads differ from processes?",
    "options": ["Threads are completely isolated from one another.", "Processes share memory easily, while threads do not.", "Threads share memory with other threads based on the task, whereas processes in an OS are isolated.", "Both threads and processes share the exact same global memory pool without isolation."],
    "correct": 2,
    "hint": "Processes have their own dedicated sandboxes; threads share the sandbox of their parent."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "44. What is the definition of \"Concurrency\" in system programming?",
    "options": ["Executing multiple tasks simultaneously at the exact same time using multiple processors.", "A mechanism that decreases the response time of the system by using a single processing unit.", "The process of isolating threads so they do not share memory.", "A situation where threads wait infinitely for a resource."],
    "correct": 1,
    "hint": "Concurrency creates the *illusion* that things are happening at the same time by switching quickly on one processor."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "45. True or False: Parallelism is a mechanism that increases computational speed by using a single processing unit to hide latency.",
    "options": ["True", "False"],
    "correct": 1,
    "hint": "Unlike concurrency, parallelism requires hardware capable of doing two things at the literal exact same time."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "46. What is the return type of the pthread_create function?",
    "options": ["void", "integer", "string", "boolean"],
    "correct": 1,
    "hint": "It typically returns 0 on success and an error code otherwise."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "47. What value does the pthread_join function return upon successful termination?",
    "options": ["1", "-1", "NULL", "0"],
    "correct": 3,
    "hint": "In C system programming, success is usually represented by a zero."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "48. What happens when you use the pthread_equal function and the two threads are found to be equal?",
    "options": ["The function returns zero.", "The function returns a nonzero value.", "The function throws an exception.", "The function merges the two threads."],
    "correct": 1,
    "hint": "Unlike strcmp, this function returns true (non-zero) when things match."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "49. True or False: If you want to pass multiple arguments to a custom thread function via pthread_create, you should use heterogeneous data types, such as a struct.",
    "options": ["True", "False"],
    "correct": 0,
    "hint": "pthread_create only accepts a single void *arg, so you have to package multiple items together."
  },
  {
    "section": "Threads in C & Concurrency",
    "question": "50. What is a \"Deadlock\" in a multithreaded environment?",
    "options": ["A lock that allows safe access to shared data.", "A condition where a thread executes too quickly and finishes before expected.", "A situation in which each thread waits for a resource held by another thread.", "When a program is subject to the unpredictable timing of other events."],
    "correct": 2,
    "hint": "Think of two cars at an intersection where neither will move until the other goes first."
  },

  // ============================================================
  // SECTION 3: GIT AND GITHUB
  // ============================================================
  {
    "section": "Git & GitHub",
    "question": "51. True or False: Git and GitHub are essentially the same thing; both are online platforms for hosting code.",
    "options": ["True", "False"],
    "correct": 1,
    "hint": "One is a command-line tool installed on your computer, the other is a website."
  },
  {
    "section": "Git & GitHub",
    "question": "52. Which of the following commands is used to check if Git is currently installed on your operating system?",
    "options": ["git status", "git install", "git --version", "git help"],
    "correct": 2,
    "hint": "You want to ask the program for its current release number."
  },
  {
    "section": "Git & GitHub",
    "question": "53. What command is used to configure your email address in Git globally?",
    "options": ["git config --global user.email \"your_email@example.com\"", "git set user.email \"your_email@example.com\"", "git email --global \"your_email@example.com\"", "git global config email \"your_email@example.com\""],
    "correct": 0,
    "hint": "You are modifying your global configuration settings."
  },
  {
    "section": "Git & GitHub",
    "question": "54. How can you test your SSH connection to GitHub in the terminal?",
    "options": ["ping github.com", "ssh -T git@github.com", "git ssh test", "ssh-keygen github"],
    "correct": 1,
    "hint": "You want to authenticate via SSH to the git user at github.com."
  },
  {
    "section": "Git & GitHub",
    "question": "55. True or False: The git init command is used to create a new Git repository from an existing directory.",
    "options": ["True", "False"],
    "correct": 0,
    "hint": "\"Init\" stands for initialize."
  },
  {
    "section": "Git & GitHub",
    "question": "56. Git tracks files in three main states. Which of the following is NOT one of those states?",
    "options": ["Modified", "Uploaded", "Staged", "Committed"],
    "correct": 1,
    "hint": "Git doesn't use internet-centric terms for its core local states."
  },
  {
    "section": "Git & GitHub",
    "question": "57. Which command is used to move a modified file into the staging area in preparation for the next commit?",
    "options": ["git push", "git stage", "git commit", "git add"],
    "correct": 3,
    "hint": "You are \"adding\" it to the index."
  },
  {
    "section": "Git & GitHub",
    "question": "58. True or False: If you omit the -m flag when running the git commit command, Git will automatically generate a random commit message for you.",
    "options": ["True", "False"],
    "correct": 1,
    "hint": "Git forces you to be descriptive; if you don't provide a message, it opens up a text editor."
  },
  {
    "section": "Git & GitHub",
    "question": "59. Which command displays the list of all commits that have been made to the repository so far?",
    "options": ["git diff", "git status", "git log", "git history"],
    "correct": 2,
    "hint": "It acts like a diary or journal of your repository's history."
  },
  {
    "section": "Git & GitHub",
    "question": "60. When using the ultimate log format (git log --pretty=format:'...'), what does the %h specify?",
    "options": ["The author's name", "The abbreviated hash of the commit", "The commit comment", "The author's date"],
    "correct": 1,
    "hint": "It stands for a short version of the cryptographic SHA-1 identifier."
  },
  {
    "section": "Git & GitHub",
    "question": "61. If you modified a file in your local working directory and want to revert it back to the repository's last committed version (before staging), which command should you use?",
    "options": ["git checkout [filename]", "git revert [filename]", "git reset [filename]", "git undo [filename]"],
    "correct": 0,
    "hint": "It's the same command you use to switch branches."
  },
  {
    "section": "Git & GitHub",
    "question": "62. True or False: The git revert HEAD command is used to safely generate a new commit that removes the changes introduced by your previous unwanted commit.",
    "options": ["True", "False"],
    "correct": 0,
    "hint": "It is considered safe because it does not erase history; it just writes a new \"undo\" action."
  },
  {
    "section": "Git & GitHub",
    "question": "63. What command provides a detailed view of the differences between unstaged changes in your working directory and the last commit?",
    "options": ["git status", "git diff", "git log --changes", "git compare"],
    "correct": 1,
    "hint": "It stands for \"differences\"."
  },
  {
    "section": "Git & GitHub",
    "question": "64. What is the primary purpose of the .gitignore file?",
    "options": ["To delete files permanently from your computer.", "To exclude specific files (like binaries or sensitive info) from being tracked by Git.", "To compress large files before pushing to GitHub.", "To ignore error messages generated by the terminal."],
    "correct": 1,
    "hint": "It tells Git to pretend certain files do not exist."
  },
  {
    "section": "Git & GitHub",
    "question": "65. How can you combine branch creation and switching into a single command?",
    "options": ["git branch -c [branch-name]", "git checkout -b [branch-name]", "git branch --switch [branch-name]", "git switch -new [branch-name]"],
    "correct": 1,
    "hint": "Use the checkout command with a flag that stands for \"branch\"."
  },
  {
    "section": "Git & GitHub",
    "question": "66. True or False: During a merge conflict, the text block between <<<<<<< HEAD and ======= shows the version of the line coming from the branch you are merging *into* your current branch.",
    "options": ["True", "False"],
    "correct": 1,
    "hint": "HEAD always points to your *current* branch's state."
  },
  {
    "section": "Git & GitHub",
    "question": "67. What command adds a new remote repository connection and names it \"origin\"?",
    "options": ["git remote new origin [URL]", "git remote add origin [URL]", "git add remote origin [URL]", "git connect origin [URL]"],
    "correct": 1,
    "hint": "You want to \"add\" a new \"remote\" named \"origin\"."
  },
  {
    "section": "Git & GitHub",
    "question": "68. True or False: Markdown is a complex language similar to XML and HTML, making it very difficult to read as plain text.",
    "options": ["True", "False"],
    "correct": 1,
    "hint": "Markdown was explicitly designed to be easily readable in plain text editors."
  },
  {
    "section": "Git & GitHub",
    "question": "69. Which Markdown syntax creates a large heading?",
    "options": ["** This is a large heading **", "<h1>This is a large heading</h1>", "# This is a large heading", "## This is a large heading"],
    "correct": 2,
    "hint": "It uses the hash/pound symbol."
  },
  {
    "section": "Git & GitHub",
    "question": "70. What is the primary purpose of a \"Pull Request\" on GitHub?",
    "options": ["To automatically download the latest changes from the master branch to your local machine.", "To request a deletion of a repository from the server.", "To allow for comparison and feedback before merging changes from one branch to another.", "To force a remote repository to accept unauthorized changes."],
    "correct": 2,
    "hint": "It's a formal way to ask maintainers to review your work before combining it with the main project."
  },

  // ============================================================
  // SECTION 4: THREADING ARCHITECTURE & CONCURRENCY (WEEK 12)
  // ============================================================
  {
    "section": "Threading Architecture & Concurrency",
    "question": "71. In a multithreaded process architecture, what do individual threads share with each other?",
    "options": ["Registers and Stack", "Program Counter and Registers", "Data, Files, and Code Base", "Only the Stack space"],
    "correct": 2,
    "hint": "Threads have their own memory for execution tracking, but share the overarching program resources."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "72. Which of the following is a primary advantage of using threads?",
    "options": ["They completely eliminate the need for a CPU.", "They increase the time required for context switching.", "They require complex system calls to create.", "Thread communication is much faster than process communication because they share a common address space."],
    "correct": 3,
    "hint": "Sharing an address space makes passing information much easier than passing it between isolated sandboxes."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "73. True or False: Context switching is generally faster in kernel-level threads compared to user-level threads.",
    "options": ["True", "False"],
    "correct": 1,
    "hint": "Kernel space requires more overhead and privileges, while user space can be managed by a simple library."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "74. What is a major disadvantage of user-level threads regarding input/output (I/O) operations?",
    "options": ["They cannot perform any I/O operations at all.", "They require nonblocking I/O calls, otherwise the entire process may be blocked in the kernel.", "They require root privileges for every I/O call.", "They encrypt all I/O calls, slowing down the system."],
    "correct": 1,
    "hint": "Because the kernel doesn't know about user-level threads, if one thread stops to wait for a file, the kernel pauses the whole process."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "75. Which of the following are examples of kernel-level threads?",
    "options": ["POSIX threads and Java threads", "Win32 and Solaris", "Python threads and C++ threads", "Node.js workers"],
    "correct": 1,
    "hint": "Think of operating system specific implementations."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "76. True or False: Multiprocessing is done very easily with kernel-level threads compared to user-level threads.",
    "options": ["True", "False"],
    "correct": 0,
    "hint": "The kernel is aware of kernel-level threads, meaning it can easily assign them to different CPU cores."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "77. In the \"New\" state of the process/thread life cycle, how is a new PROCESS typically created before being added to the queue?",
    "options": ["By the pthread_create function", "By a system call, generally fork()", "By allocating virtual memory", "By the CPU core directly"],
    "correct": 1,
    "hint": "Processes require heavy lifting from the operating system via a specific system call."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "78. What happens if the sleep method is called on a thread or process that is currently in the \"Running\" state?",
    "options": ["It goes to the Terminated state.", "It goes to the Ready state.", "It goes to the Wait state.", "It goes to the New state."],
    "correct": 2,
    "hint": "Sleep implies a temporary pause where it cannot execute until time is up."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "79. When a process or thread resumes from the \"Wait\" state, which state does it transition to?",
    "options": ["Running", "Terminated", "New", "Ready"],
    "correct": 3,
    "hint": "It doesn't jump straight back into the CPU; it has to get back in line."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "80. How do processes and threads differ in terms of management?",
    "options": ["Threads depend on system calls, while processes do not.", "Threads do not depend on any OS system calls, while a process depends on system calls.", "Both depend entirely on OS system calls.", "Neither depends on OS system calls."],
    "correct": 1,
    "hint": "User-level threads are handled by libraries, whereas processes are fundamental OS constructs."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "81. True or False: A single-threaded application can utilize the multiple CPU cores that are available in a modern machine.",
    "options": ["True", "False"],
    "correct": 1,
    "hint": "A single thread can only execute on one processor at a time."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "82. In concurrency, how does the system create the illusion that all processes are running simultaneously?",
    "options": ["By utilizing exactly one thread per CPU core.", "By running everything simultaneously at the exact same millisecond.", "By dividing a major task into subtasks that execute simultaneously but not at the same time, hiding latency.", "By permanently locking resources."],
    "correct": 2,
    "hint": "It's essentially very fast juggling by a single processing unit."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "83. What is the definition of \"Parallelism\"?",
    "options": ["A mechanism that increases computational speed by using multiple processors.", "Executing tasks on a single processing unit.", "Dividing one process into isolated memory blocks.", "When a single thread handles all input/output operations."],
    "correct": 0,
    "hint": "It requires hardware capable of doing two things at the literal exact same time."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "84. What happens in a \"Race Condition\"?",
    "options": ["A thread waits infinitely for a resource held by another thread.", "A program is subject to the progression or timing of other uncontrollable events.", "The CPU executes instructions out of order to save time.", "Two processes attempt to delete the same file."],
    "correct": 1,
    "hint": "It occurs when the outcome depends on which thread finishes its task first."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "85. What is a \"Mutex\"?",
    "options": ["A variable that tracks how many times a thread has been executed.", "A compiler warning for multithreaded code.", "A lock that allows us to regulate access to data and prevent shared resources from being used at the same time.", "An algorithm used to schedule CPU tasks."],
    "correct": 2,
    "hint": "The term stands for \"Mutual Exclusion\"."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "86. True or False: The classic \"Dining Philosopher Problem\" is an example of a situation where threads can easily experience a Deadlock.",
    "options": ["True", "False"],
    "correct": 0,
    "hint": "If every philosopher picks up their left chopstick at the exact same time, they all wait forever for the right one."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "87. Which function terminates a calling thread and returns a specific value indicating its exit status?",
    "options": ["pthread_cancel", "pthread_exit", "pthread_detach", "pthread_stop"],
    "correct": 1,
    "hint": "It takes void *retval as an argument."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "88. If you have a normal default thread in C, what should the second argument (pthread_attr_t *attr) of pthread_create be set to?",
    "options": ["1", "DEFAULT", "NULL", "0"],
    "correct": 2,
    "hint": "It means \"no special attributes needed\"."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "89. What is the return type of the start_routine parameter passed into pthread_create?",
    "options": ["int", "void *", "pthread_t", "char *"],
    "correct": 1,
    "hint": "It typecasts return types explicitly and can be pointing to any data type."
  },
  {
    "section": "Threading Architecture & Concurrency",
    "question": "90. What is the primary difference between Multitasking and Multithreading?",
    "options": ["Multitasking is only for Windows, Multithreading is for Linux.", "Multitasking uses multiple CPUs, Multithreading uses one CPU.", "Multitasking works on the process, whereas multithreading works on threads.", "There is no difference; they are exact synonyms."],
    "correct": 2,
    "hint": "One deals with running multiple whole applications (like Chrome and iTunes), the other deals with multiple tasks within one application."
  }
];
