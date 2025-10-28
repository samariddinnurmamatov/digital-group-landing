AOS.init({
    duration: 800, // Default duration for all animations (in milliseconds)
    easing: 'ease-in-out' // Default easing for all animations
});


// script.js
document.addEventListener('DOMContentLoaded', function() {
    
    const header = document.querySelector('header');

    // Header yuqori qismini scroll qilganda ishlaydigan funksiya
    function handleScroll() {
        if (window.scrollY > 90) {
            header.classList.add('header-scroll');
        } else {
            header.classList.remove('header-scroll');
        }
    }

    // Scrollni eshitish uchun o'ng holda "scroll" holatini eshitish
    window.addEventListener('scroll', handleScroll);

    // Chart configuration
    const ctx = document.getElementById('myChart').getContext('2d');

    const data = {
        labels: ['Сентябрь 2020', 'Октябрь 2020', 'Ноябрь 2020', 'Декабрь 2020', 'Январь 2021', 'Февраль 2021', 'Март 2021', 'Апрель 2021', 'Май 2021', 'Июнь 2021', 'Июль 2021'],
        datasets: [
            {
                label: 'Общая доходность',
                data: [32.53, 38.42, 28.89, 27.66, 26.64, 27.60, 26.76, 29.88, 25.23, 25.20, 25.84],
                borderColor: 'rgba(54, 162, 235, 1)',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                fill: false,
                tension: 0.1,
                pointRadius: 5,
                pointBackgroundColor: 'rgba(54, 162, 235, 1)'
            },
            {
                label: 'Средняя доходность инвесторов',
                data: [16.27, 19.21, 14.45, 13.83, 13.32, 13.80, 13.38, 14.94, 12.62, 12.60, 12.92],
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                fill: false,
                tension: 0.1,
                pointRadius: 5,
                pointBackgroundColor: 'rgba(75, 192, 192, 1)'
            }
        ]
    };

    const config = {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    enabled: false
                },
                datalabels: {
                    display: true,
                    color: 'black',
                    align: 'top',
                    formatter: function(value) {
                        return value + '%';
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Месяцы'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Проценты'
                    },
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        },
        plugins: [ChartDataLabels]
    };

    const myChart = new Chart(ctx, config);

    document.querySelectorAll('.legend-item').forEach(item => {
        item.addEventListener('click', function() {
            const datasetIndex = this.getAttribute('data-datasetindex');
            const meta = myChart.getDatasetMeta(datasetIndex);
            meta.hidden = meta.hidden === null ? !myChart.data.datasets[datasetIndex].hidden : null;
            myChart.update();
        });
    });

    // Profit chart example (just for placeholder, not functional)
    const profitCtx = document.getElementById('profitChart').getContext('2d');
    new Chart(profitCtx, {
        type: 'line',
        data: {
            labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
            datasets: [{
                label: 'Dataset',
                data: [0, 1, 4, 9, 16, 25, 36],
                fill: true,
                borderColor: 'blue',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: 'blue'
            }]
        },
        options: {
            scales: {
                x: {
                    beginAtZero: true
                },
                y: {
                    beginAtZero: true
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
});
