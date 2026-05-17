import userRoutes from "../links/routers/userRoutes.mjs";
import express from "express";
import request from "supertest";


const app = express();
app.use(express.json());
app.use("/api/users", userRoutes);

describe("User controller test", () => {

    it("User register test [/api/users/register] ", async () => {

        const mockUser = {
            name: "John",
            surname: "Doe",
            username: "johndoe99",
            email: "john@example.com",
            password: "supersecretpassword"
        }

        const response = await request(app)
            .post("/api/users/register")
            .send(mockUser)

        expect(response.status).toBe(200);

        expect(response.body).toBeDefined();
    });


    it("User login test [/api/users/login]", async () => {
        const mockUser = {
            username: "johndoe99",
            password: "supersecretpassword"
        }

        const response = await request(app)
            .post("/api/users/login")
            .send(mockUser)


        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Login successful.");

        
        expect(response.body.accessToken).toBeDefined();
    });
});