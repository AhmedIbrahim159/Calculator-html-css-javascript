const calculator = document.querySelector('.calculator');
const display = document.querySelector('.display_area');

calculator.addEventListener('click', function (e) {
    if (e.target.nodeName == 'BUTTON') {
        switch (e.target.textContent) {
            case 'C':
                display.textContent = '';
                break;
            case 'del':
                deleteOne();
                break;
            case '=':
                evaluate();
                break;
            default:
                appendToDisplay(e.target.textContent);
        }
    }
});

function appendToDisplay(value) {
    display.textContent += value;
}

function deleteOne() {
    let currentText = display.textContent;
    display.textContent = currentText.slice(0, -1);
}

function evaluate() {
    try {
        display.textContent = eval(display.textContent);
    } catch (error) {
        display.textContent = 'Error';
    }
}
