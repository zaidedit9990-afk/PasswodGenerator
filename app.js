function generatePassword() {
    let passValues = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz123456789!@#$%^&*(){[";
    let passLength = 12;
    let pass = "";

    for (let i = 0; i < passLength; i++) {
        let randomNum = Math.floor(Math.random() * passValues.length);
        pass += passValues[randomNum];
    }

    // Box ke andar dikhao — page par kahi aur nahi
    document.getElementById("output").innerText = pass;
}
