Demoblaze - Pruebas API en Cypress (mínimo, sin reporters)

1) Requisitos
   - Node.js LTS (18/20)
   - Internet para golpear https://api.demoblaze.com

2) Instalación
   - En la carpeta del proyecto:
     npm install

3) Ejecutar en modo interactivo (GUI)
   - npm run test:open
   - Selecciona: cypress/e2e/demoblaze_api.cy.js

4) Ejecutar headless
   - npm run test:run

5) Casos cubiertos
   - Signup: usuario nuevo (debe ser exitoso)
   - Signup: usuario ya existente (debe informar que ya existe)
   - Login: credenciales correctas (debe devolver un token/autenticación válida)
   - Login: credenciales incorrectas (debe devolver mensaje de error)

6) Notas
   - El spec genera un usuario aleatorio para el primer registro.
   - Las respuestas del API pueden ser texto plano o JSON; las aserciones contemplan ambas.
