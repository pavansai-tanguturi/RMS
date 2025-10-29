
function submit(){
    const dateInput = document.querySelector("#full-date").value;
    let DD = "";
    let MM = "";
    let CC = "";
    let YY = "";
    if (dateInput) {
        // dateInput format is yyyy-mm-dd
        const [fullYear, month, day] = dateInput.split("-");
        DD = day;
        MM = month;
        CC = fullYear.substring(0, 2); // first two digits
        YY = fullYear.substring(2, 4); // last two digits
    }
    const v = dateInput;
    
    if(v!==""){
        if(DD>0 && DD<=31)
        {
            if(MM>0 && MM<=12)
            {
                // Fill the table and collect values in a 2D array
                let grid = [
                    [parseInt(DD), parseInt(MM), parseInt(CC), parseInt(YY)],
                    [parseInt(YY)+1, parseInt(CC)-1, parseInt(MM)-3, parseInt(DD)+3],
                    [parseInt(MM)-2, parseInt(DD)+2, parseInt(YY)+2, parseInt(CC)-2],
                    [parseInt(CC)+1, parseInt(YY)-1, parseInt(DD)+1, parseInt(MM)-1]
                ];

                // Update all cells
                for(let i=0;i<4;i++){
                    for(let j=0;j<4;j++){
                        let val = grid[i][j];
                        document.querySelector(`.cell-${i}-${j}`).innerHTML = formatTwoDigits(val);
                    }
                }

                // Row sums
                for(let i=0;i<4;i++){
                    let sum = grid[i].reduce((a,b)=>a+b,0);
                    document.querySelector(`.sum-row-${i}`).innerHTML = sum;
                }
                // Column sums
                for(let j=0;j<4;j++){
                    let sum = 0;
                    for(let i=0;i<4;i++) sum += grid[i][j];
                    document.querySelector(`.sum-col-${j}`).innerHTML = sum;
                }
                // Total sum (all cells)
                let total = grid.flat().reduce((a,b)=>a+b,0);
                document.querySelector('.sum-total').innerHTML = total;
            }
            else{
                clearAllFields();
                alert("invalid month");
            }
        }
        else{
            clearAllFields();
            alert("invalid date");
        }
    }
    else{
        alert("enter the date");
    }
}

function clearAllFields() {
    const inputField = document.querySelector("#full-date");
    if (inputField) inputField.value = null;
}

function handleArrowKeys(event, nextFieldId, prevFieldId) {
    // No arrow key navigation needed for single date input
    return;
}

function formatTwoDigits(value) {
    value = parseInt(value);
    if (isNaN(value)) {
        return "00";
    }

    if (value >= 0) {
        return (value < 10 ? "0" : "") + value;
    } else {
        const absoluteValue = Math.abs(value);
        return "-" + (absoluteValue < 10 ? "0" : "") + absoluteValue;
    }
}
