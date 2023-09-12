import { getEmployees } from "../utils/masurao.js";

const isAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    if (!token)
      throw "Please send your auth token";
    try {
      await getEmployees(token);
    } catch (error) {
      throw "Please send a valid token";
    }
    next();
  } catch (error) {
    res.status(400).json({ error });
  }
}

export default isAuth;
