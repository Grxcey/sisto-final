module.exports = (sequelize, DataTypes) => {
    const Booking = sequelize.define("Booking", {
        start_time: {
            type: DataTypes.DATE,
            allowNull: false
        },
        end_time: {
            type: DataTypes.DATE,
            allowNull: false
        },
        status: {
            type: DataTypes.STRING,
            allowNull: false
        },
    });

    Booking.associate = (models) => {
        Booking.belongsTo(models.Service);
        Booking.belongsTo(models.User);
        Booking.hasMany(models.Reminder);
    };
    return Booking;
}