const jwt = require("jsonwebtoken");

async function generateJwt(payload){
    const token = await jwt.sign(payload, "secretkey")
    return token
}

async function verifyJwt(token){
    const isVaild = await jwt.verify(token, "secretkey")
    return isVaild
}
async function decodeJwt(toekn){
    const decoded = jwt.decode(toekn);
    return decoded
}

module.exports = {generateJwt,verifyJwt,decodeJwt}