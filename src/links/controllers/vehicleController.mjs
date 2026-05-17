import Vehicle from "../../db/schemas.mjs/vehicleSchema.mjs";

export const addVehicle = async (req, res, next) => {
    const { plate, brand, model, year, currentKm, fuelType } = req.body;
    try {
        if (!plate || !brand || !model || !year || !currentKm || !fuelType) {
            const error = new Error("All fields are required");
            error.statusCode = 400;
            throw error;
        }

        const newVehicle = new Vehicle({
            owner: req.user._id,
            plate,
            brand,
            model,
            year,
            currentKm,
            fuelType,
        });

        await newVehicle.save();

        res.status(201).json({
            success: true,
            message: `${newVehicle.brand} ${newVehicle.model} added successfully`,
            vehicle: {
                id: newVehicle._id,
                owner: newVehicle.owner,
                plate: newVehicle.plate,
            },
        });
    } catch (err) {
        next(err);
    }
};

export const getVehicle = async (req, res, next) => {
    try {
        const vehicles = await Vehicle.find({ owner: req.user._id });

        res.status(200).json({
            count: vehicles.length,
            vehicles,
        });
    } catch (err) {
        next(err);
    }
};

export const getVehicleById = async (req, res, next) => {
    try {
        const vehicle = await Vehicle.findOne({
            _id: req.params.id,
            owner: req.user._id,
        });

        if (!vehicle) {
            const error = new Error("Vehicle not found or you do not have permission");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({ vehicle });
    } catch (err) {
        next(err);
    }
};

export const deleteVehicleById = async (req, res, next) => {
    try {
        const deletedVehicle = await Vehicle.findOneAndDelete({
            _id: req.params.id,
            owner: req.user._id,
        });

        if (!deletedVehicle) {
            return res
                .status(404)
                .json({ success: false, message: "Vehicle not found or you do not have permission" });
        }

        res.status(200).json({
            success: true,
            message: `Vehicle with plate ${deletedVehicle.plate} deleted successfully`,
        });
    } catch (err) {
        next(err);
    }
};


export const updateVehicle = async (req, res, next) => {
    try {
        const allowedFields = ["plate", "currentKm", "brand", "model", "year", "fuelType"];

        const updates = {};
        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) updates[field] = req.body[field];
        });

        const vehicle = await Vehicle.findOneAndUpdate(
            { _id: req.params.id, owner: req.user._id },
            updates,
            { new: true, runValidators: true }
        );

        if (!vehicle) {
            return res
                .status(404)
                .json({ success: false, message: "Vehicle not found or you do not have permission" });
        }

        res.status(200).json({ success: true, data: vehicle });
    } catch (err) {
        next(err);
    }
};
