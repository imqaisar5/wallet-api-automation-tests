# Wallet API Automation Tests

This repository contains API automation tests for the Wallet Transaction service,
focusing on POST /wallet/{walletId}/transaction.

## Tech Stack
- Node.js
- Jest
- Axios

## Setup Instructions
1. Install Node.js (v18 or above)
2. Clone the repository
3. Run: npm install

## Execute Tests
npm test

## Scope
- Wallet transaction processing
- Validation of request payloads
- Error handling and response verification

## Assumptions
- Authentication APIs work correctly and provide valid tokens
- Wallet exists unless explicitly stated otherwise
- API behaves according to the provided OpenAPI specification

## LLM Disclosure
This is created with assistance from GPT Family
and has been fully reviewed, validated, and refined by the Qaisar Khan.
