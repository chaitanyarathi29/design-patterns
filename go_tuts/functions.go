package main

import "fmt"

func add(a int, b int) int{
	return a+b
}

// //variadic function
// func varua(nums ... int){
// 	total := 0

// 	for _, num := range nums {
// 		total += num
// 	}
// 	return total
// }

func main() {

	fmt.Println(add(10,20))
	vals := []int{10, 20, 30, 40, 50, 60, 70, 80}

	fmt.Println(len(vals)) // 3
	fmt.Println(cap(vals)) // At least 3
}