// Package weather provides tools to find out current weather condition according the the current //location.
package weather

// CurrentCondition represents a current weather condition.
var CurrentCondition string

// CurrentLocation represents the current lccation.
var CurrentLocation string

/* Forecast is a function that takes two arguments of type string and returns the CurrentCondition according to the given CurrentLocation. */
func Forecast(city, condition string) string {
	CurrentLocation, CurrentCondition = city, condition
	return CurrentLocation + " - current weather condition: " + CurrentCondition
}
