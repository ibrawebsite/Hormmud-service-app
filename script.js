document.addEventListener("DOMContentLoaded", () => {

  const customer = { name: "", phone: "", service: "" };
  

  const nameInput = document.getElementById("name");
  const phoneInput = document.getElementById("phone");
  const serviceInput = document.getElementById("service");
  const message = document.getElementById("message");
  const registerBtn = document.getElementById("registerBtn");

  // ===== Live phone validation (numeric range) =====
  phoneInput.addEventListener("input", (event) => {
    let phoneN = event.target.value.trim();

    // Only digits allowed
    if (!/^\d*$/.test(phoneN)) {
      phoneInput.style.border = "2px solid red";
      message.textContent = "Phone must contain only digits";
      message.className = "error";
      return;
    }

    // Convert to number
    if (phoneN.length === 9) { // only check range if full 9 digits entered
      let num = parseInt(phoneN, 10);
      if (num >= 610000000 && num <= 619999999) {
        phoneInput.style.border = "2px solid green";
        message.textContent = "Phone number is valid ✅";
        message.className = "success";
      } else {
        phoneInput.style.border = "2px solid red";
        message.textContent = "Phone number is out of allowed range";
        message.className = "error";
      }
    } else {
      // less than 9 digits typed
      phoneInput.style.border = "";
      message.textContent = "";
      message.className = "";
    }
  });

  // ===== Register button validation =====
  registerBtn.addEventListener("click", () => {

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const service = serviceInput.value;

    // reset UI
    message.textContent = "";
    message.className = "";
    nameInput.style.border = "";
    phoneInput.style.border = "";

    // ===== Name validation =====
    if (!name) {
      nameInput.focus();
      nameInput.style.border = "2px solid red";
      message.textContent = "Please enter your name";
      message.className = "error";
      return;
    }
    if (!/^[A-Za-z ]+$/.test(name)) {
      nameInput.focus();
      nameInput.style.border = "2px solid red";
      message.textContent = "Name must contain only letters";
      message.className = "error";
      return;
    } else {
      nameInput.style.border = "2px solid green";
    }

    
  // ===== Phone validation (numeric range) =====
  if (!/^\d{9}$/.test(phone)) {
    phoneInput.focus();
    phoneInput.style.border = "2px solid red";
    message.textContent = "Phone must have 9 digits";
    message.className = "error";
    return;
  }
    // ===== Service validation =====
    if (!service) {
      serviceInput.focus();
      message.textContent = "Please select a service";
      message.className = "error";
      return;
    }


    const num = parseInt(phone, 10);
    if (num < 610000000 || num > 619999999) {
      phoneInput.focus();
      phoneInput.style.border = "2px solid red";
      message.textContent = "Phone number is out of allowed range";
      message.className = "error";
      return;
    } else {
      phoneInput.style.border = "2px solid green";
    }

    // ===== All validations passed =====
    customer.name = name;
    customer.phone = phone;
    customer.service = service;

    message.textContent = `Customer ${customer.name} recorded successfully ✅`;
    message.className = "success";

    // ===== Clear inputs after successful record =====
    nameInput.value = "";
    phoneInput.value = "";
    serviceInput.value = "";
    nameInput.style.border = "";
    phoneInput.style.border = "";
  });

});
