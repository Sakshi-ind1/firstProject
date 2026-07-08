// Dummy Dashboard Data

const dashboardData = {
    totalSales: 58000,
    totalOrders: 1240,
    totalCustomers: 420,
    monthlySales: [5000, 6200, 4800, 7500, 8200, 9100, 10200]
};

// Update Cards

document.getElementById("sales").innerHTML =
    "$" + dashboardData.totalSales.toLocaleString();

document.getElementById("orders").innerHTML =
    dashboardData.totalOrders;

document.getElementById("customers").innerHTML =
    dashboardData.totalCustomers;


// Chart

const ctx = document.getElementById("salesChart");

new Chart(ctx, {

    type: "bar",

    data: {

        labels: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul"
        ],

        datasets: [

            {
                label: "Monthly Sales",

                data: dashboardData.monthlySales,

                backgroundColor: [
                    "#4CAF50",
                    "#2196F3",
                    "#FF9800",
                    "#9C27B0",
                    "#009688",
                    "#F44336",
                    "#3F51B5"
                ],

                borderWidth: 1
            }

        ]
    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                display: true

            }

        }

    }

});