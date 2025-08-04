const db = require("../models"); 
const Libro = db.libros;
const Prestamo = db.prestamos;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.libroID) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    const prestamo = {
        libroID: req.body.libroID,
        estudianteID: req.body.estudianteID,
        fechaPrestamo: req.body.fechaPrestamo,
        fechaDevolucion: req.body.fechaDevolucion
    };

    Libro.findByPk(prestamo.libroID).then(libro => {
        if (!libro.disponible) {
            res.status(400).send({
                message: "El libro no está disponible."
            });
            return;
        } else {
            Libro.update({ disponible: false }, { where: { id: prestamo.libroID } });
            Prestamo.create(prestamo)
            .then(data => {
                res.send(data);
            })
            .catch(err => {
                res.status(500).send({
                    message:
                        err.message || "Some error occurred while creating the prestamo."
                });
            });
        }
    });
};

exports.findAll = (req, res) => {
    const libroID = req.query.libroID;
    var condition = libroID ? { libroID: { [Op.iLike]: `%${libroID}%` } } : null;

    Prestamo.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving prestamos."
            });
        });
};

exports.findOne = (req, res) => {
    const id = req.params.id;

    Prestamo.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Prestamo with id=" + id
            });
        });
};

exports.returnBook = (req, res) => {
    const id = req.params.id;
    const idLibro = req.body.libroID;

    Prestamo.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Prestamo was updated successfully."
                });
                Libro.update({ disponible: true }, { where: { id: idLibro } });
            } else {
                res.send({
                    message: `Cannot update Prestamo with id=${id}. Maybe Prestamo was not found or id is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Prestamo with id=" + id
            });
        });
};

exports.delete = (req, res) => {
    const id = req.params.id;
    Prestamo.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Prestamo was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Prestamo with id=${id}. El prestamo no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Prestamo with id=" + id
            });
        });
};


