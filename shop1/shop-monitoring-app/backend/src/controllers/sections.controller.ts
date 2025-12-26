import { Request, Response } from 'express';
import { SectionsService } from '../services/sections.service';

export class SectionsController {
    private sectionsService: SectionsService;

    constructor() {
        this.sectionsService = new SectionsService();
    }

    public async getSections(req: Request, res: Response): Promise<void> {
        try {
            const sections = await this.sectionsService.getAllSections();
            res.status(200).json(sections);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving sections', error });
        }
    }

    public async createSection(req: Request, res: Response): Promise<void> {
        try {
            const newSection = await this.sectionsService.createSection(req.body);
            res.status(201).json(newSection);
        } catch (error) {
            res.status(500).json({ message: 'Error creating section', error });
        }
    }

    public async updateSection(req: Request, res: Response): Promise<void> {
        try {
            const updatedSection = await this.sectionsService.updateSection(req.params.id, req.body);
            res.status(200).json(updatedSection);
        } catch (error) {
            res.status(500).json({ message: 'Error updating section', error });
        }
    }

    public async deleteSection(req: Request, res: Response): Promise<void> {
        try {
            await this.sectionsService.deleteSection(req.params.id);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting section', error });
        }
    }
}