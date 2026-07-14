"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signup = void 0;
const signup = (req, res) => {
    const { name, email, password, password_repeat } = req.body;
    if (!name || !email || !password || !password_repeat) {
        return res.status(401).json("message: Fill every field");
    }
};
exports.signup = signup;
//# sourceMappingURL=authcontroller.js.map