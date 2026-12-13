function formatFullName(firstname, lastname) { // Created the function here
    if (!lastname || !firstname) // Purpose here is to declare if lastname or firstname are missing..
    return "Invalid Name Input" // Then to return "Invaild Name Input"
    else return `${lastname} ${firstname}` // But if lastname and firstname are not missing then to return the string
    }



console.log(formatFullName("Makoto", "Yuki")) // Calling the function up above 







