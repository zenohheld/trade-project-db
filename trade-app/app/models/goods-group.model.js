module.exports = (sequelize, Sequelize) => {
  const GoodsGroup = sequelize.define("goodsgroup", {
    name: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    description: {
      type: Sequelize.STRING
    },
    baseGoodsGroup: {
      type: Sequelize.INTEGER
    }
  });

  GoodsGroup.belongsTo(GoodsGroup, { foreignKey: "baseGoodsGroup" });

  return GoodsGroup;
};
