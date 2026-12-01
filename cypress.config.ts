import { defineConfig } from "cypress";
import dotenv from 'dotenv'
import {FRONTEND_URL} from "./src/utils/constants";
dotenv.config()

export default defineConfig({
  e2e: {
    experimentalStudio: true,
    // the deployed backend can be slow to recompute compliance, lint, etc.
    defaultCommandTimeout: 15000,
    baseUrl: FRONTEND_URL,
    // public values, read with Cypress.expose()
    expose: {
      AUTH0_DOMAIN: process.env.VITE_AUTH0_DOMAIN,
    },
    // test user credentials, read with cy.env()
    env: {
      AUTH0_USERNAME: process.env.AUTH0_USERNAME,
      AUTH0_PASSWORD: process.env.AUTH0_PASSWORD,
      // second user, to test sharing
      AUTH0_USERNAME_2: process.env.AUTH0_USERNAME_2,
      AUTH0_PASSWORD_2: process.env.AUTH0_PASSWORD_2,
    },
  },
});
