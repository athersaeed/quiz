#!/bin/bash

string1=$1
string2=$2

if [[ -z ${string1} ]]; then
    echo "String1 is empty"
fi

if [[ -n ${string1} ]]; then
    echo "String1 is not empty"
fi

if [[ ${string1} == ${string2} ]]; then
    echo "Strings are equal"
fi

if [[ ${string1} != ${string2} ]]; then
    echo "Strings are different"
fi
