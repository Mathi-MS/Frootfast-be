const express = require('express');
const morgan = require('morgan');
const connectDB = require('./config/db');
const logger = require('./config/logger');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const path = require('path');
const userRoutes = require('./routes/UserRoute');
const outletRoutes = require('./routes/OutletRoute');
const eventRoutes = require('./routes/EventRoute');

require('dotenv').config();
connectDB();

const app = express();

app.use(morgan('combined', { stream: logger.stream }));
app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api', userRoutes);
app.use('/api', outletRoutes);
app.use('/api', eventRoutes);

app.get('/', (req, res) => {
    res.send("API is running...");
});

app.listen(process.env.PORT, () => {
    logger.info(`Server running at http://localhost:${process.env.PORT}`);
});