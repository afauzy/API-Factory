## 1. Commercial & Partner Metadata
* **Partner Legal Name:** PayFast Digital Services (Sandbox Test)
* **Commercial Lead / BD Requester:** Ahmadi Alfauzy Harahap
* **Target Operating Company (OpCo):** OQ (Ooredoo Qatar)
* **Target Commercial Launch Date:** 2027-01-15
* **Forecasted Production Peak TPS:** 25 TPS

## 2. API Portfolio Scope & Architecture
* **Standard Portfolio:** GSMA CAMARA Open Gateway
* **Target API Profile:** CAMARA Number Verification (v0.10)
* **Ingress Gateway Architecture:** Central OG Gateway Proxy -> OQ Local Endpoint
* **Use Case:** Silent mobile number verification during fintech wallet registration.

## 3. Security & Connectivity Parameters (Non-Sensitive Test Values)
* **Authentication Method:** OAuth 2.0 / OIDC (Authorization Code Flow)
* **Sandbox Callback URL:** `https://sandbox.example.com/oauth/callback`
* **SIEM Audit Logging:** Enabled (Masked MSISDN correlation ID)

## 4. Definition of Ready (M01 Sign-Off)
* [x] Commercial scope and target OpCo confirmed
* [x] Technical API profile mapped to CAMARA standard
* [x] Requester sign-off complete (ready for M02 ADLC pickup)
