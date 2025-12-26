import React, { useEffect, useState } from 'react';
import { fetchSalesData } from '../services/api';
import SalesChart from '../components/charts/SalesChart';
import './Sales.css';

const Sales = () => {
    const [salesData, setSalesData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getSalesData = async () => {
            try {
                const data = await fetchSalesData();
                setSalesData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getSalesData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="sales-container">
            <h1>Sales Data</h1>
            <SalesChart data={salesData} />
            <table className="sales-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Profit/Loss</th>
                    </tr>
                </thead>
                <tbody>
                    {salesData.map((sale) => (
                        <tr key={sale.id}>
                            <td>{new Date(sale.date).toLocaleDateString()}</td>
                            <td>${sale.amount.toFixed(2)}</td>
                            <td>${sale.profitLoss.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Sales;