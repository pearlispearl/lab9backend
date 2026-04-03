<<<<<<< HEAD
<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
=======
[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/VuONhkwR)
# Faculty of Information and Communication Technology <br/> ITCS258 Backend Application Development <br/> TypeScript: NestJS and Prisma ORM
Students will learn how to 

## Instruction
### Part 0: Prepare the Database and a User Account.
Follow the steps below to set up the database for the lab
1. Using MySQL, create the database and table using the following script
   ```sql
    -- ============================
    -- Create Database
    -- ============================
    DROP DATABASE IF EXISTS ICTHotel;
    CREATE DATABASE IF NOT EXISTS ICTHotel
      CHARACTER SET utf8mb4
      COLLATE utf8mb4_general_ci;
    
    -- ============================
    -- Use Database
    -- ============================
    USE ICTHotel;
    
    -- ============================
    -- Create Rooms Table
    -- ============================
    CREATE TABLE rooms (
      id INT AUTO_INCREMENT PRIMARY KEY,       -- Room ID
      name VARCHAR(100) NOT NULL,               -- Room name or number
      description TEXT,                         -- Room description
      capacity INT NOT NULL,                    -- Maximum guests
      price_per_night DECIMAL(10,2) NOT NULL,   -- Price per night
      image_url VARCHAR(255),                   -- Image URL or path
      is_active BOOLEAN DEFAULT TRUE,            -- Availability status
    
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
    );
    
    -- ============================
    -- Insert Sample Rooms (Optional)
    -- ============================
    INSERT INTO rooms (name, description, capacity, price_per_night, image_url, is_active) VALUES
    ('Standard Room 101', 'Standard room with garden view', 2, 1800.00, '/images/room101.jpg', TRUE),
    ('Deluxe Room 201', 'Deluxe room with city view and balcony', 2, 2800.00, '/images/room201.jpg', TRUE),
    ('Family Room 301', 'Large family room suitable for 4 guests', 4, 4200.00, '/images/room301.jpg', TRUE),
    ('Suite Room 401', 'Luxury suite with living area and sea view', 3, 6500.00, '/images/room401.jpg', TRUE),
    ('Economy Room 102', 'Small economy room for budget travelers', 1, 1200.00, '/images/room102.jpg', FALSE);    
   ```

2. Create a user account to access the `ICTHotel` database and grant the user permission to `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE`, `ALTER`, and `DROP` data.
   **(Big Note: Remember your account and creditials)**
<hr>

### Part 1: Setting Up a NestJS project

Follow the steps below to set up a NestJS project
1. Check your installed Nest version
    ```bash
       nest -v 
    ```
2. Create a new Nest Project
    ```bash
       nest new nest-prisma-lab
    ```
    Select `npm` as a package manager.
   
3. Navigate/open the created directory
   ```bash
       cd nest-lab
   ```
   
   **Expected Project Structure will be:**
   ```bash
   nest-prisma-lab/
      ├── dist/
      ├── node_modules/		
      ├── src/
      ├── test/
      ├── .gitignore
      ├── .prettierrc
      ├── eslint.config.mjs
      ├── nest-cli.json
      ├── package-lock.json
      ├── package.json
      ├── README.md
      ├── tsconfig.build.json
      └── tsconfig.json
   ```
 4. Run your Nest app
    ```bash
       npm run start:dev
    ```
    **Expected Output in Postman** <t> GET http://localhost:3000 <br>
    <img src="expected_output/postman-helloworld.png" width="800px">

<hr>
    
### Part 2: Use Prisma as ORM in NextJS
Students will use Prisma to create and connect to the database.

**Step-by-step**
1. At the project directory, install Prisma and Prisma Client
   ```bash
   npm install prisma
   npm install @prisma/client
   ```
2. Initialize Prisma
   ```bash
   npx prisma init
   ```
   **Expected Project Structure will be:**
   ```bash
   nest-prisma-lab/
      ├── dist/
      ├── node_modules/
      ├── prisma/                **new**
      ├   └── schema.prisma      **new**
      ├── src/
      ├── test/
      ├── .env                   **new**
       ...
      ├── package.json
      ├── README.md
      ├── tsconfig.build.json
      └── tsconfig.json
   ```
   
2. Configure DB Connection in `/prisma/prisma.schema` file by setting MySQL as a provider.
   Your `/prisma/prisma.schema` must follow the code:
   ```tsx
   generator client {
      provider = "prisma-client-js"
      }
   datasource db {
      provider = "mysql"
   }
   ```
3. In `.env` file, set the environmental variables, `DATABASE_URL`, to your connection
   ```bash
      DATABASE_URL="mysql://<username>:<password>@localhost:3306/<db-name>"
   ```
4. Pull schema from the database and generate Prisma Client
   
   Use `npx prisma db pull` to pull the schema from the database.
   The expected output upon success is:
   
   ```bash
   Loaded Prisma config from prisma.config.ts.

   Prisma schema loaded from prisma/schema.prisma.
   Datasource "db": MySQL database "ICTHotel" at "localhost:3306"
   
   ✔ Introspected 1 model and wrote it into prisma/schema.prisma in 50ms
   ```
   
   Once the schema update succeeds, run `npx prisma generate` to refresh the client.
   The expected output upon success is:
   ```
   Loaded Prisma config from prisma.config.ts.

   Prisma schema loaded from prisma/schema.prisma.
   
   ✔ Generated Prisma Client (v7.3.0) to ./node_modules/@prisma/client in 61ms
   ```
   
6. Install MariaDB (MySQL) driver adapter by `npm install @prisma/adapter-mariadb`.
7. Add a module and `PrismaService`
   ```bash
      nest generate module prisma
      nest generate service prisma
   ```
   
   **Expected Project Structure will be:**
   ```bash
   nest-prisma-lab/src
      ├── prisma/                            **new**
      ├   ├── prisma.module.ts               **new**
      ├   ├── prisma.service.spec.ts         **new**
      ├   └── prisma.service.ts              **new**
      ├── app.controller.spec.ts
      ├── app.controller.ts
      ├── app.module.ts
      └── app.service.ts
   ```

   In `src/prisma/prisma.service.ts`, put the following code:
   ```tsx
      import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
      import { PrismaClient } from '@prisma/client';
      import { PrismaMariaDb } from '@prisma/adapter-mariadb';
      import 'dotenv/config';

      @Injectable()
      export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy
      {
         constructor() {
            const databaseUrl = process.env.DATABASE_URL;
            if (!databaseUrl) {
               throw new Error('DATABASE_URL is missing');
            }
            const adapter = new PrismaMariaDb(databaseUrl);
            super({ adapter });
         }
         async onModuleInit() {
            await this.$connect();
         }
         async onModuleDestroy() {
            await this.$disconnect();
         }
      }                     
   ```
<hr>

### Part 3: Implement API and connect to Prisma
Students will build APIs (with Resource Generator) and manage database operations with Prisma ORM.
   - Modify a `RoomService` to manage room data and business logic using Prisma
   - Modify a `RoomController` to define API routes.
   - Modify a `RoomModule` to group the room controller and service.

**Step-by-step**
1. At root directory, create `Room` Module with the Nest boilerplate `nest generate resource rooms`. Select `REST API` and `Y`.
2. Inside `rooms/rooms.service.ts`, modify the template services RoomsService by:
    - Modify the `findAll()` function to retrieve all rooms from the database using Prisma API: `findAll()`.
    - Modify the `findARoom(id: number)` function to retrieve a single room by the id from the database using Prisma API: `findUnique()`.
    - Create `disable()` function and update a room status to be `false` by the id using Prisma API: `update()`.
    - Create `enable()` function and update a room status to be `true` by the id using Prisma API: `update()`.
      
3. Inside `rooms/rooms.controller.ts`, modify the template services RoomsService by:
    - `POST /rooms`    Call the `create()` service method to add a new room.
    - `GET /rooms`     Call the `findAll()` service method to retrieve all rooms.
    - `GET /rooms/:id`   Call the `findARoom(id)` service method to retrieve a room by ID.
    - `PACTH /rooms/:id/disable`  Call the `diable(id)` service method to set a room status to `inactive` by its ID.
    - `PACTH /rooms/:id/enable`  Call the `enable(id)` service method to set a room status to `active` by its ID.
      
4. Inside `rooms/room.module.ts`, verify if `RoomController` and `RoomServices` are already registered, **and**
   add `PrismaService` in the provider section.

5. In `app.module.ts`, verify if `RoomModule` is already registered
6. Run the Nest app
    ```bash
       npm run start:dev
    ```


### Part 4: Test your API in Postman
 1. Test your `GET /rooms` API

     **Expected output from Postman**: The status code should be `200 OK` and 5 rooms returns
    ```JSON
       [
       {
           "id": 1,
           "name": "Standard Room 101",
           "description": "Standard room with garden view",
           "capacity": 2,
           "price_per_night": "1800",
           "image_url": "/images/room101.jpg",
           "is_active": true,
           "created_at": "2026-02-03T20:08:30.000Z",
           "updated_at": "2026-02-03T20:08:30.000Z"
       },
       {
           "id": 2,
           "name": "Deluxe Room 201",
           "description": "Deluxe room with city view and balcony",
           "capacity": 2,
           "price_per_night": "2800",
           "image_url": "/images/room201.jpg",
           "is_active": true,
           "created_at": "2026-02-03T20:08:30.000Z",
           "updated_at": "2026-02-03T20:08:30.000Z"
       },
       {
           "id": 3,
           "name": "Family Room 301",
           "description": "Large family room suitable for 4 guests",
           "capacity": 4,
           "price_per_night": "4200",
           "image_url": "/images/room301.jpg",
           "is_active": true,
           "created_at": "2026-02-03T20:08:30.000Z",
           "updated_at": "2026-02-03T20:08:30.000Z"
       },
       {
           "id": 4,
           "name": "Suite Room 401",
           "description": "Luxury suite with living area and sea view",
           "capacity": 3,
           "price_per_night": "6500",
           "image_url": "/images/room401.jpg",
           "is_active": true,
           "created_at": "2026-02-03T20:08:30.000Z",
           "updated_at": "2026-02-03T20:08:30.000Z"
       },
       {
           "id": 5,
           "name": "Economy Room 102",
           "description": "Small economy room for budget travelers",
           "capacity": 1,
           "price_per_night": "1200",
           "image_url": "/images/room102.jpg",
           "is_active": false,
           "created_at": "2026-02-03T20:08:30.000Z",
           "updated_at": "2026-02-03T20:08:30.000Z"
       }
      ]
    ```
    
 2. Test your `GET /rooms:id` API.<br>
    `http://localhost:3000/rooms/2`
    **Expected output from Postman**: The status code should be `200 OK` and found `Deluxe Room 201`.
    
 3. Test your `PATCH /rooms:id/disable` API.<br>
    `http://localhost:3000/rooms/2/disable`<br>
     **Expected output from Postman**: The status code should be `200 OK` and found `Standard Room`.
    
    ``` JSON
       {
          "id": 2,
          "name": "Deluxe Room 201",
          "description": "Deluxe room with city view and balcony",
          "capacity": 2,
          "price_per_night": "2800",
          "image_url": "/images/room201.jpg",
          "is_active": false,
          "created_at": "2026-02-03T20:08:30.000Z",
          "updated_at": "2026-02-05T16:53:49.000Z"
      }
     ```    
        
 4. Test your `PATCH /rooms:id/enable` API.<br>
    `http://localhost:3000/rooms/5/enable`<br>

     **Expected output from Postman**: The status code should be `200 OK` and found `Standard Room`.
    ``` JSON
       {
          "id": 5,
          "name": "Economy Room 102",
          "description": "Small economy room for budget travelers",
          "capacity": 1,
          "price_per_night": "1200",
          "image_url": "/images/room102.jpg",
          "is_active": true,
          "created_at": "2026-02-03T20:08:30.000Z",
          "updated_at": "2026-02-05T16:54:45.000Z"
      } 
      ```  
<hr>




## Submission

1. **Include a Generative AI usage declaration and reflection** at the beginning of your code file. Clearly state if AI tools were used and briefly reflect on your work.
2. **Push your code** to the provided GitHub Classroom repository for this assignment. Make sure all your code is committed and pushed before the submission deadline.
3. Submit the lab by the end of the next class session to the LAs. Late submissions may not be accepted.

## AI Usage Declaration and Reflection

Students must add an AI Declaration and Reflection of Today's Learning to the top of their code file.

A reflection is not a summary of what you did or what the AI generated.
Instead, it is a personal explanation of your learning process.

- If you used AI, focus on how AI impacted your learning or understanding of the code.
- If you did not use AI, focus on your learning, tools, and experience from the lab.

Here are examples:

### Example 1 – No AI Used

```tsx
/*
AI Declaration:
No Generative AI tools were used for this lab.
All code was written manually by the student.

Reflection:
[ Your Reflection goes here
Today’s lab helped me learn [key takeaway].
I practiced ...
]
*/

```

### Example 2 – AI Used for Reference

```tsx
/*
AI Declaration:
I used <ChatGPT> only to clarify <something>
No code was directly copied without modification.

Reflection:
[ Write 1–2 sentences reflecting on your learning or how AI impacted your understanding]
*/

```

### Example 3 – AI Assisted in Debugging

```tsx
/*
AI Declaration:
I used <ChatGPT> to help <something>.
I wrote all the other code, and I understand the entire implementation.

Reflection:
[ Write 1–2 sentences reflecting on your learning or how AI impacted your understanding ]
*/

```
>>>>>>> 066570d639f2aa9ab342b4f38ac09e2476611ff8
