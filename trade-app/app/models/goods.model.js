module.exports = (sequelize, Sequelize) => {
  const Goods = sequelize.define("goods", {
    name: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    article: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    goodsGroupId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    qualityCertificateNumber: {
      type: Sequelize.STRING
    },
    description: {
      type: Sequelize.STRING
    }
  });

  return Goods;
};
