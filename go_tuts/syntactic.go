package main

import "fmt"

func main() {

	day := 2

	if day >= 1 {
		fmt.Println("day greater than equal to 1")
	}else{
		fmt.Println("day less than 1")
	}

	switch day {
    case 1:
        fmt.Println("Monday")
    case 2:
        fmt.Println("Tuesday")
    case 3:
        fmt.Println("Wednesday")
    default:
        fmt.Println("Invalid day")
    }

	users := map[string]int{
		"Alice": 2, 
		"Bob": 4
	}	

	for key,value := range users{
		fmt.Println(key, value);
	}

	

}