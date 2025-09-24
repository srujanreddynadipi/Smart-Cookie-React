const express = require('express');
const dotenv = require('dotenv');
const cors = require("cors");

dotenv.config();
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5005;

app.use(cors({
  origin: "*",  
  credentials: false, // must be false if origin is "*"
}));


const registerRoutes = require('./routes/registerRoutes');
app.use('/api/register', registerRoutes);

const uploadPanelRoutes = require('./routes/uploadPanelRoutes');
app.use('/api/club', uploadPanelRoutes);

const clubsRoutes = require('./routes/clubsRoutes');
app.use('/api', clubsRoutes);

//sponsor coupon accept route(sponsor contribution points added)
const sponsorCouponAcceptRoutes = require('./routes/sponsorCouponAcceptRoutes');
app.use('/api/coupons', sponsorCouponAcceptRoutes);

//sponsor profile summary route
const sponsorProfileSummaryRoutes = require('./routes/sponsorProfileSummaryRoutes');
app.use('/api/sponsors', sponsorProfileSummaryRoutes);

// School Login
const schoolLoginRoutes = require('./routes/schoolLoginRoute')
app.use('/api/auth', schoolLoginRoutes)
// Soft Reward Logs Route
const softRewardLogsRoutes = require('./routes/softRewardLogsRoutes');
app.use('/api/logs', softRewardLogsRoutes);

// Reward Points Logs Route
const rewardPointsLogsRoutes = require('./routes/rewardPointsLogsRoutes');
app.use('/api/logs', rewardPointsLogsRoutes);

// School Points Route
const schoolPointRoutes = require('./routes/schoolPointsRoutes')
app.use('/api/school', schoolPointRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

