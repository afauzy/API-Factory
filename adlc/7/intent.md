## 1. Commercial & Partner Metadata

* **Partner Legal Name:** NoorPay Digital Banking S.A. (Sandbox Test)
* **Commercial Lead / BD Requester:** Ahmadi Alfauzy Harahap
* **Target Operating Company (OpCo):** OT (Ooredoo Tunisia)
* **Target Commercial Launch Date:** 2027-03-01
* **Forecasted Production Peak TPS:** 60 TPS

## 2. API Portfolio Scope & Architecture

* **Standard Portfolio:** GSMA CAMARA Open Gateway
* **Target API Profile:** CAMARA Number Verification (v0.10)
* **Ingress Gateway Architecture:** Central OG Gateway Proxy -> OT Local Endpoint
* **Use Case:** Real-time subscriber number verification for mobile banking step-up authentication.

## 3. Security & Connectivity Parameters (Non-Sensitive Test Values)

* **Authentication Method:** OAuth 2.0 / OIDC (Authorization Code Flow)
* **Sandbox Callback URL:** `https://sandbox.noorpay.example.com/oauth/callback`
* **SIEM Audit Logging:** Enabled (Masked MSISDN correlation ID)

## 4. Definition of Ready (M01 Sign-Off)

- [x] Commercial scope and target OpCo confirmed
- [x] Technical API profile mapped to CAMARA standard
- [x] Non-production callback URL and TPS forecast provided