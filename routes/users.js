import { getUsers } from "../controllers/usersController.js"
import { getUserById} from "../controllers/usersController.js"
import { createUser } from "../controllers/usersController.js"
import { modifyUser } from "../controllers/usersController.js"

import express from "express"

const router = express.Router()

router.get('/', getUsers)

router.get("/:id", getUserById)

router.post("/", createUser)

router.put("/:id", modifyUser)

export default router;