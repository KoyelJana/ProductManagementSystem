const express=require('express');
const DashboardController = require('../controller/DashboardController');
const router=express.Router();

router.get('/admin',DashboardController.viewDashboard);

module.exports=router