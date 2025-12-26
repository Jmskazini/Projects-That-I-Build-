import React, { useEffect, useState } from 'react';
import { fetchSalesData, fetchStockData } from '../services/api';
import SalesChart from '../components/charts/SalesChart';
import StockTable from '../components/tables/StockTable';

const Dashboard = () => {
    const [salesData, setSalesData] = useState([]);
    const [stockData, setStockData] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            const sales = await fetchSalesData();
            const stock = await fetchStockData();
            setSalesData(sales);
            setStockData(stock);
        };
        loadData();
    }, []);

    return (
        <div className="dashboard">
            <h1>Shop Dashboard</h1>
            <SalesChart data={salesData} />
            <h2>Current Stock</h2>
            <StockTable data={stockData} />
        </div>
    );
};

export default Dashboard;