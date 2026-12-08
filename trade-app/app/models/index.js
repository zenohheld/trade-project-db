const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,

  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.goodsGroup = require("./goods-group.model.js")(sequelize, Sequelize);
db.goods = require("./goods.model.js")(sequelize, Sequelize);
db.priceList = require("./price-list.model.js")(sequelize, Sequelize);
db.priceListGoods = require("./price-list-goods.model.js")(sequelize, Sequelize);
db.sale = require("./sale.model.js")(sequelize, Sequelize);
db.saleGoods = require("./sale-goods.model.js")(sequelize, Sequelize);

// Группа товаров (1) -> Товар (N)
db.goodsGroup.hasMany(db.goods, { foreignKey: "goodsGroupId" });
db.goods.belongsTo(db.goodsGroup, { foreignKey: "goodsGroupId" });

// Список цен (1) -> Товар в списке цен (N)
db.priceList.hasMany(db.priceListGoods, { foreignKey: "priceListId" });
db.priceListGoods.belongsTo(db.priceList, { foreignKey: "priceListId" });

// Товар (1) -> Товар в списке цен (0..N)
db.goods.hasMany(db.priceListGoods, { foreignKey: "goodsId" });
db.priceListGoods.belongsTo(db.goods, { foreignKey: "goodsId" });

// Список цен (1) -> Продажа (0..N)
db.priceList.hasMany(db.sale, { foreignKey: "priceListId" });
db.sale.belongsTo(db.priceList, { foreignKey: "priceListId" });

// Продажа (1) -> Товар в продаже (0..N)
db.sale.hasMany(db.saleGoods, { foreignKey: "saleId" });
db.saleGoods.belongsTo(db.sale, { foreignKey: "saleId" });

// Товар (1) -> Товар в продаже (0..N)
db.goods.hasMany(db.saleGoods, { foreignKey: "goodsId" });
db.saleGoods.belongsTo(db.goods, { foreignKey: "goodsId" });

module.exports = db;
