package lasagna

// TODO: define the 'PreparationTime()' function
func PreparationTime(layers []string, time int) int{
    if(time == 0){
		return len(layers) * 2
    }else {
    	return len(layers) * time
    }
}

// TODO: define the 'Quantities()' function
func Quantities(layers []string) (int, float64){
    noodles := 0
    sauce := 0.0
    for i := 0; i < len(layers); i++{
        if(layers[i] == "noodles"){
            noodles += 50
        }else if(layers[i] == "sauce"){
			sauce += 0.2
        }
    }
	return noodles, sauce
}

// TODO: define the 'AddSecretIngredient()' function
func AddSecretIngredient(list1, list2 []string) {
    list2[len(list2) -1] = list1[len(list1) -1]
}

// TODO: define the 'ScaleRecipe()' function
func ScaleRecipe(originalPortions []float64, portions int) []float64 {
    scaledPortions := make([]float64, len(originalPortions))
    for i := 0; i < len(originalPortions); i++ {
        scaledPortions[i] = originalPortions[i] * float64(portions) * 0.5
    }
	return scaledPortions
}

// Your first steps could be to read through the tasks, and create
// these functions with their correct parameter lists and return types.
// The function body only needs to contain `panic("")`.
// 
// This will make the tests compile, but they will fail.
// You can then implement the function logic one by one and see
// an increasing number of tests passing as you implement more 
// functionality.
