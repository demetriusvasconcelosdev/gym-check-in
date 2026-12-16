# Check-ins em academias

Register gyms and validate daily check-ins using location and time constraints.

## Run locally

Use Node 24. Run `npm install` and `npm test`. Start the in-memory service on port 3333 using `npm start`.

POST /gyms with name, lat and lon. POST /check-ins with gym ID, lat and lon. PATCH /check-ins/:id to validate within ten minutes. Session cookies identify visitors. There is no administrator authorization in this simulation.

## Project structure

The gyms module encapsulates state transitions. HTTP routes take a service instance, and the server entry point wires dependencies.

## Verification

Run `npm test`.
