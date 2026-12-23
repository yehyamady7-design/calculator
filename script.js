document.addEventListener("DOMContentLoaded", () => {
    const screen = document.getElementById("screen");
    const buttons = document.querySelectorAll(".button");

    let currentInput = "";

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const value = button.innerText;

            if (value === "DEL") {
                // مسح آخر رقم أو حرف تم إدخاله
                currentInput = currentInput.slice(0, -1);
                screen.innerText = currentInput;
            } else if (value === "=") {
                try {
                    // تحويل علامات الضرب والقسمة لتفهمها الجافا سكربت
                    let expression = currentInput
                        .replace(/X/g, "*")
                        .replace(/÷/g, "/");

                    if (expression === "") return;

                    // حساب النتيجة
                    let result = eval(expression);

                    // التحقق من عدم القسمة على صفر أو أخطاء حسابية
                    if (!isFinite(result) || isNaN(result)) {
                        screen.innerText = "Error";
                        currentInput = "";
                    } else {
                        currentInput = result.toString();
                        screen.innerText = currentInput;
                    }
                } catch (error) {
                    screen.innerText = "Error";
                    currentInput = "";
                }
            } else {
                // إضافة الرقم أو العلامة للشاشة
                currentInput += value;
                screen.innerText = currentInput;
            }
        });
    });
});