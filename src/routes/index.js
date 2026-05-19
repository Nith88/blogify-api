const express = require('express');
const router = express.Router();

const postRouter = require('./posts.routes.js');
const userRouter = require('./user.routes.js');
const authRouter = require('./auth.routes.js');

// Delegate to resource routers
router.use('/posts', postRouter);
router.use('/users', userRouter);
router.use('/auth', authRouter); // Mount at /api/v1/auth




module.exports = router;