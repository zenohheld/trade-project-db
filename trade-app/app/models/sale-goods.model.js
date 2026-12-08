module.exports = (sequelize, Sequelize) => {
  const SaleGoods = sequelize.define("salegoods", {
    goodsId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    saleId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    quantity: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  });

  return SaleGoods;
};
