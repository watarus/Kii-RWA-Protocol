# Integration Tests for T-REX Protocol

This directory contains integration tests for the T-REX (Token for Regulated EXchanges) protocol implementation on Kii-Chain using CosmWasm smart contracts.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Access to a Kii-Chain node (local or testnet)

## Installation

Install the required dependencies:

```bash
npm install
```

## Configuration

Create a `.env` file in the integration-tests directory with the following variables:

```env
# Network configuration
RPC_ENDPOINT=http://localhost:26657
CHAIN_ID=kii-local

# Test wallet mnemonic (DO NOT use in production)
MNEMONIC="your test wallet mnemonic here"

# Optional: Gas configuration
GAS_PRICE=0.025ukii
GAS_LIMIT=auto
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run specific test file
```bash
npm test tests/cw3643-full-test.js
```

### Run tests with detailed output
```bash
npm test -- --reporter spec
```

## Test Structure

The integration tests are organized as follows:

- `tests/cw3643-full-test.js` - Full end-to-end test of the T-REX protocol
- `tests/utils.js` - Utility functions for test setup and common operations

## Test Scenarios

The integration tests cover the following scenarios:

1. **Contract Deployment**
   - Deploy all T-REX protocol contracts
   - Initialize contracts with proper configurations

2. **Identity Management**
   - Register user identities
   - Grant claim management permissions
   - Verify identity claims

3. **Compliance Testing**
   - Test country-based restrictions
   - Verify claim-based compliance
   - Test whitelist functionality

4. **Token Operations**
   - Token minting and burning
   - Transfer with compliance checks
   - Allowance management

5. **Role Management**
   - Test owner role permissions
   - Verify agent role functionality
   - Test trusted issuer operations

## Local Testing Setup

To run tests against a local Kii-Chain node:

1. Set up a local node:
```bash
cd ../
./integration-tests/setup_local.sh
```

2. Deploy contracts:
```bash
cd scripts/
python3 deploy.py
```

3. Run integration tests:
```bash
cd ../integration-tests/
npm test
```

## Testnet Testing

To run tests against Kii testnet:

1. Configure testnet endpoint in `.env`
2. Ensure you have test tokens in your wallet
3. Run the setup script:
```bash
./setup_sei.sh  # Adjust for Kii testnet if needed
```

## Writing New Tests

When adding new test cases:

1. Use the utility functions in `tests/utils.js` for common operations
2. Follow the existing test structure for consistency
3. Add descriptive test names and comments
4. Ensure proper cleanup after tests

Example test structure:
```javascript
describe('New Feature Test', () => {
  let client, contracts;
  
  before(async () => {
    // Setup test environment
    ({ client, contracts } = await setupTestEnvironment());
  });
  
  it('should perform expected behavior', async () => {
    // Test implementation
  });
  
  after(async () => {
    // Cleanup if needed
  });
});
```

## Troubleshooting

### Common Issues

1. **Connection Errors**: Ensure your RPC endpoint is accessible
2. **Gas Errors**: Adjust gas limits in `.env` file
3. **Permission Errors**: Verify wallet has sufficient balance and permissions
4. **Contract Not Found**: Ensure contracts are properly deployed before running tests

## Contributing

When contributing new tests:

1. Follow the existing code style
2. Add comprehensive test cases for new features
3. Update this README with new test scenarios
4. Ensure all tests pass before submitting PR

## License

See the main project LICENSE file for licensing information.