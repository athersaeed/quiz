#!/bin/bash

# Function to calculate average
calculate_average() {
    total=$(( $1 + $2 + $3 ))
    avg=$(( total / 3 ))
    echo $avg
}

# Function to check pass or fail
check_result() {
    if (( $1 >= 50 ))
    then
        echo "Pass"
    else
        echo "Fail"
    fi
}

# Function to display student report
student_report() {

    read -p "Enter student name: " name
    read -p "Enter score 1: " s1
    read -p "Enter score 2: " s2
    read -p "Enter score 3: " s3

    average=$(calculate_average $s1 $s2 $s3)
    result=$(check_result $average)

    echo "----------------------"
    echo "Student: $name"
    echo "Average: $average"
    echo "Result: $result"
    echo "----------------------"
}

# Main program loop
while true
do
    student_report

    read -p "Enter another student? (y/n): " answer

    if [[ $answer == "n" ]]
    then
        break
    fi
done

echo "Program finished."
