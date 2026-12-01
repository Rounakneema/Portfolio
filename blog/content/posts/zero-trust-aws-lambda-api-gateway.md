---
title: "AWS API Gateway mTLS & IAM: Zero-Trust Lambda Guide"
date: "2025-06-28"
tags: ["AWS", "Zero Trust", "API Security"]
excerpt: "Configure mutual TLS (mTLS) on AWS API Gateway, disable the default execute-api endpoint, and scope Lambda IAM roles to strict least-privilege boundaries."
---

Serverless architectures shift the security perimeter. When deploying AWS Lambda functions behind API Gateway, traditional network controls like VPC security groups become secondary. The primary defense mechanism shifts directly to identity, certificate-based authentication, and IAM boundaries.

During the architecture phase of a high-compliance microservice, we identified several security weaknesses in standard API Gateway deployments: static API keys, exposed default `execute-api` endpoints, and broadly scoped IAM execution roles. We redesigned the perimeter around **mutual TLS (mTLS)** and **strictly scoped IAM policies**.

## Enforcing Mutual TLS (mTLS) at API Gateway

API keys provide identification, not authentication. They are easily leaked and frequently hardcoded into client applications. To authenticate machine-to-machine communication reliably without shared secrets, configure API Gateway to require **mTLS** on a custom domain.

With mTLS, the client validates the server's certificate, and API Gateway simultaneously validates the client's X.509 certificate against your trusted Certificate Authority (CA) before forwarding the request to Lambda.

Upload your CA trust store bundle (`.pem`) to an Amazon S3 bucket (with versioning enabled), then attach it to your API Gateway custom domain:

```bash
aws apigatewayv2 create-domain-name \
    --domain-name api.secure-service.internal \
    --domain-name-configurations EndpointType=REGIONAL,CertificateArn=arn:aws:acm:us-east-1:123456789012:certificate/xyz \
    --mutual-tls-authentication TruststoreUri=s3://truststore-bucket/truststore.pem
```

If a client attempts to connect without a valid client certificate signed by your internal CA, API Gateway terminates the connection at the edge. The request never invokes the Lambda function, preventing unauthenticated traffic from consuming compute resources or inflating billing.

### Critical Pitfall: Disable the Default `execute-api` Endpoint

Enabling mTLS on a custom domain does **not** automatically disable the default `https://{api-id}.execute-api.{region}.amazonaws.com` endpoint. If you leave the default endpoint active, attackers can bypass your mTLS custom domain entirely.

Disable it explicitly when deploying your API:

```bash
aws apigatewayv2 update-api \
    --api-id abc123xyz \
    --disable-execute-api-endpoint
```

## Restricting the API Gateway Invocation Role

By default, AWS SAM or the Serverless Framework grants API Gateway permission to invoke your Lambda function via resource-based policies attached to the function itself:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Service": "apigateway.amazonaws.com"
      },
      "Action": "lambda:InvokeFunction",
      "Resource": "arn:aws:lambda:us-east-1:123456789012:function:ProcessPayment",
      "Condition": {
        "ArnLike": {
          "AWS:SourceArn": "arn:aws:execute-api:us-east-1:123456789012:api-id/prod/POST/payments"
        }
      }
    }
  ]
}
```

Tighten the `AWS:SourceArn` condition to specify the exact stage, HTTP method, and route (`api-id/prod/POST/payments`) instead of `/*/*/*`. If a route is misconfigured later, the Lambda resource policy blocks unintended invocations.

## Scoping Lambda Execution Roles (No Wildcards)

The most severe blast radius in serverless environments occurs when Lambda execution roles carry wildcard permissions. If an attacker exploits an application dependency inside the Lambda function, they inherit the function's IAM role.

Audit your execution roles and remove all wildcard (`*`) resources.

Before:

```json
{
  "Effect": "Allow",
  "Action": [
    "dynamodb:PutItem",
    "dynamodb:GetItem"
  ],
  "Resource": "*"
}
```

After:

```json
{
  "Effect": "Allow",
  "Action": [
    "dynamodb:PutItem",
    "dynamodb:GetItem"
  ],
  "Resource": "arn:aws:dynamodb:us-east-1:123456789012:table/ProductionPayments"
}
```

Also remove `iam:PassRole` unless the function explicitly provisions resources, and add `iam:PassedToService` conditions where needed. A Lambda function that writes to DynamoDB has no reason to list S3 buckets or describe EC2 instances.

## Zero-Trust API Gateway Checklist

1. **Enforce mTLS** on a Regional custom domain with an S3-versioned CA trust store.
2. **Disable `execute-api`** (`--disable-execute-api-endpoint`) so traffic cannot bypass mTLS.
3. **Pin `AWS:SourceArn`** in the Lambda resource policy to the exact stage, method, and path.
4. **Eliminate `*` resources** in Lambda execution roles and store any third-party credentials in AWS Secrets Manager with short-lived IAM access rather than environment variables.

Building a zero-trust serverless perimeter means treating every Lambda function as an isolated workload with its own minimal privilege boundary. If you are building secure backend infrastructure or DevSecOps pipelines, explore my [DevSecOps & Cloud Security](https://rounakneema.in/freelance/devsecops) work or [PipelineForge](https://pipelineforge.rounakneema.in/).
