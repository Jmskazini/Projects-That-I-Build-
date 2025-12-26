import { Stock } from '../models/stock.model';

export class StockService {
    private stock: Stock[];

    constructor() {
        this.stock = [];
    }

    addStock(item: Stock): void {
        this.stock.push(item);
    }

    editStock(itemId: string, updatedItem: Stock): void {
        const index = this.stock.findIndex(item => item.id === itemId);
        if (index !== -1) {
            this.stock[index] = updatedItem;
        }
    }

    getStock(): Stock[] {
        return this.stock;
    }

    getStockById(itemId: string): Stock | undefined {
        return this.stock.find(item => item.id === itemId);
    }

    deleteStock(itemId: string): void {
        this.stock = this.stock.filter(item => item.id !== itemId);
    }

    calculateTotalStockValue(): number {
        return this.stock.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
}