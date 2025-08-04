module.exports = (sequelize, Sequelize) => {
    const Prestamo = sequelize.define("prestamo", {
        libroID:{
            type: Sequelize.INTEGER
        },
        estudianteID:{
            type: Sequelize.INTEGER
        },
        fechaPrestamo:{
            type: Sequelize.DATE
        },
        fechaDevolucion:{
            type: Sequelize.DATE
        }
    });
    return Prestamo;
};
