# Shop Monitoring Application

## Overview
The Shop Monitoring Application is designed to help shop owners efficiently manage the flow of goods and money in and out of their stores. This application provides features for tracking profits and losses, managing stock, and generating reports, all while ensuring user-friendly access and security.

## Features
- **Profit and Loss Tracking**: Monitor financial performance with detailed reports.
- **Stock Management**: Manage initial stock, edit stock with admin security, and enter daily stock data.
- **Sales Tracking**: Keep track of total sales and analyze sales data.
- **Multiple Sections**: Manage different sections of the shop with separate accounts.
- **User Accounts**: Create user accounts for attendants with role-based access.
- **Data Logging**: Maintain logs for all transactions and changes.
- **User-Friendly Dashboard**: Visualize data with an intuitive dashboard for easy navigation and insights.

## Project Structure
```
shop-monitoring-app
├── backend
│   ├── src
│   ├── package.json
│   └── tsconfig.json
├── frontend
│   ├── src
│   ├── package.json
│   └── tsconfig.json
├── shared
│   ├── prisma
│   └── types
├── scripts
├── tests
├── docker-compose.yml
├── Dockerfile
├── .env.example
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the backend and frontend directories and install dependencies:
   ```
   cd backend
   npm install
   cd ../frontend
   npm install
   ```
3. Set up the environment variables by copying `.env.example` to `.env` and updating the values as needed.

## Usage
- To start the backend server, run:
  ```
  cd backend
  npm start
  ```
- To start the frontend application, run:
  ```
  cd frontend
  npm start
  ```

## Testing
Run tests for both backend and frontend:
```
cd tests
npm test
```

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.