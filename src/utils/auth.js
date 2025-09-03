const ROLES = ["user", "admin"]; // prioridad: índice más alto = más poder
function hasMinRole(userRole, requiredRole = "user") {
  return ROLES.indexOf(userRole) >= ROLES.indexOf(requiredRole);
}

function requireRole(requiredRole) {
  return async (ctx, next) => {
    const { msg, currentUser } = ctx;
    if (!currentUser) {
      return msg.reply("⛔ Primero regístrate con *!register TuNombre*");
    }
    if (!hasMinRole(currentUser.role, requiredRole)) {
      return msg.reply("🚫 No tienes permisos para este comando.");
    }
    return next();
  };
}

module.exports = { requireRole, hasMinRole };
