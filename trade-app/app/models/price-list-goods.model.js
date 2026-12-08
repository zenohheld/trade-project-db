module.exports = (sequelize, Sequelize) => {
  const PriceListGoods = sequelize.define("pricelistgoods", {
    priceListId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    goodsId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    price: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    }
  });

  return PriceListGoods;
};
