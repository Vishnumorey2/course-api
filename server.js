const express = require('express');

const app = express();
app.use(express.json());// convert json data to js object
// routes for enroll,progress,complete lesson
app.use('/courses',require('./routes/enroll'));
app.use("/courses", require("./routes/completeLesson"));
app.use("/users", require("./routes/progress"));

//rating route
app.use("/courses", require("./routes/rating"));

// access control route
app.use("/courses", require("./routes/accessControl"));

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));