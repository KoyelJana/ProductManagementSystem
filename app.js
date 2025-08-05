const express = require('express')
const dotenv = require('dotenv').config()
const ejs = require('ejs')
const dbCon = require('./app/config/dbCon')
const path = require('path')
const flash = require('connect-flash')
const session = require('express-session')


const app = express()
dbCon()

app.use(session({
    cookie: {
        maxAge: 60000
    },
    secret: "preutikdhhdhjdd",
    resave: false,
    saveUninitialized: false
}));

app.set('view engine','ejs')
app.set('views','views')

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(flash())


app.use('/uploads',express.static(path.join(__dirname,'/uploads')))

//dashbord route
const dashboardRoute=require('./app/route/DashboardRouter');
app.use(dashboardRoute);

//product route
const productRoute=require('./app/route/ProductRouter');
app.use(productRoute);

//category route
const categoryRoute=require('./app/route/CategoryRouter');
app.use(categoryRoute);

//customer route
const customerRoute=require('./app/route/CustomerRouter');
app.use(customerRoute);



const port = 3050

app.listen(port,()=>{
    console.log(`Server running port ${port}`)
})