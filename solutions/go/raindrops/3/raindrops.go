package raindrops
import "fmt"

func Convert(number int) string {
	output := ""
    factors := []int{3,5,7}
    sounds := []string{"Pling", "Plang", "Plong"}
   	for i, r := range factors {
        if number % r == 0 {
            output += sounds[i]
        }
    }
	if len(output) == 0 { output = fmt.Sprint(number) }
	return output
}
