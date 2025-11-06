module.exports = (sequelize, DataTypes) => {
    const Reminder = sequelize.define("Reminder", {
        minutes_before: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        method: {
            type: DataTypes.STRING,
            allowNull: false
        },
    });

    Reminder.associate = (models) =>{
        Reminder.belongsTo(models.Booking);
    };
    return Reminder;
}