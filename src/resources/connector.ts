/**
 * beliq through Deskline. One property per resource the Deskline
 * coverage data lists for this connector, each speaking unified
 * dispatch. Bind to an end user with the client's `forConsumer`.
 */
import type { DispatchTransport } from "./dispatch";
import { InvoiceGenerateResource } from "./invoice-generate";
import { ValidateResource } from "./validate";
import { ParseResource } from "./parse";
import { ConvertResource } from "./convert";
import { AccountResource } from "./account";

export class BeliqConnector {
  readonly invoiceGenerate: InvoiceGenerateResource;
  readonly validate: ValidateResource;
  readonly parse: ParseResource;
  readonly convert: ConvertResource;
  readonly account: AccountResource;

  constructor(transport: DispatchTransport, consumerId?: string) {
    this.invoiceGenerate = new InvoiceGenerateResource(transport, consumerId);
    this.validate = new ValidateResource(transport, consumerId);
    this.parse = new ParseResource(transport, consumerId);
    this.convert = new ConvertResource(transport, consumerId);
    this.account = new AccountResource(transport, consumerId);
  }
}

/** Resources and operations for beliq, from Deskline coverage. */
export const RESOURCES = [
  {
    "resource": "invoice-generate",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "validate",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "parse",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "convert",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "account",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  }
] as const;
