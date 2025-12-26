#!/bin/bash

# This script seeds the database with initial data for the shop monitoring application.

# Navigate to the backend directory
cd backend/src

# Run the seed script
ts-node db/seed.ts

echo "Database seeding completed."