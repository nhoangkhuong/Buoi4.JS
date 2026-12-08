// define functions in this file

// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
    // Step 10: removing var gives box global scope so console.log(box) works
    box = "<div class='" + boxClass + "' id='div" + num + "'>";
    box += "This is div " + num;
    box += "</div>";
    return box;
}
