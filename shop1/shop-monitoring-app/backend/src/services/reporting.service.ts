import { Sale } from '../models/sale.model';
import { Stock } from '../models/stock.model';

export class ReportingService {
    async generateSalesReport(startDate: Date, endDate: Date): Promise<any> {
        const sales = await Sale.find({
            date: {
                $gte: startDate,
                $lte: endDate
            }
        });

        const totalSales = sales.reduce((acc, sale) => acc + sale.amount, 0);
        return {
            totalSales,
            sales
        };
    }

    async generateStockReport(): Promise<any> {
        const stockItems = await Stock.find();
        const totalStockValue = stockItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        return {
            totalStockValue,
            stockItems
        };
    }

    async generateProfitLossReport(startDate: Date, endDate: Date): Promise<any> {
        const salesReport = await this.generateSalesReport(startDate, endDate);
        const stockReport = await this.generateStockReport();

        const totalProfitLoss = salesReport.totalSales - stockReport.totalStockValue;
        return {
            totalProfitLoss,
            salesReport,
            stockReport
        };
    }
}