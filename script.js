let customerName = document.getElementById("name");
let unitsConsumed = document.getElementById("units");

// Calculate Bill function
function calculateBill() {
    let name = customerName.value.trim();
    let units = Number(unitsConsumed.value);
    let rate = 0; // Declare rate in the outer scope

    // Check if fields are empty or invalid
    if (name === '' && unitsConsumed.value === '') {
        alert("All fields must be filled!");
        return;
    } else if (name === '') {
        alert("Customer Name should not be empty!");
        return;
    } else if (unitsConsumed.value === '' || units <= 0) {
        alert("Units should be greater than 0!");
        return;
    }

    // Calculate rates per units
    if (units <= 100) {
        rate = units * 5;
    } else if(units <= 200) {
        rate = (100 * 5) + ((units - 100) * 7);
    } else {
        rate = (100 * 5) + (100 * 7) + ((units - 200) * 10); 
    }

    // Display the result
    const displayResult = document.getElementById("display-result");
    displayResult.innerHTML = "Customer Name: " + name + "<br><br>" + "Units Consumed: " + units + "<br><br>" + "Total Bill: ₹" + rate + "<br>" + "<h2>---------------------------------------------</h2>";
}


function resetForm() {
    document.getElementById("name").value = '';
    document.getElementById("units").value = '';

    document.getElementById('display-result').innerHTML = "";
}