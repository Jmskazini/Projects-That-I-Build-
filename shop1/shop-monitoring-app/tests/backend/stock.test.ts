import { StockService } from '../../src/services/stock.service';
import { Stock } from '../../src/models/stock.model';

describe('StockService', () => {
    let stockService: StockService;

    beforeEach(() => {
        stockService = new StockService();
    });

    it('should add new stock', async () => {
        const newStock: Stock = {
            id: '1',
            name: 'Test Product',
            quantity: 100,
            price: 10.0,
        };

        const result = await stockService.addStock(newStock);
        expect(result).toEqual(newStock);
    });

    it('should edit existing stock', async () => {
        const updatedStock: Stock = {
            id: '1',
            name: 'Updated Product',
            quantity: 150,
            price: 12.0,
        };

        const result = await stockService.editStock(updatedStock);
        expect(result).toEqual(updatedStock);
    });

    it('should retrieve stock by id', async () => {
        const stockId = '1';
        const result = await stockService.getStockById(stockId);
        expect(result.id).toEqual(stockId);
    });

    it('should delete stock', async () => {
        const stockId = '1';
        const result = await stockService.deleteStock(stockId);
        expect(result).toBeTruthy();
    });

    it('should list all stocks', async () => {
        const result = await stockService.getAllStocks();
        expect(Array.isArray(result)).toBeTruthy();
    });
});