---
title: "AWS API Gateway mTLS: Setup, Truststore, and Lambda Permissions"
date: "2025-06-28"
tags: ["AWS", "Mutual TLS", "API Security"]
excerpt: "Set up mutual TLS for an AWS API Gateway HTTP API. Configure the Regional domain and S3 truststore, disable execute-api, and verify access to Lambda."
---

AWS API Gateway mutual TLS (mTLS) requires a client certificate on a Regional custom domain. It verifies that the caller presents a certificate issued under a CA you trust. It does **not** decide which API routes that client may use, and enabling it on one domain does not change the API's other entry points.

This guide uses a public **HTTP API** with a Lambda integration. Regional REST APIs also support mTLS, but their configuration differs. API Gateway does not support mTLS for private APIs. For the API-type differences, see the [HTTP API mTLS guide](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-mutual-tls.html) and the [REST API mTLS guide](https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-mutual-tls.html).

## Set up mutual TLS on the API Gateway custom domain

1. Create a **Regional custom domain** using an ACM certificate for the server hostname and a minimum TLS version of 1.2. The ACM certificate is for **server identity**, not the client truststore.
2. Put the trusted client CA certificates in a **PEM truststore** in Amazon S3. Include the issuer chain required by AWS for the certificates your clients will present. Enable S3 versioning.
3. Enable mTLS on the custom domain. Point it to the truststore URI and specify the S3 object version so you can tell which bundle is deployed.
4. Map the custom domain to your API stage and configure its DNS record. Clients should use the custom hostname and present their own certificate and matching private key.

## Disable the default execute-api endpoint

The generated `execute-api` endpoint is separate from the mTLS custom domain. If this API is meant to require the client certificate, disable the default endpoint in the deployment configuration and check that the API is not also mapped to a custom domain without the intended controls. In AWS SAM for an HTTP API, the property is [`DisableExecuteApiEndpoint`](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-resource-httpapi.html).

## Keep authorization and Lambda permissions separate

- **Client identity:** mTLS validates the client certificate against the configured truststore. Use route-level authorization where callers need different rights. For HTTP APIs, choose an IAM, JWT, or Lambda authorizer as appropriate; a Lambda authorizer can inspect the certificate information API Gateway sends it.
- **Permission to invoke Lambda:** The function's resource-based policy grants API Gateway invocation rights. Scope the source ARN to the API, stage, method, and route where practical. A different policy controls any separate Lambda function URL or direct invocation path.
- **Permission inside Lambda:** The execution role is what the running function uses to access AWS resources. For example, allow the DynamoDB actions the function needs against the application table rather than granting access to every table. Some actions cannot be scoped to a resource ARN; if a wildcard is required, scope the actions and apply supported conditions.

AWS provides separate references for [API Gateway invocation permissions](https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway.html) and [Lambda execution roles](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html).

## Verify the configuration before rollout

In a staging environment you control, confirm that a trusted certificate with route access succeeds. Confirm that a request with no certificate, an untrusted issuer, or an expired client certificate is denied. Also check that a trusted certificate **without** route access is denied and that the default hostname no longer serves the API.

API Gateway does not check certificate revocation. Plan short-lived client certificates and a separate response for a compromised certificate, such as denying its identity in an authorizer. To rotate a CA, test a truststore version containing both CA chains, migrate clients, and then remove the old chain. Monitor certificate expiry and review warnings from truststore updates.

For help reviewing an AWS backend or deployment pipeline, see my [DevSecOps and cloud security work](/freelance/devsecops).
