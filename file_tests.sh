#!/bin/bash

file=$1

# 1. Check if the file/path exists at all
if [[ -e ${file} ]]; then
    echo "File exists"
else
    echo "File does not exist"
fi

# 2. Check if it's a directory
if [[ -d ${file} ]]; then
    echo "It is a directory"
else
    echo "It is not a directory (likely a regular file)"
fi

# 3. Check Read permissions
if [[ -r ${file} ]]; then
    echo "File is readable"
else
    echo "File is NOT readable"
fi

# 4. Check Write permissions
if [[ -w ${file} ]]; then
    echo "File is writable"
else
    echo "File is NOT writable"
fi

# 5. Check Execute permissions
if [[ -x ${file} ]]; then
    echo "File is executable"
else
    echo "File is NOT executable"
fi

# 6. Check if file size is greater than zero
if [[ -s ${file} ]]; then
    echo "File is not empty"
else
    echo "File is empty"
fi
