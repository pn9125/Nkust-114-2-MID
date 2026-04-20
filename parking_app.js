document.addEventListener('DOMContentLoaded', async () => {
    // Chart instance
    let parkingChart = null;
    let rawData = [];
    
    // DOM Elements
    const totalLotsEl = document.getElementById('total-lots-count');
    const topDistrictEl = document.getElementById('top-district');
    const totalSpotsEl = document.getElementById('total-spots');
    const districtCountEl = document.getElementById('district-count');
    const controlBtns = document.querySelectorAll('.control-btn');

    // Fetch the data
    try {
        const response = await fetch('parking_data.json');
        if (!response.ok) throw new Error('Data not found');
        rawData = await response.json();
        
        processAndRender(rawData, 'count');
        updateInsights(rawData);
    } catch (error) {
        console.error('Error fetching parking data:', error);
        totalLotsEl.textContent = '載入失敗';
        totalLotsEl.style.fontSize = '1.5rem';
    }

    // Controls Event Listeners
    controlBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class
            controlBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            e.target.classList.add('active');
            
            const metric = e.target.getAttribute('data-metric');
            processAndRender(rawData, metric);
        });
    });

    // Helper functions
    function processAndRender(data, metric) {
        // Group by district
        const districtData = {};
        
        data.forEach(lot => {
            const district = lot.district;
            if (!districtData[district]) {
                districtData[district] = { count: 0, spots: 0 };
            }
            districtData[district].count += 1;
            districtData[district].spots += lot.total_spots;
        });

        // Sort by value (descending)
        const sortedDistricts = Object.keys(districtData).sort((a, b) => {
            return districtData[b][metric] - districtData[a][metric];
        });

        const labels = sortedDistricts;
        const values = sortedDistricts.map(d => districtData[d][metric]);

        renderChart(labels, values, metric);
    }

    function renderChart(labels, values, metric) {
        const ctx = document.getElementById('parkingChart').getContext('2d');
        
        // Define colors based on metric
        const primaryColor = metric === 'count' ? '#6366f1' : '#ec4899';
        const primaryColorAlpha = metric === 'count' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(236, 72, 153, 0.2)';
        
        // Destroy existing chart to redraw
        if (parkingChart) {
            parkingChart.destroy();
        }

        const gradientFill = ctx.createLinearGradient(0, 0, 0, 400);
        gradientFill.addColorStop(0, primaryColorAlpha);
        gradientFill.addColorStop(1, 'rgba(0, 0, 0, 0)');

        const labelText = metric === 'count' ? '停車場數量 (座)' : '總車位數 (格)';

        parkingChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: labelText,
                    data: values,
                    borderColor: primaryColor,
                    backgroundColor: gradientFill,
                    borderWidth: 2,
                    borderRadius: 6,
                    hoverBackgroundColor: primaryColor
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(15, 17, 26, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#e2e8f0',
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: false,
                        titleFont: { size: 14, family: "'Inter', sans-serif" },
                        bodyFont: { size: 14, family: "'Inter', sans-serif" }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: { family: "'Inter', sans-serif" }
                        }
                    },
                    x: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: { family: "'Inter', sans-serif" }
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index',
                },
            }
        });
    }

    function updateInsights(data) {
        const totalLots = data.length;
        let highestDistrict = '';
        let highestCount = 0;
        let totalSpots = 0;
        
        const districtCountMap = {};

        data.forEach(lot => {
            totalSpots += lot.total_spots;
            
            const dist = lot.district;
            districtCountMap[dist] = (districtCountMap[dist] || 0) + 1;
            
            if (districtCountMap[dist] > highestCount) {
                highestCount = districtCountMap[dist];
                highestDistrict = dist;
            }
        });

        // Animate numbers
        animateNumber(totalLotsEl, 0, totalLots, 1500);
        
        // Update Static strings
        topDistrictEl.textContent = `${highestDistrict} (${highestCount}座)`;
        totalSpotsEl.textContent = totalSpots.toLocaleString();
        districtCountEl.textContent = Object.keys(districtCountMap).length.toString();
    }
    
    // Number count up animation utility
    function animateNumber(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentVal = Math.floor(progress * (end - start) + start);
            element.innerHTML = currentVal;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.innerHTML = end;
            }
        };
        window.requestAnimationFrame(step);
    }
});
