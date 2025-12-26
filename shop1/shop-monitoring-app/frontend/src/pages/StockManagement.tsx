import React, { useEffect, useState } from 'react';
import { fetchStockData, updateStockData } from '../services/api';
import StockTable from '../components/tables/StockTable';
import { StockItem } from '../types';

const StockManagement: React.FC = () => {
    const [stockItems, setStockItems] = useState<StockItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadStockData = async () => {
            try {
                const data = await fetchStockData();
                setStockItems(data);
            } catch (err) {
                setError('Failed to load stock data');
            } finally {
                setLoading(false);
            }
        };

        loadStockData();
    }, []);

    const handleUpdateStock = async (updatedItem: StockItem) => {
        try {
            await updateStockData(updatedItem);
            setStockItems((prevItems) =>
                prevItems.map((item) =>
                    item.id === updatedItem.id ? updatedItem : item
                )
            );
        } catch (err) {
            setError('Failed to update stock item');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div>
            <h1>Stock Management</h1>
            <StockTable stockItems={stockItems} onUpdateStock={handleUpdateStock} />
        </div>
    );
};

export default StockManagement;