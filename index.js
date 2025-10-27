const express = require('express')
const app = express();
const PORT = 3000;
const db = require("./models");
app.use(express.json());
app.use(express.urlencoded({
    extended: false
}));

app.listen(PORT, () => {
    console.log('Server started on port 3000');
})

db.sequelize.sync()
    .then((result) => {
        app.listen(3000, () => {
            console.log('Server Stated');
        })
    })
    .catch((err) => {
        console.log(err);
    })

app.post("/Komik", async (requestAnimationFrame, res) => {
    const data = requ.body;
    try {
        const Komik = await db.Komikcreate(data);
        res.send(Komik);
    }catch(err) {
        res.send(err);
    }
});