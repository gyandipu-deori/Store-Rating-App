This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

#Store Rating Platform
A role-based web application that enables users to discover stores, submit ratings, and manage store-related data through a unified authentication system.
The application is designed with scalability, security, and maintainability in mind and fulfills all functional and non-functional requirements provided in the assignment.

#Technology Stack

The frontend of the application is built using React.js with the Next.js App Router, styled using Tailwind CSS to ensure responsiveness and accessibility. The backend is implemented using Node.js through Next.js API routes, providing a lightweight yet powerful server architecture. Prisma ORM is used for database interaction, ensuring type safety and clean schema management. The database layer is powered by MySQL, following relational database best practices. Authentication and authorization are handled through secure, HTTP-only cookies with role-based access control.

#System Overview

The platform supports three distinct user roles: System Administrator, Normal User, and Store Owner. All users authenticate through a single login system. Based on their assigned role, users are granted access to specific features and dashboards. Role enforcement is applied consistently at both the API level and the route level using middleware, ensuring strong security and separation of concerns.

#System Administrator Capabilities

The System Administrator has full control over the platform. Administrators can create and manage users of all roles, including other administrators, normal users, and store owners. Each user record contains name, email, address, password, and role information. Administrators can view complete user listings, inspect individual user details, and apply filters based on name, email, address, and role.

Administrators can also manage stores by adding new stores with complete metadata, including name, email, address, description, images, and an optional store owner assignment. The admin dashboard provides real-time statistics such as the total number of users, total number of stores, and total number of submitted ratings. Administrators can view store listings along with their average ratings and rating counts. Secure logout functionality is provided.

#Normal User Capabilities

Normal users can register on the platform using a dedicated registration page by providing their name, email, address, and password. Once registered, users can log in and access the home page without restrictions. Users can browse all registered stores, search for stores by name or address, and view detailed store information.

Each store listing displays the store name, address, average rating, and the rating submitted by the logged-in user, if any. Normal users can submit a rating between 1 and 5 for any store and can update their rating at any time. Ratings are stored securely and immediately reflected in store averages. Users can log out at any time and are redirected back to the home page.

#Store Owner Capabilities

Store owners log in using the same authentication system and are granted access to a dedicated store owner dashboard. Store owners can manage their store profile by updating store details such as name, type, description, and images. Image uploads are validated for size and quantity to maintain performance and consistency.

Store owners can view analytics related to their store, including the average rating and the number of users who have rated their store. They can also view a list of users who have submitted ratings. Store owners can securely log out from the system.

#Rating System

The platform implements a robust rating system that allows users to submit ratings ranging from 1 to 5. Each user is permitted to submit only one rating per store, which can be modified later. Ratings are stored in a relational structure linking users and stores, ensuring data integrity. Average ratings are calculated dynamically and displayed across user, store owner, and administrator dashboards in real time.

#Form Validation and Accessibility

All forms in the application are validated on both the frontend and backend. Names must be between 20 and 60 characters, addresses must not exceed 400 characters, and passwords must be between 8 and 16 characters while containing at least one uppercase letter and one special character. Email addresses follow standard email validation rules. All form elements include accessible labels or attributes, ensuring compliance with accessibility standards.

#Additional Features and Best Practices

The application supports sorting and filtering across all major data tables. API logic is centralized to prevent duplication and reduce bugs. Middleware is used to enforce authentication and role-based authorization. Secure HTTP-only cookies are used for session management. The database schema follows normalization principles and relational best practices. The UI is fully responsive and optimized for performance and accessibility.

#Database Design

The MySQL database schema is designed using Prisma ORM and follows relational best practices. Users, stores, and ratings are modeled with clear relationships. Store ownership is linked to users, and ratings establish a many-to-many relationship between users and stores through a dedicated rating table. Prisma ensures type-safe queries and easy migrations.

#Project Status

The project is fully implemented and satisfies all functional and technical requirements outlined in the assignment. The application is ready for evaluation, demonstration, and deployment.
