const app = {
    // Accordion Logic (used in popup.html)
    toggleAccordion(header) {
        const body = header.nextElementSibling;
        body.classList.toggle('hidden');
        header.querySelector('.fa-chevron-down').classList.toggle('fa-rotate-180');
    },

    // Analysis Logic (used in popup.html)
    startAnalysis() {
        const btn = document.querySelector('.btn-primary');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';

        setTimeout(() => {
            window.location.href = 'analysis.html';
        }, 1500);
    },

    // Chart Rendering (Dashboard)
    renderAssetChart() {
        const ctx = document.getElementById('assetChart');
        if (!ctx) return;

        new Chart(ctx.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
                datasets: [
                    {
                        label: 'Running Ability Score',
                        data: [65, 68, 66, 72, 75, 78],
                        borderColor: '#6366f1',
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        yAxisID: 'y',
                        fill: true
                    },
                    {
                        type: 'bar',
                        label: 'Distance (km)',
                        data: [20, 25, 15, 30, 35, 40],
                        backgroundColor: '#27272a',
                        yAxisID: 'y1',
                        barThickness: 20,
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: {
                        display: true,
                        labels: { color: '#a1a1aa' }
                    }
                },
                scales: {
                    x: {
                        grid: { color: '#27272a' },
                        ticks: { color: '#a1a1aa' }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        grid: { color: '#27272a' },
                        ticks: { color: '#a1a1aa' },
                        title: { display: true, text: 'Ability Score', color: '#6366f1' }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        grid: { drawOnChartArea: false },
                        ticks: { color: '#52525b' },
                        title: { display: true, text: 'Distance (km)', color: '#52525b' }
                    }
                }
            }
        });
    },

    // Chart Rendering (Report)
    renderReportCharts() {
        const ctxRadar = document.getElementById('radarChart');
        const ctxGranular = document.getElementById('granularChart');

        if (ctxRadar) {
            new Chart(ctxRadar.getContext('2d'), {
                type: 'radar',
                data: {
                    labels: ['Speed', 'Stamina', 'Power', 'Stability', 'Terrain', 'Consistency'],
                    datasets: [{
                        label: 'Current Run',
                        data: [80, 70, 60, 85, 90, 75],
                        fill: true,
                        backgroundColor: 'rgba(236, 72, 153, 0.2)',
                        borderColor: '#ec4899',
                        pointBackgroundColor: '#ec4899',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: '#ec4899'
                    }]
                },
                options: {
                    scales: {
                        r: {
                            angleLines: { color: '#27272a' },
                            grid: { color: '#27272a' },
                            pointLabels: { color: '#fafafa', font: { size: 12 } },
                            ticks: { display: false, backdropColor: 'transparent' }
                        }
                    },
                    plugins: { legend: { display: false } }
                }
            });
        }

        if (ctxGranular) {
            new Chart(ctxGranular.getContext('2d'), {
                type: 'line',
                data: {
                    labels: Array.from({ length: 20 }, (_, i) => i + 1),
                    datasets: [
                        {
                            label: 'Pace (min/km)',
                            data: [5.5, 5.4, 5.3, 5.5, 6.0, 6.2, 5.8, 5.5, 5.4, 5.3, 5.2, 5.1, 5.0, 5.2, 5.5, 5.8, 6.0, 5.5, 5.2, 5.0],
                            borderColor: '#10b981',
                            yAxisID: 'y',
                            tension: 0.3
                        },
                        {
                            label: 'Heart Rate (bpm)',
                            data: [140, 142, 145, 148, 160, 165, 162, 158, 155, 152, 150, 148, 145, 150, 155, 160, 162, 158, 155, 150],
                            borderColor: '#ef4444',
                            yAxisID: 'y1',
                            tension: 0.3
                        }
                    ]
                },
                options: {
                    responsive: true,
                    interaction: { mode: 'index', intersect: false },
                    scales: {
                        y: {
                            type: 'linear',
                            display: true,
                            position: 'left',
                            reverse: true,
                            title: { display: true, text: 'Pace', color: '#10b981' }
                        },
                        y1: {
                            type: 'linear',
                            display: true,
                            position: 'right',
                            grid: { drawOnChartArea: false },
                            title: { display: true, text: 'Heart Rate', color: '#ef4444' }
                        }
                    }
                }
            });
        }
    },

    init() {
        // Detect page and render appropriate content
        if (document.getElementById('assetChart')) {
            this.renderAssetChart();
        }
        if (document.getElementById('radarChart')) {
            this.renderReportCharts();
        }
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
