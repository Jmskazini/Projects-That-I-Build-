import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { api } from '../services/api';

const DailyEntry: React.FC = () => {
    const { user } = useAuth();
    const [date, setDate] = useState('');
    const [stockEntries, setStockEntries] = useState([{ item: '', quantity: 0, price: 0 }]);
    const [message, setMessage] = useState('');

    const handleAddEntry = () => {
        setStockEntries([...stockEntries, { item: '', quantity: 0, price: 0 }]);
    };

    const handleChangeEntry = (index: number, field: string, value: any) => {
        const newEntries = [...stockEntries];
        newEntries[index][field] = value;
        setStockEntries(newEntries);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/daily-entry', { date, stockEntries, userId: user.id });
            setMessage('Entries submitted successfully!');
            setStockEntries([{ item: '', quantity: 0, price: 0 }]);
            setDate('');
        } catch (error) {
            setMessage('Error submitting entries. Please try again.');
        }
    };

    return (
        <div>
            <h1>Daily Stock Entry</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                />
                {stockEntries.map((entry, index) => (
                    <div key={index}>
                        <input
                            type="text"
                            placeholder="Item"
                            value={entry.item}
                            onChange={(e) => handleChangeEntry(index, 'item', e.target.value)}
                            required
                        />
                        <input
                            type="number"
                            placeholder="Quantity"
                            value={entry.quantity}
                            onChange={(e) => handleChangeEntry(index, 'quantity', Number(e.target.value))}
                            required
                        />
                        <input
                            type="number"
                            placeholder="Price"
                            value={entry.price}
                            onChange={(e) => handleChangeEntry(index, 'price', Number(e.target.value))}
                            required
                        />
                    </div>
                ))}
                <button type="button" onClick={handleAddEntry}>Add Another Entry</button>
                <button type="submit">Submit</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
};

export default DailyEntry;