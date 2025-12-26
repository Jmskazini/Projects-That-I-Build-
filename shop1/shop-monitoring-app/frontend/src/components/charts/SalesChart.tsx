import React from 'react';
import { Line } from 'react-chartjs-2';
import { useEffect, useState } from 'react';
import api from '../../services/api';

const SalesChart = () => {
    const [salesData, setSalesData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSalesData = async () => {
            try {
                const response = await api.get('/sales');
                setSalesData(response.data);
            } catch (error) {
                console.error('Error fetching sales data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchSalesData();
    }, []);

    const chartData = {
        labels: salesData.map(sale => sale.date),
        datasets: [
            {
                label: 'Sales',
                data: salesData.map(sale => sale.amount),
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderWidth: 1,
            },
        ],
    };

    return (
        <div>
            {loading ? (
                <p>Loading...</p>
            ) : (
                <Line data={chartData} />
            )}
        </div>
    );
};

export default SalesChart;