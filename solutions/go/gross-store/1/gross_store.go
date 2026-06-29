package gross

// import "fmt"

// Units stores the Gross Store unit measurements.
func Units() map[string]int {
	units := map[string]int{"quarter_of_a_dozen": 3, "half_of_a_dozen": 6, "dozen": 12, "small_gross": 120, "gross": 144, "great_gross": 1728}
    return units
}

// NewBill creates a new bill.
func NewBill() map[string]int {
	return make(map[string]int)
}

// AddItem adds an item to customer bill.
func AddItem(bill, units map[string]int, item, unit string) bool {

    itemQuantity, ok := units[unit]
    value, exists := bill[item]
	result := false
    
	if(ok && !exists){
		bill[item] = itemQuantity
        result = true
    }else if(ok && exists){
    	bill[item] = value + itemQuantity
        result = true
    }
	return result
}

// RemoveItem removes an item from customer bill.
func RemoveItem(bill, units map[string]int, item, unit string) bool {
	itemValue, exists := bill[item]
    unitValue, ok := units[unit]
    if(!exists || !ok || (itemValue - unitValue) < 0 ){
        return false
    }else if((itemValue - unitValue) == 0 ){
    	delete(bill, item)
        return true
    }else {
    	bill[item] = itemValue - unitValue
        return true
    }
}

// GetItem returns the quantity of an item that the customer has in his/her bill.
func GetItem(bill map[string]int, item string) (int, bool) {
	itemValue, ok := bill[item]
    return itemValue, ok
    
}
