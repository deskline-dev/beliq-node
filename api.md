# beliq API reference

All beliq calls go through Deskline unified dispatch:

```
POST /v1/platform/dispatch
{ "serviceId": "beliq", "category": "accounting",
  "resource": "<resource>", "operation": "<operation>",
  "consumerId": "<end user id>", "record": { }, "id": "<record id>",
  "limit": 25, "cursor": "<cursor>", "scopes": ["<resource>:read"] }
```

List responses carry `data` plus a `pagination` block with
`nextCursor` and `hasMore`. Errors use the shared Deskline
envelope: `code`, `message`, `fix`, `guideUrl`, and `details`
with a `requestId`.

## Resources

### invoice-generate

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `invoiceGenerate.list(params) and .listAll(params)` |
| get | `invoiceGenerate.retrieve(id)` |
| create | `invoiceGenerate.create(record)` |
| update | `invoiceGenerate.update(id, record)` |
| void | `invoiceGenerate.void(id)` |
| delete | `invoiceGenerate.delete(id)` |
| batch | `invoiceGenerate.batch(records, itemOperation)` |

### validate

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `validate.list(params) and .listAll(params)` |
| get | `validate.retrieve(id)` |
| create | `validate.create(record)` |
| update | `validate.update(id, record)` |
| void | `validate.void(id)` |
| delete | `validate.delete(id)` |
| batch | `validate.batch(records, itemOperation)` |

### parse

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `parse.list(params) and .listAll(params)` |
| get | `parse.retrieve(id)` |
| create | `parse.create(record)` |
| update | `parse.update(id, record)` |
| void | `parse.void(id)` |
| delete | `parse.delete(id)` |
| batch | `parse.batch(records, itemOperation)` |

### convert

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `convert.list(params) and .listAll(params)` |
| get | `convert.retrieve(id)` |
| create | `convert.create(record)` |
| update | `convert.update(id, record)` |
| void | `convert.void(id)` |
| delete | `convert.delete(id)` |
| batch | `convert.batch(records, itemOperation)` |

### account

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `account.list(params) and .listAll(params)` |
| get | `account.retrieve(id)` |
| create | `account.create(record)` |
| update | `account.update(id, record)` |
| void | `account.void(id)` |
| delete | `account.delete(id)` |
| batch | `account.batch(records, itemOperation)` |

## Platform endpoints this client also uses

| Endpoint | Purpose |
| --- | --- |
| POST /v1/platform/dispatch | Every resource operation above |
| GET /v1/platform/coverage | Live coverage list for all connectors |
| GET /v1/end-users, POST /v1/end-users | End users for hosted connect |
| POST /v1/auth-sessions | Hosted connect sessions |
| GET /v1/webhook-endpoints, POST /v1/webhook-endpoints | Webhook endpoints |
| GET /health | Service health |
