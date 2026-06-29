package cars

// CalculateWorkingCarsPerHour calculates how many working cars are
// produced by the assembly line every hour.
func CalculateWorkingCarsPerHour(productionRate int, successRate float64) float64 {
    return (float64(productionRate) * successRate) / 100
} 

// CalculateWorkingCarsPerMinute calculates how many working cars are
// produced by the assembly line every minute.
func CalculateWorkingCarsPerMinute(productionRate int, successRate float64) int {
    return int(CalculateWorkingCarsPerHour(productionRate, successRate) / 60)
}

// CalculateCost works out the cost of producing the given number of cars.
func CalculateCost(carsCount int) uint {
    singleCars := carsCount % 10
    carGroups := (carsCount - singleCars) /10
    if(carsCount % 10 == 0){
    	var carGroup = carsCount / 10
		return uint(95000 * carGroup)
    }else{
    	// var singleCars := carsCount % 10
        total := uint(carGroups * 95000 + singleCars * 10000)
        return total
    }
}
