package raindrops
import "fmt"

func Convert(number int) string {
    divisibleBy3 := number % 3 == 0
    divisibleBy5 := number % 5 == 0
    divisibleBy7 := number % 7 == 0
    divisibleByOnly3 := divisibleBy3 && !divisibleBy5 && !divisibleBy7
    divisibleByOnly5 := divisibleBy5 && !divisibleBy3 && !divisibleBy7
    divisibleByOnly7 := divisibleBy7 && !divisibleBy3 && !divisibleBy5
    divisibleBy3and5 := divisibleBy3 && divisibleBy5 && !divisibleBy7
    divisibleBy3and7 := divisibleBy3 && divisibleBy7 && !divisibleBy5
    divisibleBy5and7 := divisibleBy5 && divisibleBy7 && !divisibleBy3
    divisibleByAll := divisibleBy3 && divisibleBy5 && divisibleBy7
    notDivisible := !divisibleBy3 && !divisibleBy5 && !divisibleBy7
    cases := []bool{divisibleByOnly3, divisibleByOnly5, divisibleByOnly7,divisibleBy3and5,divisibleBy3and7,divisibleBy5and7,divisibleByAll, notDivisible}
	switch {
        case cases[0]:
    		return "Pling"
        case cases[1]:
    		return "Plang"
        case cases[2]:
    		return "Plong"
        case cases[3]:
    		return "PlingPlang"
        case cases[4]:
    		return "PlingPlong"
        case cases[5]:
    		return "PlangPlong"
        case cases[6]:
    		return "PlingPlangPlong"
        default:
    		return fmt.Sprint(number)
    }
}
