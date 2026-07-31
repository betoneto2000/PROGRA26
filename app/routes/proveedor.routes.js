module.exports = app => {
const Proveedor = require("../controllers/proveedor.controller.js");
var router = require("express").Router();
 // Create a new supplier
    router.post("/create/", Proveedor.create);
    // Retrieve all suppliers
    router.get("/", Proveedor.findAll);
    // Retrieve a single supplier with id
    router.get("/:id", Proveedor.findOne);
    // Update a supplier with id
    router.put("/update/:id", Proveedor.update);
    // Delete a supplier with id
    router.delete("/delete/:id", Proveedor.delete);
    // Delete all suppliers
    router.delete("/delete/", Proveedor.deleteAll);
    // Podemos utilizar como una opcion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/supplier/
    app.use("/api/supplier", router);
};