import vehicleRoutes from "../links/routers/vehicleRoutes.mjs";
import express, { response } from "express";
import request from "supertest";

const app = express();
app.use(express.json());

app.use((req, res, next) => {
    req.user = { _id: "fakeUserId123", userType: "OWNER" };
    next();
});

app.use("/api/vehicles", vehicleRoutes);


describe("Vehicle router test ", () => {

    it("Vehicle add test [/api/vehicle/addVehicle]", async () => {

        const mockVehicle = {
            plate: "54AK830",
            brand: "OPEL",
            model: "ASTRA",
            year: 2016,
            currentKm: 93130,
            fuelType: "diesel"
        }

        const response = await request(app)
            .post("/api/vehicle/addVehicle")
            .send(mockVehicle);

        expect(response.status).toBe(200);

        expect(response.body).toBeDefined();
    });


    it("Vehicle get test [/api/vehicle/getVehicle]", async () => {

        const response = await request(app)
            .get("/api/vehicle/getVehicle")


        expect(response.status).toBe(200);

        expect(response.body).toBeDefined();
    });

    it("Vehicle get by id test [/api/vehicle/getVehicleById/:id]", async () => {

        const mockVehicle = {
            _id: req.params.id,
            owner: req.user._id
        }

        const response = await request(app)
        .get("/api/vehicle/getVehiclebyId/:id")

        expect(response.status).toBe(200);

        expect(response.body).toBeDefined();
    });


    it("Vehicle update test [/api/vehicle/updateVehicle/:id]", async () => {
        
        const fakeVehicleId = "abc123def456";
        const updateData = { currentKm: 95000 };


        const response = await request(app)
        .put(`/api/vehicles/${fakeVehicleId}`)
        .send(updateData);


        expect(response.status).toBe(200);

        expect(response.body).toBeDefined();
    });


    it("Vehicle delete test [/api/vehicle/deleteVehicle/:id]", async () => {
        const fakeVehicleId = "abc123def456";

        const response = await request(app)
        .delete(`/api/vehicles/${fakeVehicleId}`)

        expect(response.status).toBe(200);

        expect(response.body).toBeDefined();
    })

})

