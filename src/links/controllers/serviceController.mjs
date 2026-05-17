import Service from "../../db/schemas.mjs/serviceSchema.mjs";

export const createService = async (req, res, next) => {
    const { serviceType, description, price, status, serviceDate } = req.body;
    try {
        const newService = new Service({
            owner: req.user._id,
            vehicle: req.vehicle._id,
            serviceType,
            description,
            price,
            status,
            serviceDate,
        });

        await newService.save();
        res.status(201).json({
            success: true,
            message: "Service successfully added to the system",
            service: {
                id: newService._id,
                owner: newService.owner,
                vehicle: newService.vehicle,
            },
        });
    } catch (err) {
        next(err);
    }
};

export const getAllServices = async (req, res, next) => {
    try {
        const services = await Service.find({ owner: req.user._id });

        res.status(200).json({
            count: services.length,
            services,
        });
    } catch (err) {
        next(err);
    }
};

export const getServiceById = async (req, res, next) => {
    try {
        const service = await Service.findOne({
            owner: req.user._id,
            _id: req.params.id,
        });

        if (!service) {
            const error = new Error("No service record found for this user");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({ service });
    } catch (err) {
        next(err);
    }
};

export const updateService = async (req, res, next) => {
    try {
        const updatedService = await Service.findOneAndUpdate(
            { _id: req.params.id, owner: req.user._id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedService) {
            const error = new Error("Service not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: "Service updated successfully",
            service: updatedService,
        });
    } catch (err) {
        next(err);
    }
};

export const deleteService = async (req, res, next) => {
    try {
        const deletedService = await Service.findOneAndDelete({
            _id: req.params.id,
            owner: req.user._id,
        });

        if (!deletedService) {
            const error = new Error("Service not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: "Service deleted successfully",
        });
    } catch (err) {
        next(err);
    }
};
