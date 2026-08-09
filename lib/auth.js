import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "uniconnect-ug-dev-secret";

export function signToken(user) {
  return jwt.sign({ sub: user._id, username: user.username }, JWT_SECRET, {
    expiresIn: "7d",
  });
}
