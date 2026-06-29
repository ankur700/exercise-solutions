package techpalace
import "strings"
// WelcomeMessage returns a welcome message for the customer.
func WelcomeMessage(customer string) string {
    WelcomeMsg := "Welcome to the Tech Palace, " + strings.ToUpper(customer)
    return WelcomeMsg
}

// AddBorder adds a border to a welcome message.
func AddBorder(welcomeMsg string, numStarsPerLine int) string {
    starline := strings.Repeat("*", numStarsPerLine) 
    return starline + "\n" + welcomeMsg + "\n" + starline
}

// CleanupMessage cleans up an old marketing message.
func CleanupMessage(oldMsg string) string {
    split := strings.Split(oldMsg, "\n")
    result := strings.Trim(split[1], "*' '")
    return result
}
