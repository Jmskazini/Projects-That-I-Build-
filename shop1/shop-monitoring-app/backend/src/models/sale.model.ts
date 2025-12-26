export interface Sale {
    id: string;
    productId: string;
    quantity: number;
    totalPrice: number;
    saleDate: Date;
    sectionId: string;
    userId: string;
}

export class SaleModel {
    constructor(public sale: Sale) {}

    static fromDatabase(data: any): SaleModel {
        return new SaleModel({
            id: data.id,
            productId: data.productId,
            quantity: data.quantity,
            totalPrice: data.totalPrice,
            saleDate: new Date(data.saleDate),
            sectionId: data.sectionId,
            userId: data.userId,
        });
    }
}