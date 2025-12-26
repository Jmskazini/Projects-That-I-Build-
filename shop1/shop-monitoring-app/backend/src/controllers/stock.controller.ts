import { Request, Response } from 'express';
import { StockService } from '../services/stock.service';
import { Stock } from '../models/stock.model';

export class StockController {
    private stockService: StockService;

    constructor() {
        this.stockService = new StockService();
    }

    public async addStock(req: Request, res: Response): Promise<Response> {
        try {
            const stockData: Stock = req.body;
            const newStock = await this.stockService.addStock(stockData);
            return res.status(201).json(newStock);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    public async editStock(req: Request, res: Response): Promise<Response> {
        try {
            const stockId = req.params.id;
            const stockData: Stock = req.body;
            const updatedStock = await this.stockService.editStock(stockId, stockData);
            return res.status(200).json(updatedStock);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    public async getStock(req: Request, res: Response): Promise<Response> {
        try {
            const stockId = req.params.id;
            const stock = await this.stockService.getStock(stockId);
            return res.status(200).json(stock);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    public async getAllStock(req: Request, res: Response): Promise<Response> {
        try {
            const stocks = await this.stockService.getAllStock();
            return res.status(200).json(stocks);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    public async deleteStock(req: Request, res: Response): Promise<Response> {
        try {
            const stockId = req.params.id;
            await this.stockService.deleteStock(stockId);
            return res.status(204).send();
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }
}