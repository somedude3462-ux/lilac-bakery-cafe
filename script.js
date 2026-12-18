const form = document.querySelector("#Events form");
const partyInput = form.querySelector('input[type="number"]');
const dateInput = form.querySelector('input[type="date"]');
const message = document.getElementById("formMessage");

// حساب تاريخ اليوم بصيغة YYYY-MM-DD حسب وقت الجهاز
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
const todayStr = `${year}-${month}-${day}`;

// منع اختيار تاريخ قديم من التقويم مباشرة
dateInput.min = todayStr;

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const partySize = Number(partyInput.value);
    const selectedDate = dateInput.value;

    // 1. التحقق من Party Size (ما يكون بالسالب أو صفر)
    if (!partyInput.value || isNaN(partySize) || partySize < 1) {
        message.textContent = "Party size must be at least 1.";
        message.className = "error";
        partyInput.focus();
        return;
    }

    // 2. التحقق من Event Date (ما يكون قديم)
    if (!selectedDate || selectedDate < todayStr) {
        message.textContent = "Please choose today or a future date.";
        message.className = "error";
        dateInput.focus();
        return;
    }

    // 3. إظهار رسالة الشكر وتفريغ الفورم
    message.textContent = "Thank you! Your event inquiry has been received.";
    message.className = "success";
    form.reset();
});