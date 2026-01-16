const input = document.getElementById('nameInput');
const btn = document.getElementById('checkBtn');
const resultDiv = document.getElementById('result');

function getFlagEmoji(countryCode) {
    if (!countryCode) return ''; 
    const codePoints = countryCode
        .toUpperCase()
        .split('')
        .map(char => 127397 + char.charCodeAt());
    return String.fromCodePoint(...codePoints);
}

async function checkNationality() {
    const nume = input.value.trim();
    
    if (!nume) {
        alert("Te rog scrie un nume!");
        return;
    }

    resultDiv.innerHTML = '<p>Se caută...</p>';
    console.log("Am început căutarea pentru:", nume); 
    try {
        const response = await fetch(`https://api.nationalize.io?name=${nume}`);
        
        if (!response.ok) {
            throw new Error('Eroare la conectarea cu API-ul');
        }

        const data = await response.json();
        console.log("Date primite:", data);

        resultDiv.innerHTML = '';

        if (data.country && data.country.length > 0) {
            const ul = document.createElement('ul');
            
            data.country.forEach(item => {
                const flag = getFlagEmoji(item.country_id);
                const prob = (item.probability * 100).toFixed(1); 
                
                const li = document.createElement('li');
                li.style.listStyle = "none"; 
                li.style.margin = "10px 0";
                li.style.fontSize = "18px";
                li.textContent = `${flag} ${item.country_id} - Probabilitate: ${prob}%`;
                
                ul.appendChild(li);
            });
            
            resultDiv.appendChild(ul);
        } else {
            resultDiv.innerHTML = '<p>Nu am găsit nicio țară pentru acest nume.</p>';
        }

    } catch (error) {
        console.error("Eroare:", error);
        resultDiv.innerHTML = '<p style="color: red;">A apărut o eroare! Verifică consola.</p>';
    }
}

btn.addEventListener('click', checkNationality);