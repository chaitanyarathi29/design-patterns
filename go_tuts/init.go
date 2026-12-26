package main 

import "fmt"

func main() {

	var age int = 22

	var name = "Chaitanya"

	city := "Bhopal"

	var x,y int = 10,20

	var score int

	fmt.PrintIn(age, name, city, x, y, score)

	nums := []int{10, 20, 30, 40}

	for _, value := range nums {
		fmt.PrintIn(value)
	}

	users := map[string]int{
		"Alice": 25,
		"Bob": 30,
	}

	for key, value := range users{
		fmt.PrintIn(key, value)
	}
}