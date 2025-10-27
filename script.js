


function calcul(a, b, op) {
    if (op === "+") {
        return a + b;
    } else if (op === "-") {
        return a - b;
    } else if  (op === "*") {
        return a * b;
    } else if (op === "/")  {
        if (b != 0) {
            return a / b;
        } else {
            return "Erreur : division par zéro !";
        }
    } else if ((op === "%")) {
        return a % b;
    } else {
        return "Erreur : operateur inconnu"
    }
}
alert (calcul(3,4,"/"));
alert (calcul(3,4,"%"));