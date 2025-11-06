module.exports = (sequelize, DataTypes) => {
    const Staff = sequelize.define("Staff", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false
        },
        role: {
            type: DataTypes.STRING,
            allowNull: false
        },
         
        phone: {
             type: DataTypes.STRING,
            allowNull: false
         },
    });

    Staff.associate = (models) => {
        Staff.hasMany(models.Service);
    };
    return Staff;
}