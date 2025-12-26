import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seed() {
    // Seed users
    const user1 = await prisma.user.create({
        data: {
            username: 'admin',
            password: 'admin123', // In a real application, ensure to hash passwords
            role: 'admin',
        },
    });

    const user2 = await prisma.user.create({
        data: {
            username: 'attendant1',
            password: 'attendant123', // In a real application, ensure to hash passwords
            role: 'attendant',
        },
    });

    // Seed stock items
    const stockItems = await prisma.stock.createMany({
        data: [
            { name: 'Item A', quantity: 100, price: 10.0 },
            { name: 'Item B', quantity: 50, price: 20.0 },
            { name: 'Item C', quantity: 200, price: 5.0 },
        ],
    });

    // Seed sections
    const section1 = await prisma.section.create({
        data: {
            name: 'Electronics',
            accountBalance: 1000.0,
        },
    });

    const section2 = await prisma.section.create({
        data: {
            name: 'Groceries',
            accountBalance: 500.0,
        },
    });

    console.log('Seeding completed:', { user1, user2, stockItems, section1, section2 });
}

seed()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });