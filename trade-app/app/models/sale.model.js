module.exports = (sequelize, Sequelize) => {
  const Sale = sequelize.define("sale", {
    priceListId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    paymentTime: {
      type: Sequelize.DATE
    },
    issueTime: {
      type: Sequelize.DATE,
      allowNull: false
    }
  });

  return Sale;
};
