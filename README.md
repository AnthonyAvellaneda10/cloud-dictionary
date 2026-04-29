# ☁️ Cloud Dictionary

Welcome to the **Cloud Dictionary**! This is a modern, full-stack application designed to help developers and cloud architects quickly search, discover, and understand cloud services across major providers like **AWS, Google Cloud (GCP), and Azure**.

The project uses an AI-powered Serverless backend to dynamically generate definitions on the fly, which are then aggressively cached in a NoSQL database for lightning-fast retrieval on subsequent searches.

## 🏗️ Project Architecture

This repository is structured as a monorepo containing two main projects:

### 1. [Frontend Application](./frontend)
A beautiful, highly responsive, and fast Single Page Application (SPA).
- **Tech Stack**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion.
- **Highlights**: Dark/Light mode, cursor-based pagination for history, skeleton loaders, and dynamic UI states.
- 🔗 [Read the Frontend Documentation](./frontend/README.md)

### 2. [Serverless Backend](./backend)
A 100% serverless infrastructure built natively on AWS.
- **Tech Stack**: AWS CDK (TypeScript), API Gateway, Lambda (Node.js), DynamoDB, Google Gemini API.
- **Highlights**: Intelligent caching system, dynamic AI fallback via Gemini, single-table NoSQL design, and automated statistics tracking.
- 🔗 [Read the Backend Documentation](./backend/README.md)

## 🚀 How it Works

1. **Search**: The user types a cloud term (e.g., "S3", "RDS", "Cloud Storage") in the frontend.
2. **Cache Check**: The API Gateway routes the request to a Lambda function, which queries DynamoDB. If the definition is cached, it's returned instantly.
3. **AI Resolution**: If the term is unknown, Lambda queries the **Google Gemini API** to analyze and format the definition.
4. **Hydration**: The newly discovered term and its aliases are stored in DynamoDB for future use.
5. **History**: Every search updates global statistics and is stored in a paginated history list accessible from the UI.

## 🏁 Getting Started

To run this project locally, you will need to set up both the backend infrastructure and the frontend client. 

Please refer to the detailed instructions in their respective folders:
1. **Deploy the backend first**: Go to the [`backend` folder](./backend) to deploy the AWS CDK stack and get your API URL.
2. **Run the frontend**: Go to the [`frontend` folder](./frontend), configure the `.env` file with the generated API URL, and start the Vite dev server.

## 📝 License

This project is created for educational and practical purposes. Feel free to explore, clone, and modify it.
