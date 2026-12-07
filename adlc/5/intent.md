## 1. Commercial & Partner Metadata

* **Partner Legal Name:** GulfPay Financial Services K.S.C. (Sandbox Test)
* **Commercial Lead / BD Requester:** Ahmadi Alfauzy Harahap
* **Target Operating Company (OpCo):** OKW (Ooredoo Kuwait)
* **Target Commercial Launch Date:** 2027-02-15
* **Forecasted Production Peak TPS:** 40 TPS

## 2. API Portfolio Scope & Architecture

* **Standard Portfolio:** GSMA CAMARA Open Gateway
* **Target API Profile:** CAMARA Number Verification (v0.10)
* **Ingress Gateway Architecture:** Central OG Gateway Proxy -> OKW Local Endpoint
* **Use Case:** Silent mobile number verification during cross-border remittance wallet onboarding.

## 3. Security & Connectivity Parameters (Non-Sensitive Test Values)

* **Authentication Method:** OAuth 2.0 / OIDC (Authorization Code Flow)
* **Sandbox Callback URL:** `https://sandbox.gulfpay.example.com/oauth/callback`
* **SIEM Audit Logging:** Enabled (Masked MSISDN correlation ID)

## 4. Definition of Ready (M01 Sign-Off)

- [x] Commercial scope and target OpCo confirmed
- [x] Technical API profile mapped to CAMARA standard
- [x] Non-production callback URL and TPS forecast provided