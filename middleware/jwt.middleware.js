const { expressjwt: jwt } = require('express-jwt')

const AUTH_COOKIE_NAME = 'authToken'
const TOKEN_MAX_AGE_MS = 6 * 60 * 60 * 1000

const authCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
}

const isAuthenticated = jwt({
  secret: process.env.TOKEN_SECRET,
  algorithms: ['HS256'],
  requestProperty: 'payload',
  getToken: getTokenFromCookies,
})

function getTokenFromCookies(req) {
  return req.cookies?.[AUTH_COOKIE_NAME] || null
}

module.exports = { isAuthenticated, AUTH_COOKIE_NAME, TOKEN_MAX_AGE_MS, authCookieOptions }
