const display = document.getElementById('display');
const historyList = document.getElementById('history-list');

// পেজ লোড হওয়ার সাথে সাথে পুরোনো হিস্ট্রি দেখাবে
document.addEventListener("DOMContentLoaded", loadHistory);

function appendValue(val) {
    display.value += val;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    let expression = display.value;
    
    if (expression.trim() === "") return;

    try {
        // হিসাব সম্পন্ন করা
        let result = eval(expression);
        
        // যদি দশমিকের পর অনেক সংখ্যা আসে, তবে ২ ঘর পর্যন্ত দেখাবে
        if (result % 1 !== 0) {
            result = parseFloat(result.toFixed(4));
        }

        display.value = result;

        // হিস্ট্রিতে যোগ করা
        saveHistory(`${expression} = ${result}`);

    } catch (error) {
        display.value = "Error";
        setTimeout(clearDisplay, 1500); // ১.৫ সেকেন্ড পর এরর মুছে যাবে
    }
}

// হিস্ট্রি সেভ করার ফাংশন
function saveHistory(calculation) {
    let history = JSON.parse(localStorage.getItem('calcHistory')) || [];
    
    // নতুন হিসাবটি একদম শুরুতে যোগ হবে
    history.unshift(calculation);
    
    // সর্বোচ্চ ২০টি হিসাব হিস্ট্রিতে রাখবে
    if (history.length > 20) history.pop();

    localStorage.setItem('calcHistory', JSON.stringify(history));
    renderHistory();
}

// হিস্ট্রি স্ক্রিনে দেখানোর ফাংশন
function loadHistory() {
    renderHistory();
}

function renderHistory() {
    let history = JSON.parse(localStorage.getItem('calcHistory')) || [];
    historyList.innerHTML = '';
    
    history.forEach(item => {
        let li = document.createElement('li');
        li.textContent = item;
        historyList.appendChild(li);
    });
}

// হিস্ট্রি মুছে ফেলার ফাংশন
function clearHistory() {
    localStorage.removeItem('calcHistory');
    renderHistory();
}