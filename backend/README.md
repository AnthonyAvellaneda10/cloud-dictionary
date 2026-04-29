# Cloud Dictionary - Serverless Backend

This is the backend infrastructure for the **Cloud Dictionary** project. It is a 100% serverless architecture built on AWS using the **AWS Cloud Development Kit (CDK)**, featuring real-time AI integration via Google Gemini.

## 🚀 Tech Stack

- **AWS CDK (TypeScript)** for Infrastructure as Code (IaC)
- **AWS Lambda** (Node.js 20.x) for core compute and business logic
- **Amazon DynamoDB** for highly scalable NoSQL caching and history storage
- **Amazon API Gateway** for RESTful API exposure
- **Google Gemini API** (`@google/genai`) for real-time cloud terminology resolution

## ✨ Architecture Overview

When a user searches for a term:
1. **Cache Hit**: The Lambda function checks DynamoDB. If the term exists, it returns the data instantly (sub-millisecond latency).
2. **Cache Miss**: The Lambda function queries the Gemini API to analyze the term.
3. **Data Hydration**: The result is parsed, the user's term and all related aliases are saved into DynamoDB (cache), and the response is sent back.
4. **History & Stats**: Every search is logged into a global history partition with updated usage statistics.

## 🛠️ Prerequisites

- **Node.js** (v18 or higher recommended)
- **AWS CLI** configured with your AWS credentials (`aws configure`)
- **AWS CDK CLI** installed globally (`npm install -g aws-cdk`)

## 📦 Getting Started

1. **Install Dependencies**
   Navigate to the `backend` directory and install the required packages:
   ```bash
   npm install
   ```

2. **Environment Configuration**
   The backend Lambda requires access to the Gemini API. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   Open the `.env` file and replace the placeholder `GEMINI_API_KEY` with your actual Google Gemini API key and replace GEMINI_MODEL with your GEMINI model.

3. **Deploy to AWS**
   Bootstrap your AWS environment (if you haven't used CDK in this region before):
   ```bash
   npx cdk bootstrap
   ```
   Deploy the stack to your AWS account:
   ```bash
   npx cdk deploy
   ```
   After a successful deployment, the terminal will output the **API Gateway Endpoint URL** (e.g., `BackendStack.CloudDictionaryApiEndpoint...`). You must copy this URL and place it in your frontend's `.env` file.

## 🧹 Useful CDK Commands

- `npm run build`   - compile typescript to js
- `npm run watch`   - watch for changes and compile
- `npm run test`    - perform the jest unit tests
- `npx cdk diff`    - compare deployed stack with current state
- `npx cdk synth`   - emits the synthesized CloudFormation template
- `npx cdk destroy` - completely removes the stack and resources from AWS

## 📁 Folder Structure

- `bin/`: Entry point of the CDK application (`backend.ts`).
- `lib/`: Infrastructure definitions (DynamoDB tables, Lambda, API Gateway config).
- `src/`: Application source code for the Lambda function (`index.ts`).
