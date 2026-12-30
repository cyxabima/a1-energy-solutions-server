import { type Router as ExpressRouter, Router } from "express";
import {
	getSalesReportHandler,
	getTopCustomersHandler,
	getTopProductsHandler,
} from "../controllers/report.controller.js";
import verifyJwt from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role-handler.middleware.js";

const router: ExpressRouter = Router();

router.use(verifyJwt);

router.get("/sales", authorizeRoles(["ADMIN", "OWNER"]), getSalesReportHandler);
router.get(
	"/products",
	authorizeRoles(["ADMIN", "OWNER"]),
	getTopProductsHandler,
);
router.get(
	"/customers",
	authorizeRoles(["ADMIN", "OWNER"]),
	getTopCustomersHandler,
);

export default router;
