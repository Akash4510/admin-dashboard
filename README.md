# Headless Multi-Tenant E-Commerce CMS

🔗 **[View the Frontend Storefront Repository Here](https://github.com/Akash4510/ecommerce-storefront)**

A centralized, headless multi-tenant e-commerce content management system featuring an admin dashboard and real-time analytics. Engineered with Next.js and Prisma, this system allows a single administrator to orchestrate inventory, content, and revenue tracking across multiple independent storefronts from a unified database architecture.

## 📸 Interface Showcase

<p align="center">
  <img width="100%" alt="dark-mode-preview" src="https://github.com/user-attachments/assets/9a2f59b0-0b34-4c7a-9550-f200422ce377" />
</p>
<p align="center">
  <img width="49%" alt="create-product-screen" src="https://github.com/user-attachments/assets/982d0cf0-008a-4de6-a7f6-f0caa42b76a6" />
  <img width="49%" alt="product-view" src="https://github.com/user-attachments/assets/22f523c9-b681-48c3-92d8-5b7d13f3e023" />
</p>

## 💡 The Architectural Advantage

Most traditional e-commerce builds tightly couple the database, admin panel, and user-facing storefront (monolithic architecture). This limits scalability. 

This project was built using a **Headless, Multi-Tenant Architecture**. 
* **Multi-Tenancy:** A single deployment and database instance can spin up infinite, distinct e-commerce stores. Each store is completely isolated with its own products, categories, billboards, and settings.
* **API Generation:** For every new store created in the dashboard, the system automatically provisions isolated REST API endpoints (e.g., `api/[storeId]/products`). 
* **Headless:** The CMS is strictly responsible for data management and exposing APIs, allowing you to attach any front-end (React, mobile app, etc.) to a store seamlessly.

## 🏗️ Tech Stack

*   **Framework:** Next.js 13 (App Router), React, TypeScript
*   **Database & ORM:** PostgreSQL / MySQL, Prisma
*   **Authentication:** Clerk
*   **Payments & Webhooks:** Stripe
*   **Analytics & Visuals:** Recharts
*   **Image Management:** Cloudinary
*   **UI & Styling:** Tailwind CSS, Shadcn UI (Radix Primitives), Zustand

## 🧠 Key Engineering Features

### 1. Dynamic REST API Layer
The `app/api/[storeId]` directory dynamically generates and exposes secure GET, POST, PATCH, and DELETE routes for every individual store created in the CMS. This allows external decoupled front-ends to fetch their specific inventory and configuration without database access.

### 2. Secure Checkout & Stripe Webhooks
The backend handles secure Stripe checkout sessions and implements a webhook listener (`api/webhook/route.ts`). It cryptographically verifies Stripe's signature to ensure payment authenticity before updating internal order statuses and adjusting product stock counts in the database.

### 3. Real-Time Revenue Analytics
The dashboard aggregates complex relational data (Orders, OrderItems, Products) to generate real-time metrics. It utilizes server-side actions (e.g., `get-graph-revenue`, `get-sales-count`) to transform database records into optimized data structures for immediate rendering via Recharts.

## 🚀 Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Akash4510/cms-multi-tenant-admin-dashboard.git](https://github.com/Akash4510/cms-multi-tenant-admin-dashboard.git)
   cd cms-multi-tenant-admin-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   Create a `.env` file with your keys:
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
   CLERK_SECRET_KEY=
   DATABASE_URL=
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
   STRIPE_API_KEY=
   STRIPE_WEBHOOK_SECRET=
   ```

4. **Initialize Database:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

## 🎯 Closing Note

Building a multi-tenant system forced me to think deeply about data isolation, scalable routing, and API design. Decoupling the CMS from the storefront is a pattern I rely heavily on for enterprise builds. If you are an engineering manager or developer looking at this repo, I'd love to connect and discuss system architecture!
