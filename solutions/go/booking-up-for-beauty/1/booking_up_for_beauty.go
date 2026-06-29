package booking

import (
	"fmt"
	"time"
)

// Schedule returns a time.Time from a string containing a date.
func Schedule(date string) time.Time {
    format := "1/02/2006 15:04:05"
    t, _ := time.Parse(format, date)
    return t
}

// HasPassed returns whether a date has passed.
func HasPassed(date string) bool {
    inputDate, _ := time.Parse( "January 2, 2006 15:04:05", date)
    today := time.Now()
	return inputDate.Before(today)
}

// IsAfternoonAppointment returns whether a time is in the afternoon.
func IsAfternoonAppointment(date string) bool {
	inputDate, _ := time.Parse( "Monday, January 2, 2006 15:04:05", date)
    hour := inputDate.Hour()
    if hour >= 12 && hour < 18  {
        return true
    }
	return false
}

// Description returns a formatted string of the appointment time.
func Description(date string) string {
    inputDate, _ := time.Parse( "1/2/2006 15:04:05", date)
    weekDay := inputDate.Weekday()
    month := inputDate.Month()
    day := inputDate.Day()
    year := inputDate.Year()
    hour, minute, _ := inputDate.Clock()
    fmt.Println(weekDay, inputDate)
    return fmt.Sprintf("You have an appointment on %s, %s %d, %d, at %d:%d.", weekDay, month, day, year, hour, minute)
}

// AnniversaryDate returns a Time with this year's anniversary.
func AnniversaryDate() time.Time {
	t, _ := time.Parse("2006-01-2", fmt.Sprintf("%d-09-15", time.Now().Year()))
	return t
}
