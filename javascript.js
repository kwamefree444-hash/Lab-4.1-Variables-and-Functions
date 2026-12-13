function formatFullName(firstname, lastname) { // Created the function here
    if (!lastname || !firstname) // Purpose here is to declare if lastname or firstname are missing..
        return "Invalid Name Input" // Then to return "Invaild Name Input"
        else return `${lastname} ${firstname}` // But if lastname and firstname are not missing then to return the string
    }



// console.log(formatFullName("Makoto", "Yuki")) // Calling the function up above 



function calculateTotalCost(price, quantity, taxRate) { // Created the function here
   if (!price || !quantity || !taxRate) // Purpose here is to declare if price, quantity or taxRate are missing...
        return "Invalid input." // Then to return "Invaild input."


const totalCost = (price * quantity) * (1 + taxRate) // The formula to calculate the total cost.
return totalCost // Returns total cost

}

// console.log(calculateTotalCost(100, 2 ,2)) // Prints total cost in the console.



function checkEligibility(age, isEmployed) { // Created the function here
if (age > 18 && isEmployed) // Checks if you are older than 18 and are employed... 
    return "You are Eligible" // That you are eligible
else if (age > 18 || !isEmployed) // Checks if you are over 18 but not employed... 
    return "You are conditionally Eligible" // that you are conditonally eligible
else (age <= 18 && isEmployed) // Checks if you are 18 or younger if even you're employed...  
    return "You are not Eligible" // that you are not eligible
}


// console.log(checkEligibility(12, true))


