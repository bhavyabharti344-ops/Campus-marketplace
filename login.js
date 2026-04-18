let generatedOTP;

document.getElementById("sendOtpBtn").addEventListener("click", function () {
    let name = document.getElementById("name").value;
    let contact = document.getElementById("contact").value;

    if (name === "" || contact === "") {
        alert("Please fill all details!");
        return;
    }

    generatedOTP = Math.floor(1000 + Math.random() * 9000);

    alert("Your OTP is: " + generatedOTP); // demo

    document.getElementById("otpBox").style.display = "block";
});

document.getElementById("verifyOtpBtn").addEventListener("click", function () {
    let userOTP = document.getElementById("otp").value;

    if (userOTP == generatedOTP) {
        alert("Login Successful ✅");

        localStorage.setItem("isLoggedIn", "true");

        window.location.href = "../Main/Main.html";
    } else {
        alert("Wrong OTP ❌");
    }
});