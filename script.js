const units = {
    length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.34, ft: 0.3048, in: 0.0254 },
    weight: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.453592, oz: 0.0283495 },
    temp: { c: 'celsius', f: 'fahrenheit', k: 'kelvin' }
};

let currentCategory = 'length';

function setCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll('.tabs button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    updateUnits();
}

function updateUnits() {
    const from = document.getElementById('fromUnit');
    const to = document.getElementById('toUnit');
    from.innerHTML = '';
    to.innerHTML = '';
    if (currentCategory === 'temp') {
        ['Celsius', 'Fahrenheit', 'Kelvin'].forEach(u => {
            from.innerHTML += `<option value="${u}">${u}</option>`;
            to.innerHTML += `<option value="${u}">${u}</option>`;
        });
        to.selectedIndex = 1;
    } else {
        Object.keys(units[currentCategory]).forEach(u => {
            from.innerHTML += `<option value="${u}">${u}</option>`;
            to.innerHTML += `<option value="${u}">${u}</option>`;
        });
        to.selectedIndex = 1;
    }
    convert();
}

function convert() {
    const value = parseFloat(document.getElementById('inputValue').value) || 0;
    const from = document.getElementById('fromUnit').value;
    const to = document.getElementById('toUnit').value;
    let result;

    if (currentCategory === 'temp') {
        if (from === 'Celsius') result = to === 'Fahrenheit' ? value * 9/5 + 32 : to === 'Kelvin' ? value + 273.15 : value;
        else if (from === 'Fahrenheit') result = to === 'Celsius' ? (value - 32) * 5/9 : to === 'Kelvin' ? (value - 32) * 5/9 + 273.15 : value;
        else result = to === 'Celsius' ? value - 273.15 : to === 'Fahrenheit' ? (value - 273.15) * 9/5 + 32 : value;
    } else {
        const baseValue = value * units[currentCategory][from];
        result = baseValue / units[currentCategory][to];
    }
    document.getElementById('result').textContent = `${value} ${from} = ${result.toFixed(4)} ${to}`;
}

document.getElementById('inputValue').addEventListener('input', convert);
document.getElementById('fromUnit').addEventListener('change', convert);
document.getElementById('toUnit').addEventListener('change', convert);

updateUnits();