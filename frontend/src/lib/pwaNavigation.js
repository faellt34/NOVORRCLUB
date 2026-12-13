const ROLE_HOME = Object.freeze({ influencer: "/influencer", partner: "/parceiro", admin: "/admin" });
export function rrLoginPath(location) {
  return location.pathname === "/parceiro" && location.hash === "#validar"
    ? "/login?destino=cupom" : "/login";
}
export function rrHomeForRole(role, search = "") {
  if (role === "partner" && new URLSearchParams(search).get("destino") === "cupom")
    return "/parceiro#validar";
  return Object.prototype.hasOwnProperty.call(ROLE_HOME, role) ? ROLE_HOME[role] : "/";
}
