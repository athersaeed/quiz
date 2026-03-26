echo "Enter numbers seperated by space: "
read -a numbers # stores input into array

sum=0
count=${#numbers[@]}


for num in "${numbers[@]}"
do 
	((sum += num))
done

if (( count > 0)); then
	average=$((sum / count))
	echo "sum is $sum"
	echo "count is ${count}"
	echo "average is $average"
else
	echo "no numbers entered"
fi

