# Technical Solution Document (TSD) — Stage M03 Artifact

## 1. Document Control & Traceability
| Attribute | Value |
| :--- | :--- |
| **Source Intake Issue** | #5 — GulfPay Wallet — CAMARA Number Verification (OKW) |
| **Integration Branch** | `adlc/5-gulfpay-wallet-camara-number-verification-okw` |
| **Partner Legal Name** | GulfPay Financial Services K.S.C. (Sandbox Test) |
| **Target OpCo** | OKW (Ooredoo Kuwait) |
| **BD Requester** | Ahmadi Alfauzy Harahap |
| **Target Launch Date** | 2027-02-15 |
| **Generated Timestamp** | 2026-12-07T08:46:43.146Z |

## 2. Solution Architecture & Routing Topology
* **API Standard Portfolio:** GSMA CAMARA Open Gateway
* **Target API Profile:** CAMARA Number Verification (v0.10)
* **Gateway Routing Topology:** Central OG Gateway Proxy -> OKW Local Endpoint
* **Business Use Case:** Silent mobile number verification during cross-border remittance wallet onboarding.
* **Traffic & Capacity Profile:** Provisioned for **40 TPS** sustained peak throughput (load-tested to 150% burst threshold at P99 <= 150ms).

### Sequence Flow (Sandbox & Production)
1. Partner client initiates OAuth 2.0 / OIDC handshake via the Central OG Gateway Proxy.
2. Gateway enforces TLS 1.3, IP CIDR allowlisting, and spike-arrest rate limits calibrated to 40 TPS.
3. Request is routed to the OKW (Ooredoo Kuwait) local adapter and validated against the network core.
4. Masked transaction telemetry (correlation ID, OpCo code, response status) is streamed to the Group SIEM.

## 3. Security, Identity & Compliance Controls
* **Authentication & Authorization:** OAuth 2.0 / OIDC (Authorization Code Flow)
* **Registered Callback URI:** `https://sandbox.gulfpay.example.com/oauth/callback`
* **SIEM Audit Logging:** Enabled (Masked MSISDN correlation ID)
* **Data Privacy:** MSISDN / subscriber identifiers hashed/masked in gateway access logs.

## 4. Stage M03 Exit Checklist (Definition of Ready for M04 Plan & Review)
- [x] TSD skeleton synthesized from qualified `adlc/5/intent.md`
- [x] OpenAPI 3.1 contract profile generated (`adlc/5/openapi.yaml`)
- [ ] Platform Architect peer review completed (Stage M04)
- [ ] Sandbox credentials and mock routes provisioned (Stage M05)
