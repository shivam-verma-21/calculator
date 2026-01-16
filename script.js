let string = "";
let resultShown = false;
let Operatot = false;
let buttons = document.querySelectorAll('.button');
Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {

        if (resultShown && !isNaN(e.target.innerHTML)) {
            string = e.target.innerHTML;
            document.querySelector('input').value = string;
            resultShown = false;
            return;
        }
        if (e.target.innerHTML == '=') {
            string = eval(string);
            document.querySelector('input').value = string;
            resultShown = true;
            Operatot = false;
        }

        else if (e.target.innerHTML == 'C') {
            string = "";
            document.querySelector('input').value = string;
        }
        else if (e.target.innerHTML == 'x²') {
            string = string * string;
            document.querySelector('input').value = string;
            resultShown = true;
            Operatot = false;
        }
        else if (e.target.innerHTML == 'CE') {
            string = 0;
            document.querySelector('input').value = string;
            string = "";

        }
        else if (e.target.innerHTML == '√x') {
            string = Math.sqrt(string);
            document.querySelector('input').value = string
            resultShown = true;
            Operatot = false;
        }
        else if (e.target.innerHTML == '÷') {
            string = string + '/';
            document.querySelector('input').value = string;
            resultShown = false;
            Operatot = true;
        }

        else if (e.target.innerHTML == 'x') {
            string = string + '*';
            document.querySelector('input').value = string;
            resultShown = false;
            Operatot = true;
        }

        else if (e.target.innerHTML == '1/x') {
            if (string == 0) {
                string = "Not Define";
                document.querySelector('input').value = string;
                string = "";

            }
            else {
                string = 1 / string;
                document.querySelector('input').value = string;
            }
            resultShown = true;
            Operatot = false;
        }

        else if (e.target.innerHTML == '±') {
            if (string.startsWith('-')) {
                string = string.slice(1);
            }
            else {
                string = '-' + string;
            }
            document.querySelector('input').value = string;
            resultShown = false;
            Operatot = true;
        }
        else if (e.target.innerHTML == '⌫') {
            let n = string.length;
            string = string.slice(0, n - 1);
            document.querySelector('input').value = string;
        }
        else if (e.target.innerHTML == '*' || e.target.innerHTML == '+' || e.target.innerHTML == '-' || e.target.innerHTML == '/' || e.target.innerHTML == '%') {
            string = string + e.target.innerHTML;
            document.querySelector('input').value = string;
            resultShown = false;
            Operatot = true;
        }
        else {
            console.log(e.target);
            string = string + e.target.innerHTML;
            document.querySelector('input').value = string;
        }
    })
})