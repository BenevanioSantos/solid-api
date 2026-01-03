 
import { faker } from '@faker-js/faker';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';
import fastify from 'fastify';
import pg from 'pg';
import { PrismaClient } from '../prisma/generated/prisma/index.js';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
export const prisma = new PrismaClient({ adapter });

prisma.user.create({
    data: {
        email: faker.internet.email(),
        name:  faker.person.firstName(),
    }
}).then(user => {
    console.log('User created:', user);}).catch(error => {
    console.error('Error creating user:', error);
})
prisma.$connect()
  .then(() => {
    console.log('Connected to the database');
  })
  .catch((error) => {
    console.error('Error connecting to the database:', error);
  });

export const app = fastify();