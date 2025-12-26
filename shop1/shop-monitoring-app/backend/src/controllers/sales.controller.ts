import { Request, Response } from 'express';
import { SalesService } from '../services/sales.service';

export class SalesController {
    private salesService: SalesService;

    constructor() {
        this.salesService = new SalesService();
    }

    public async recordSale(req: Request, res: Response): Promise<Response> {
        try {
            const saleData = req.body;
            const newSale = await this.salesService.createSale(saleData);
            return res.status(201).json(newSale);
        } catch (error) {
            return res.status(500).json({ message: 'Error recording sale', error });
        }
    }

    public async getTotalSales(req: Request, res: Response): Promise<Response> {
        try {
            const totalSales = await this.salesService.calculateTotalSales();
            return res.status(200).json({ totalSales });
        } catch (error) {
            return res.status(500).json({ message: 'Error fetching total sales', error });
        }
    }

    public async getSalesByDate(req: Request, res: Response): Promise<Response> {
        try {
            const { date } = req.params;
            const sales = await this.salesService.getSalesByDate(date);
            return res.status(200).json(sales);
        } catch (error) {
            return res.status(500).json({ message: 'Error fetching sales by date', error });
        }
    }

    public async getSalesBySection(req: Request, res: Response): Promise<Response> {
        try {
            const { sectionId } = req.params;
            const sales = await this.salesService.getSalesBySection(sectionId);
            return res.status(200).json(sales);
        } catch (error) {
            return res.status(500).json({ message: 'Error fetching sales by section', error });
        }
    }
}