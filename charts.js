new Chart(document.getElementById('revenueChart'), {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{ label: 'Monthly Revenue',
                     data: [25000, 28000, 32000, 35000, 41000, 48000],
                     borderColor: '#36a2eb'
                    }]
    },
    options: {
        plugins: {
            title: { display: true,
                     text: 'Monthly Revenue',
                     align: 'center',
                     font: {size: 24}
                    }
        }
    }
});

new Chart(document.getElementById('vehicleTypeChart'), {
    type: 'doughnut',
    data: {
        labels: ['Sedan', 'SUV', 'Hatchback'],
        datasets: [{ data: [18000, 14000, 14000],
                     backgroundColor: ['#ff6384', '#36a2eb', '#cc65fe']
                    }]
    },
    options: {
        plugins: {
            title: { display: true,
                     text: 'Vehicle Distribution',
                     align: 'center',
                     font: {size: 24}
                    }
        }
    }
});

new Chart(document.getElementById('resRevenueChart'), {
    type: 'bar',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                order: 2,
                label: 'Revenue',
                data: [25000, 28000, 32000, 35000, 41000, 48000],
                backgroundColor: '#4472c4',
                yAxisID: 'y'
            },
            {
                order: 1,
                label: 'Reservations',
                data: [120, 145, 160, 180, 200, 220],
                borderColor: '#ed7d31',
                type: 'line',
                yAxisID: 'y1'
            }
        ]
    },
    options: {
        plugins: {
            title: { display: true,
                     text: 'Reservations vs Revenue',
                     align: 'center',
                     font: {size: 24}
                    }
        }, 
        scales: {
            y: {
                type: 'linear',
                position: 'left',
                title: { display: true, text: 'Revenue' }
            },
            y1: {
                type: 'linear',
                position: 'right',
                title: { display: true, text: 'Reservations' },
                grid: { drawOnChartArea: false }
            }
        }
    }
});