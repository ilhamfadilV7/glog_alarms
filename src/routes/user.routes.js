const express = require('express');
const { listUsers, createUser } = require('../controllers/user.controller');
const { validate } = require('../middlewares/validate');
const { createUserSchema } = require('../validators/user.validator');

const router = express.Router();

router.get('/', listUsers);
router.post('/', validate(createUserSchema), createUser);

module.exports = router;
