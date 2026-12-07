# Technical Solution Document (TSD) — Stage M03 Artifact

## 1. Document Control & Traceability
| Attribute | Value |
| :--- | :--- |
| **Source Intake Issue** | #7 — NoorPay Banking — CAMARA Number Verification (OT) |
| **Integration Branch** | `adlc/7-noorpay-banking-camara-number-verification-ot` |
| **Partner Legal Name** | NoorPay Digital Banking S.A. (Sandbox Test) |
| **Target OpCo** | OT (Ooredoo Tunisia) |
| **BD Requester** | Ahmadi Alfauzy Harahap |
| **Target Launch Date** | 2027-03-01 |
| **Generated Timestamp** | 2026-12-07T08:55:06.662Z |

## 2. Solution Architecture & Routing Topology
* **API Standard Portfolio:** GSMA CAMARA Open Gateway
* **Target API Profile:** CAMARA Number Verification (v0.10)
* **Gateway Routing Topology:** Central OG Gateway Proxy -> OT Local Endpoint
* **Business Use Case:** Real-time subscriber number verification for mobile banking step-up authentication.
* **Traffic & Capacity Profile:** Provisioned for **60 TPS** sustained peak throughput (load-tested to 150% burst threshold at P99 <= 150ms).

### Sequence Flow (Sandbox & Production)
1. Partner client initiates OAuth 2.0 / OIDC handshake via the Central OG Gateway Proxy.
2. Gateway enforces TLS 1.3, IP CIDR allowlisting, and spike-arrest rate limits calibrated to 60 TPS.
3. Request is routed to the OT (Ooredoo Tunisia) local adapter and validated against the network core.
4. Masked transaction telemetry (correlation ID, OpCo code, response status) is streamed to the Group SIEM.

## 3. Security, Identity & Compliance Controls
* **Authentication & Authorization:** OAuth 2.0 / OIDC (Authorization Code Flow)
* **Registered Callback URI:** `https://sandbox.noorpay.example.com/oauth/callback`
* **SIEM Audit Logging:** Enabled (Masked MSISDN correlation ID)
* **Data Privacy:** MSISDN / subscriber identifiers hashed/masked in gateway access logs.

## 4. Stage M03 Exit Checklist (Definition of Ready for M04 Plan & Review)
- [x] TSD skeleton synthesized from qualified `adlc/7/intent.md`
- [x] OpenAPI 3.1 contract profile generated (`adlc/7/openapi.yaml`)
- [ ] Platform Architect peer review completed (Stage M04)
- [ ] Sandbox credentials and mock routes provisioned (Stage M05)
