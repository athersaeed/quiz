#!/bin/bash

# Ask user to enter numbers separated by space
echo "Enter numbers separated by spaces:"
read -a numbers   # stores input into array

sum=0
count=${#numbers[@]}

# Iterate through array
for num in "${numbers[@]}"
do
    ((sum += num))
done

# Calculate average
if (( count > 0 )); then
    average=$((sum / count))
    echo "Sum = $sum"
    echo "Count = $count"
    echo "Average = $average"
else
    echo "No numbers entered."
fi
