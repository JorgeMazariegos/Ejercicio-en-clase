module.exports = app => {
    const prestamos = require("../controllers/prestamo.controller.js");
    var router = require("express").Router();
    router.post("/create/", prestamos.create);
    router.get("/", prestamos.findAll);
    router.get("/:id", prestamos.findOne);
    router.put("/update/:id", prestamos.returnBook);
    router.delete("/delete/:id", prestamos.delete);
    app.use("/api/prestamos", router);
};
