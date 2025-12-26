import { Sale } from '../models/sale.model';
import { StockService } from './stock.service';

export class SalesService {
    private stockService: StockService;

    constructor() {
        this.stockService = new StockService();
    }

    async recordSale(saleData: any): Promise<Sale> {
        // Logic to record a sale and update stock
        const sale = new Sale(saleData);
        await sale.save();
        await this.stockService.updateStockAfterSale(saleData.productId, saleData.quantity);
        return sale;
    }

    async getTotalSales(): Promise<number> {
        // Logic to calculate total sales
        const sales = await Sale.find();
        return sales.reduce((total, sale) => total + sale.amount, 0);
    }

    async getSalesByDate(date: Date): Promise<Sale[]> {
        // Logic to get sales for a specific date
        return await Sale.find({ date });
    }

    async getProfitsAndLosses(): Promise<{ profits: number; losses: number }> {
        // Logic to calculate profits and losses
        const totalSales = await this.getTotalSales();
        const totalCosts = await this.stockService.getTotalCosts();
        return {
            profits: totalSales - totalCosts,
            losses: totalCosts > totalSales ? totalCosts - totalSales : 0,
        };
    }
}