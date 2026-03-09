import db from "./models/configs/ModelConfig.js";
import ModelAssociation from "./models/configs/ModelAssociation.js";

const Models = ModelAssociation();

await db.sync();

export { Models };
export default Models;
