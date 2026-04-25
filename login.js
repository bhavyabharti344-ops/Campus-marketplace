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

<<<<<<< HEAD
        window.location.href = "../Main/Main.html";
=======
        window.location.href = "main/index.html";
>>>>>>> c1e1d8cb35fdf19c436dd2d800dcbd4a29fdfb39
    } else {
        alert("Wrong OTP ❌");
    }
});