const express = require('express');

const app = express();
app.use(express.json());

app.use('/courses',require('./routes/enroll'));
app.use("/courses", require("./routes/completeLesson"));
app.use("/users", require("./routes/progress"));

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));