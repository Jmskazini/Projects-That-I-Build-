import { Request, Response } from 'express';
import { ReportingService } from '../services/reporting.service';

export class ReportsController {
    private reportingService: ReportingService;

    constructor() {
        this.reportingService = new ReportingService();
    }

    public async generateSalesReport(req: Request, res: Response): Promise<void> {
        try {
            const report = await this.reportingService.getSalesReport();
            res.status(200).json(report);
        } catch (error) {
            res.status(500).json({ message: 'Error generating sales report', error });
        }
    }

    public async generateStockReport(req: Request, res: Response): Promise<void> {
        try {
            const report = await this.reportingService.getStockReport();
            res.status(200).json(report);
        } catch (error) {
            res.status(500).json({ message: 'Error generating stock report', error });
        }
    }

    public async generateProfitLossReport(req: Request, res: Response): Promise<void> {
        try {
            const report = await this.reportingService.getProfitLossReport();
            res.status(200).json(report);
        } catch (error) {
            res.status(500).json({ message: 'Error generating profit and loss report', error });
        }
    }
}