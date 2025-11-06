const express = require("express");
const app = express();
const PORT = 3005;
const db = require('./models');
const staffRouter = require("./routes/staff");
const userRouter = require("./routes/user");
const bookingRouter = require("./routes/booking");
const reminderRouter = require("./routes/reminder");
const serviceRouter = require("./routes/service");

app.use(express.json());

app.use("/api/staff", staffRouter);
app.use("/api/user", userRouter);
app.use("/api/booking", bookingRouter);
app.use("/api/reminder", reminderRouter);
app.use("/api/service", serviceRouter);

db.sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
    });
});