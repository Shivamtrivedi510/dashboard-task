const donations = [
    { name: 'John Smith', amount: 50, date: '2025-01-15', paymentMethod: 'Credit Card' },
    { name: 'Jane Doe', amount: 75, date: '2025-01-16', paymentMethod: 'PayPal' },
    { name: 'Peter Jones', amount: 100, date: '2025-01-17', paymentMethod: 'Credit Card' },
    { name: 'Mary Johnson', amount: 25, date: '2025-01-18', paymentMethod: 'Stripe' },
    { name: 'Chris Lee', amount: 200, date: '2025-02-01', paymentMethod: 'PayPal' },
    { name: 'David Brown', amount: 150, date: '2025-02-05', paymentMethod: 'Credit Card' },
    { name: 'Sarah Miller', amount: 50, date: '2025-02-10', paymentMethod: 'Stripe' },
    { name: 'Michael Williams', amount: 80, date: '2025-02-15', paymentMethod: 'PayPal' },
    { name: 'Jennifer Davis', amount: 120, date: '2025-03-01', paymentMethod: 'Credit Card' },
    { name: 'Robert Wilson', amount: 30, date: '2025-03-05', paymentMethod: 'Stripe' },
    { name: 'Linda Martinez', amount: 90, date: '2025-03-10', paymentMethod: 'PayPal' },
    { name: 'William Garcia', amount: 110, date: '2025-03-15', paymentMethod: 'Credit Card' },
    { name: 'Elizabeth Rodriguez', amount: 40, date: '2025-04-01', paymentMethod: 'Stripe' },
    { name: 'James Hernandez', amount: 60, date: '2025-04-05', paymentMethod: 'PayPal' },
    { name: 'Patricia Lopez', amount: 180, date: '2025-04-10', paymentMethod: 'Credit Card' }
];

document.addEventListener('DOMContentLoaded', () => {
    // Summary Metrics
    const totalDonations = donations.reduce((sum, donation) => sum + donation.amount, 0);
    const uniqueDonors = new Set(donations.map(d => d.name)).size;
    const averageDonation = totalDonations / donations.length;
    const highestDonation = Math.max(...donations.map(d => d.amount));

    const summaryMetricsContainer = document.getElementById('summary-metrics');
    summaryMetricsContainer.innerHTML = `
        <div class="col-md-3">
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">Total Donations Received</h5>
                    <p class="card-text">$${totalDonations.toLocaleString()}</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">Number of Unique Donors</h5>
                    <p class="card-text">${uniqueDonors}</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">Average Donation Amount</h5>
                    <p class="card-text">$${averageDonation.toFixed(2)}</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">Highest Single Donation</h5>
                    <p class="card-text">$${highestDonation.toLocaleString()}</p>
                </div>
            </div>
        </div>
    `;

    // Donations over time chart
    const donationsByMonth = donations.reduce((acc, donation) => {
        const month = new Date(donation.date).toLocaleString('default', { month: 'short' });
        acc[month] = (acc[month] || 0) + donation.amount;
        return acc;
    }, {});

    const timeChartCtx = document.getElementById('donations-over-time-chart').getContext('2d');
    new Chart(timeChartCtx, {
        type: 'line',
        data: {
            labels: Object.keys(donationsByMonth),
            datasets: [{
                label: 'Donations',
                data: Object.values(donationsByMonth),
                borderColor: '#007bff',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Donation Trends Over Time'
                }
            }
        }
    });

    // Donations by category chart
    const donationsByCategory = donations.reduce((acc, donation) => {
        acc[donation.paymentMethod] = (acc[donation.paymentMethod] || 0) + donation.amount;
        return acc;
    }, {});

    const categoryChartCtx = document.getElementById('donations-by-category-chart').getContext('2d');
    new Chart(categoryChartCtx, {
        type: 'bar',
        data: {
            labels: Object.keys(donationsByCategory),
            datasets: [{
                label: 'Donations',
                data: Object.values(donationsByCategory),
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Donations by Payment Method'
                }
            }
        }
    });

    // Populate donations table
    const donationsTableBody = document.getElementById('donations-table-body');
    donations.forEach(donation => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${donation.name}</td>
            <td>$${donation.amount.toLocaleString()}</td>
            <td>${donation.date}</td>
            <td>${donation.paymentMethod}</td>
        `;
        donationsTableBody.appendChild(row);
    });
});
