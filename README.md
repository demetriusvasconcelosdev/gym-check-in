# Check-ins em academias

Register gyms and validate daily check-ins using location and time constraints.

## Run locally

Use Node 24. Run `npm install` and `npm test`. Start the in-memory service on port 3333 using `npm start`.

POST /gyms with name, lat and lon. POST /check-ins with gym ID, lat and lon. PATCH /check-ins/:id to validate within ten minutes. Session cookies identify visitors. There is no administrator authorization in this simulation.

## Project structure

The gyms module encapsulates state transitions. HTTP routes take a service instance, and the server entry point wires dependencies.

## Verification

Run `npm test`.

<!-- fluxo -->
## Presença na academia

Cadastre a academia, recupere seu identificador e faça o check-in com as coordenadas do local. Em seguida, valide a presença.

### Regras de negócio

- A distância calculada entre a academia e o usuário deve ser de até 100 metros.
- Cada membro pode fazer um check-in por dia UTC. O cookie de sessão identifica o membro nesta demonstração.
- A validação só ocorre uma vez, entre o instante do check-in e os dez minutos seguintes.

### Fluxo HTTP verificado

| Etapa | Ação | Requisição | HTTP |
| ---: | --- | --- | ---: |
| 1 | Cadastrar academia | `POST /gyms` | 201 |
| 2 | Localizar academia | `GET /gyms` | 200 |
| 3 | Fazer check-in | `POST /check-ins` | 201 |
| 4 | Validar presença | `PATCH /check-ins/{id}` | 200 |

### Swagger e exemplos

O [contrato OpenAPI](docs/fluxo/openapi.json) reúne as operações do exemplo e as respostas da execução local em `http://127.0.0.1:3333`.

<details>
<summary>Abrir o contrato no Swagger UI local</summary>

Na raiz do repositório, execute o comando abaixo e abra [o Swagger UI](http://127.0.0.1:8091). O contêiner serve a documentação. Inicie a aplicação separadamente para consultar as rotas. As chamadas pelo navegador dependem das permissões de origem da API.

```sh
docker run --rm -p 127.0.0.1:8091:8080 \
  -v "$PWD/docs/fluxo:/exemplos:ro" \
  -e SWAGGER_JSON=/exemplos/openapi.json swaggerapi/swagger-ui
```

</details>

**1. Swagger UI com as operações de presença na academia**

![Swagger UI com as operações de presença na academia](docs/fluxo/1.png)

**2. Cadastrar academia no Swagger UI**

![Cadastrar academia no Swagger UI](docs/fluxo/2.png)
<!-- /fluxo -->
