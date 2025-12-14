
const aadhaarInput = document.getElementById("aadhaar");
const otpInput = document.getElementById("otp");
const sendOtpBtn = document.getElementById("sendOtp");
const loginForm = document.getElementById("loginForm");


let generatedOtp = null;


function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

sendOtpBtn.addEventListener("click", () => {
  const aadhaar = aadhaarInput.value.trim();
  if (aadhaar.length !== 12 || !/^\d{12}$/.test(aadhaar)) {
    alert("Please enter a valid 12-digit Aadhaar number first.");
    return;
  }

  generatedOtp = generateOtp();
  alert(`OTP sent successfully!\n\nFor demo use: ${generatedOtp}`);
});


loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const aadhaar = aadhaarInput.value.trim();
  const otp = otpInput.value.trim();

  if (!aadhaar || aadhaar.length !== 12) {
    alert("Enter a valid 12-digit Aadhaar number.");
    return;
  }

  if (!otp || otp.length !== 6) {
    alert("Enter a valid 6-digit OTP.");
    return;
  }

  if (otp !== generatedOtp) {
    alert("Incorrect OTP. Try again.");
    return;
  }

 
  sessionStorage.setItem("aadhaar", aadhaar);
  alert("Login successful!");
  window.location.href = "dashboard.html";
});
