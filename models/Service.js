module.exports = (sequelize, DataTypes) => {
    const Service = sequelize.define("Service", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false
        },
        price: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false
        },
    });

    Service.associate = (models) =>{
        Service.belongsTo(models.Staff);
        Service.hasMany(models.Booking);
    };
    return Service;
}