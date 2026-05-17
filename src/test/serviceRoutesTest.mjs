import serviceRoutes from "../links/routers/serviceRoutes.mjs";
import express from "express";
import request from "supertest";


const app = express();
app.use(express.json());

app.use((req, res, next) => {
    req.user = { _id: "fakeUserId123", userType: "ONWER" };
    req.vehicle = { _id: "fakeVehicleId123" };
    next();
})

app.use("/api/service", serviceRoutes);


describe("Service controller test", () => {

    it("Service create test", async () => {
        const mockService = {
            serviceType: "maintenance",
            description: "Periyodik bakım",
            price: 14100,
            status: "pending",
            serviceDate: "2026-12-05T10:00:00.000Z",
        }

        const response = await request(app)
            .post("/api/service")
            .send(mockService)

        expect(response.status).toBe(200);

        expect(response.body).toBeDefined();
    });


    it("GET /api/service", async () => {
        const response = await request(app)
            .get("/api/service");

        expect(response.status).toBe(200);

        expect(response.body.count).toBeDefined();

        expect(response.body.services).toBeDefined();

        expect(Array.isArray(response.body.services)).toBe(true);
    });

    it("Service get by id test", async () => {
        const fakeServiceId = "abc123def456";

        const response = await request(app)
            .get(`/api/service/${fakeServiceId}`)

        expect(response.status).toBe(200);

        expect(response.body).toBeDefined();
    });


    it("Service update by id test", async () => {
        const fakeServiceId = "abc123def456";
        const fakeData = { status: "in_progress" };

        const response = await request(app)
            .put(`/api/service/${fakeServiceId}`)
            .send(fakeData)


        expect(response.status).toBe(200);

        expect(response.body).toBeDefined()
    });

    it("Service delete by id test", async () => {
        const fakeServiceId = "abc123def456";

        const response = await request(app)
            .delete(`/api/service/${fakeServiceId}`)

        expect(response.status).toBe(200);

        expect(response.body).toBeDefined()
    })



})