
    // select elements
    const passwordBox = document.getElementById("Password");
    const copyIcon = document.querySelector(".fa-copy");
    const generateBtn = document.querySelector("button");

    // characters for password
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+<>?";

    const passwordLength = 12; // default length

    function createPassword() {
        let password = "";
        for (let i = 0; i < passwordLength; i++) {
            const randomIndex = Math.floor(Math.random() * chars.length);
            password += chars[randomIndex];
        }
        passwordBox.value = password;
    }

    function copyPassword() {
        if (passwordBox.value === "") {
            alert("First generate a password!");
            return;
        }
        passwordBox.select();
        document.execCommand("copy");  // copy to clipboard
        alert("Password copied!");
    }

    // events
    generateBtn.addEventListener("click", createPassword);
    copyIcon.addEventListener("click", copyPassword);
