# Product Intent

> **Status:** Initial baseline derived from the repository BRD; requester confirmation
> is still required. This is not yet a requester-approved intent.

## Problem

The BRD describes partner onboarding as slowed by unstructured commercial intake,
manual technical solution documents, inconsistent local integration patterns, and
fragmented approval and audit evidence. It reports a current onboarding duration of
60–90 calendar days.

## Users

- **Business Development requester:** submits commercial context and signs off on
  qualification.
- **Partner technical contact:** provides technical details and uses sandbox access.
- **Platform engineer / architect:** builds and reviews specifications and routing.
- **Security or compliance reviewer:** checks security controls and audit obligations.
- **Release approver:** reviews evidence and approves production merge.

These roles are taken from the BRD and have not yet been confirmed with a requester.

## Outcome

Enable a qualified partner API request to progress through intake, specification,
sandbox verification, evidence collection, and an approvable production merge using
a traceable six-stage workflow (M01–M06), while preserving human approval gates.

## Requirements with Values

| Requirement | Value or acceptance condition | Source/status |
|---|---|---|
| M01 qualification processing | Less than 2 minutes | BRD baseline; confirm |
| M02–M05 pipeline execution | Less than 4 hours after M01 sign-off | BRD baseline; confirm |
| Sandbox load | Sustain 150% of forecast peak TPS | BRD baseline; confirm |
| Gateway processing latency | P99 no more than 150 ms under the stated load | BRD baseline; confirm |
| First-pass qualification acceptance | At least 90% | BRD baseline; confirm |
| End-to-end onboarding | No more than 30 calendar days | BRD baseline; confirm |
| Gate audit compliance | 100% | BRD baseline; confirm |
| Stage defect recycle rate | Less than 5% | BRD baseline; confirm |
| Human approval gates | Requester sign-off at M01; release approver merge at M06 | BRD baseline; confirm |
| API portfolio | TMF654, TMF681, CAMARA Number Verification, SIM Swap, and OTP Validation | BRD baseline; confirm |
| Target OpCos | OQ, OKW, OT, OO, OA, OG, OGS, and Ooredoo Palestine | BRD baseline; confirm |

## Must Not Change

Not yet established with the requester. The BRD proposes human approval at M01 and M06,
an auditable pipeline, and no out-of-band production configuration changes; confirm
which are non-negotiable invariants.

## Out of Scope

The BRD excludes direct core-network hardware lifecycle management, non-standard
bilateral protocols, manual production hotfixes, and untracked production changes
that bypass the pipeline ledger. Confirm these boundaries with the requester.

## Success Measures

| Measure | Target | Source/status |
|---|---:|---|
| Intake-to-ticket cycle time | Less than 24 hours | BRD baseline; confirm |
| First-pass qualification acceptance | At least 90% | BRD baseline; confirm |
| M02-to-M05 lead time | Less than 4 hours | BRD baseline; confirm |
| End-to-end onboarding | No more than 30 days | BRD baseline; confirm |
| Gate audit compliance | 100% | BRD baseline; confirm |
| Stage defect recycle rate | Less than 5% | BRD baseline; confirm |

Measurement sources, baselines, and reporting periods are not specified in the BRD.

## Assumptions

- The BRD describes the intended product, but its targets and constraints still need
  requester confirmation.
- GitLab is named in the BRD for issues and merge requests; whether GitHub is the
  required implementation platform or GitLab remains part of the target architecture
  is unresolved.
- The listed API profiles and operating companies are candidate initial scope, not
  confirmed MVP scope.

## Open Questions

- Which user problem and outcome should be prioritized for the first release?
- Is the delivery platform GitHub, GitLab, or a configurable integration?
- Which OpCo and API profile should be the first end-to-end implementation?
- Which intake, identity, gateway, SIEM, sandbox, and append-only ledger technologies
  are required?
- Which requirements and BRD targets are mandatory, and which are aspirational?
- What baseline, measurement source, and reporting period define each success measure?
- What existing behaviors, interfaces, policies, or data must not change?
- What data retention, privacy, and classification rules apply?

This initial baseline is based on `Assets/BRD - Telecom Partner & API Integration Factory.docx`.
