export interface Stock {
    id: number;
    name: string;
    quantity: number;
    price: number;
    sectionId: number;
    createdAt: Date;
    updatedAt: Date;
}

export class StockModel {
    constructor(public stock: Stock) {}

    static fromJson(json: any): StockModel {
        return new StockModel({
            id: json.id,
            name: json.name,
            quantity: json.quantity,
            price: json.price,
            sectionId: json.sectionId,
            createdAt: new Date(json.createdAt),
            updatedAt: new Date(json.updatedAt),
        });
    }

    toJson(): any {
        return {
            id: this.stock.id,
            name: this.stock.name,
            quantity: this.stock.quantity,
            price: this.stock.price,
            sectionId: this.stock.sectionId,
            createdAt: this.stock.createdAt.toISOString(),
            updatedAt: this.stock.updatedAt.toISOString(),
        };
    }
}