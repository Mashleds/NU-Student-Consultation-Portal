
const form = document.getElementById("bookingForm");

const fields = {
    name: document.getElementById("name"),
    instructor: document.getElementById("instructor"),
    subject: document.getElementById("subject"),
    date: document.getElementById("date"),
    reason: document.getElementById("reason")
};

const dateError = document.getElementById("dateError");

const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
fields.date.min = today.toISOString().split("T")[0];

function updateSummary() {
    document.getElementById("sName").textContent =
        fields.name.value.trim() || "—";

    document.getElementById("sInstructor").textContent =
        fields.instructor.value || "—";

    document.getElementById("sSubject").textContent =
        fields.subject.value.trim() || "—";

    document.getElementById("sDate").textContent =
        fields.date.value
            ? new Date(fields.date.value + "T00:00:00").toLocaleDateString("en-PH")
            : "—";
}

function validateDate() {
    if (!fields.date.value) {
        dateError.textContent = "Please select an appointment date.";
        fields.date.classList.add("invalid");
        return false;
    }

    if (fields.date.value < fields.date.min) {
        dateError.textContent =
            "Past dates are not allowed. Please select today or a future date.";
        fields.date.classList.add("invalid");
        return false;
    }

    dateError.textContent = "";
    fields.date.classList.remove("invalid");
    return true;
}

fields.date.addEventListener("change", () => {
    validateDate();
    updateSummary();
});

fields.date.addEventListener("input", validateDate);

Object.values(fields).forEach(field => {
    field.addEventListener("input", updateSummary);
    field.addEventListener("change", updateSummary);
});

fields.reason.addEventListener("input", () => {
    document.getElementById("count").textContent =
        fields.reason.value.length;
});

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!validateDate()) {
        fields.date.focus();
        return;
    }

    if (!form.reportValidity()) {
        return;
    }

    if (fields.reason.value.trim().length < 10) {
        alert("Please provide at least 10 characters for your consultation reason.");
        fields.reason.focus();
        return;
    }

    updateSummary();

    document.getElementById("status").textContent =
        "Request submitted — awaiting review";

    document.getElementById("status").classList.add("submitted");

    document.getElementById("success").hidden = false;

    document.getElementById("success").scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
});

updateSummary();
