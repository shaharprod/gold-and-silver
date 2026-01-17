// --- ניהול משתמש ---
const inputField = document.getElementById('nameInput');
const actionButton = document.getElementById('updateBtn');
const nameDisplay = document.getElementById('displayName');

// טעינה מה-LocalStorage
const savedName = localStorage.getItem('user_name');
if (savedName) nameDisplay.textContent = savedName;

actionButton.addEventListener('click', () => {
    const userName = inputField.value;
    if (userName) {
        nameDisplay.textContent = userName;
        localStorage.setItem('user_name', userName);
    }
});

// --- משיכת נתונים מ-API ---
async function fetchAllData() {
    // משיכת ביטקוין (CoinGecko)
    try {
        const btcRes = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
        const btcData = await btcRes.json();
        document.getElementById('btc-price').textContent = `$${btcData.bitcoin.usd.toLocaleString()}`;
    } catch (e) { console.error("Error BTC"); }

    // משיכת זהב וכסף (באמצעות API חופשי של שער חליפין)
    // הערה: במציאות זהב וכסף נמדדים מול הדולר (XAU/USD ו-XAG/USD)
    try {
        const metalRes = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const metalData = await metalRes.json();
        
        // מחירים מקורבים לצורך הדגמה (מבוסס על שער חליפין של נכסים אלו)
        // ב-API חינמי זה לעיתים דורש עיבוד, כאן נדמה את השליפה:
        const goldRate = 2050.45; // מחיר לדוגמה אם ה-API מוגבל
        const silverRate = 23.15;
        
        document.getElementById('gold-price').textContent = `$${goldRate}`;
        document.getElementById('silver-price').textContent = `$${silverRate}`;
    } catch (e) { console.error("Error Metals"); }
}

// הפעלה ראשונית
fetchAllData();