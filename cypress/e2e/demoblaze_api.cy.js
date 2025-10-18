function randomUser(prefix = "carlos_") {
  const suffix = Math.random().toString(36).slice(2, 8);
  return `${prefix}${suffix}`;
}

describe("Demoblaze API - Signup & Login", () => {
  let newUser;
  const password = "P@ssw0rd!";

  before(() => {
    newUser = randomUser();
    cy.wrap(newUser).as("newUser");
  });

  it("Signup - Crear un nuevo usuario", () => {
    cy.request({
      method: "POST",
      url: "/signup",
      failOnStatusCode: false,
      headers: { "Content-Type": "application/json" },
      body: { username: newUser, password },
    }).then((resp) => {
      expect(resp.status).to.eq(200);

      const body = resp.body;
      cy.log("Response body:", JSON.stringify(body));

      const str = typeof body === "string" ? body : JSON.stringify(body);
      expect(str.toLowerCase()).to.not.contain("exist"); // no debería decir que ya existe
    });
  });

  it("Signup - Intentar crear usuario ya existente", () => {
    cy.request({
      method: "POST",
      url: "/signup",
      failOnStatusCode: false,
      headers: { "Content-Type": "application/json" },
      body: { username: newUser, password },
    }).then((resp) => {
      expect(resp.status).to.eq(200);
      const body = resp.body;
      const str = typeof body === "string" ? body : JSON.stringify(body);

      expect(str.toLowerCase()).to.satisfy(
        (s) => s.includes("exist") || s.includes("already")
      );
    });
  });

  it("Login - Usuario y password correctos", () => {
    cy.request({
      method: "POST",
      url: "/login",
      failOnStatusCode: false,
      headers: { "Content-Type": "application/json" },
      body: { username: newUser, password },
    }).then((resp) => {
      expect(resp.status).to.eq(200);
      const body = resp.body;
      cy.log("Login OK body:", JSON.stringify(body));

      const hasToken =
        (typeof body === "object" && (body.token || body.Auth_token)) ||
        (typeof body === "string" && body.toLowerCase().includes("token"));
      expect(Boolean(hasToken)).to.eq(true);
    });
  });

  it("Login - Usuario o password incorrectos", () => {
    cy.request({
      method: "POST",
      url: "/login",
      failOnStatusCode: false,
      headers: { "Content-Type": "application/json" },
      body: { username: newUser, password: "wrong_password" },
    }).then((resp) => {
      expect(resp.status).to.eq(200);
      const body = resp.body;
      const str = typeof body === "string" ? body : JSON.stringify(body);

      expect(str.toLowerCase()).to.satisfy(
        (s) =>
          s.includes("wrong") ||
          s.includes("not exist") ||
          s.includes("error") ||
          s.includes("invalid")
      );
    });
  });
});
