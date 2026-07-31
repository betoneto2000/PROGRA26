    const db = require ("../models");
    const Proveedor = db.proveedores;
    const Op = db.Sequelize.Op;


// create and Save a new suplier
 exports.create = (req, res) => {
    if (!req.body.nombre_empresa) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }     
    
     const proveedor = {
        nombre_empresa: req.body.nombre_empresa,
        contacto: req.body.contacto,
        telefono: req.body.telefono,
        correo: req.body.correo,
        status: req.body.status ? req.body.status : false
    };

    Proveedor.create(proveedor)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the proveedor."
            });
        });
};

// metodo de find all 
exports.findAll = (req, res) => {
    const nombre_empresa = req.query.nombre_empresa;
    var condition = nombre_empresa ? { nombre_empresa: { [Op.iLike]: `%${nombre_empresa}%` } } : null;

    Proveedor.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving proveedores."
            });
        });
};

//metodo de find one
exports.findOne = (req, res) => {
    const id = req.params.id;
    Proveedor.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Proveedor with id=" + id
            });
        });
};

// Update a Proveedor by the id in the request
exports.update = (req, res) => {
    const id = req.params.id;

    Proveedor.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Proveedor was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Proveedor with id=${id}. Maybe Proveedor was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Proveedor with id=" + id
            });
        });
};

// Delete a Proveedor with the specified id in the request
exports.delete = (req, res) => {
    const id = req.params.id;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos
    Proveedor.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Proveedor was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Proveedor with id=${id}. El proveedor no fue encontrado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Proveedor with id=" + id
            });
        });
};

// Delete all Proveedores from the database.
exports.deleteAll = (req, res) => {
    Proveedor.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Proveedores were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while removing all proveedores."
            });
        });
};
