package interest

// InterestRate returns the interest rate for the provided balance.
func InterestRate(balance float64) float32 {
    switch {	
        case balance >= 0 && balance < 1000:
    		return 0.5
        case balance >= 1000 && balance < 5000:
    		return 1.621
        case balance >= 5000:
    		return 2.475
		default:
    		return 3.213
    }

}

// Interest calculates the interest for the provided balance.
func Interest(balance float64) float64 {
	rate := float64(InterestRate(balance))
    return (balance * rate)/100
}

// AnnualBalanceUpdate calculates the annual balance update, taking into account the interest rate.
func AnnualBalanceUpdate(balance float64) float64 {
    interest := Interest(balance)
    return balance + interest
}

// YearsBeforeDesiredBalance calculates the minimum number of years required to reach the desired balance.
func YearsBeforeDesiredBalance(balance, targetBalance float64) int {
    years := 0
    for i := 0; balance <= targetBalance; i++ {
        if balance >= targetBalance {return years}
        balance += Interest(balance)
        years++
    }
	return years
}
