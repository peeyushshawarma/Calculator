//on clicking any number button, the number should be displayed in the screen,
//if any operator is clicked, the next number shall be asked. whereas for C,=,back different thing shall be there.

const screen = document.getElementById("screen");
const buttons = document.querySelectorAll("#grid button");



buttons.forEach(button => {
    button.addEventListener("click", () => {
        let val = button.value;
        let operators = ["+", "-", "*", "/"];

        if (val === "C") {
            screen.textContent = "";
        } 
        else if (val === "Back") {
            screen.textContent = screen.textContent.slice(0, -1);
        } 
        else if (val === "=") {
            try {
                screen.textContent = eval(screen.textContent);
            } catch {
                screen.textContent = "Error";
            }
        } 
        else {
            // Prevent multiple operators
            if (operators.includes(val)) {
                let lastChar = screen.textContent.slice(-1);
                if (operators.includes(lastChar)) {
                    screen.textContent = screen.textContent.slice(0, -1) + val;
                    return;
                }
            }
            screen.textContent += val;
        }
    });
});



