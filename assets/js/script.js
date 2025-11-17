async function monedas() {
    try {
        const res = await fetch("./assets/js/mindicador.json");
        if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
        const data = await res.json();

        const parrafo = document.querySelector('#total');
        const selector = document.querySelector('#moneda');
        const pesos = document.querySelector('#pesos');

        if (!parrafo || !selector || !pesos) return;

        const opcion = selector.value;
        const valorMoneda = data[opcion]?.valor ?? 1;
        const cantidadPesos = Number(pesos.value) || 0;

        const resultado = cantidadPesos / valorMoneda;
        parrafo.innerHTML = `<p>Total: $${resultado.toFixed(2)}</p>`;
    } catch (err) {
        console.error('Error en monedas():', err);
        const parrafo = document.querySelector('#total');
        if (parrafo) parrafo.innerHTML = `<p>Error al cargar datos</p>`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    try {
        const selector = document.querySelector('#moneda');
        const pesos = document.querySelector('#pesos');

        if (selector) selector.addEventListener('change', monedas);
        if (pesos) pesos.addEventListener('input', monedas);

        monedas();

        const canvas = document.getElementById('myChart');
        if (!canvas) {
            console.warn('Canvas con id "myChart" no encontrado en el DOM.');
            return;
        }

        if (typeof Chart === 'undefined') {
            throw new Error('Chart.js no está cargado. Asegúrate de incluir <script src="https://cdn.jsdelivr.net/npm/chart.js"></script> antes de este script.');
        }

        const ctx = canvas.getContext('2d');
        const labels = [
            ['Dolar', 'Dolar','Dolar', 'Dolar', 'Dolar', 'Dolar', 'Dolar'],
        ];

        const chartConfig = {
            type: 'line',
            data: {
                labels: labels[0],
                datasets: [{
                    label: 'Valor Dolar',
                    data: [0, 980, 1000, 1020, 1000, 980, 950],
                    borderColor: 'rgba(255, 0, 0, 1)',
                    backgroundColor: 'rgba(0, 4, 7, 0.2)',
                    fill: true,
                    tension: 0.5
                }]
            }
        };

        new Chart(ctx, chartConfig);
    } catch (err) {
        console.error('Error inicializando gráfico:', err);
        const canvas = document.getElementById('myChart');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            try { ctx.clearRect(0, 0, canvas.width, canvas.height); } catch (_) {}
        }
    }
});