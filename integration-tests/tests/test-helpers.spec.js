const { expect } = require('chai');
const { 
  TestHelper,
  createTestWallets,
  setupTestEnvironment,
  TestAssert
} = require('./test-helpers');

describe('Test Helpers Validation', () => {
  
  describe('TestAssert', () => {
    it('should properly handle assertions', () => {
      // Test equal
      TestAssert.equal(1, 1, "Numbers should be equal");
      
      // Test notEqual
      TestAssert.notEqual(1, 2, "Numbers should not be equal");
      
      // Test isTrue
      TestAssert.isTrue(true, "Should be true");
      
      // Test isFalse
      TestAssert.isFalse(false, "Should be false");
    });
    
    it('should throw on failed assertions', () => {
      expect(() => TestAssert.equal(1, 2)).to.throw();
      expect(() => TestAssert.notEqual(1, 1)).to.throw();
      expect(() => TestAssert.isTrue(false)).to.throw();
      expect(() => TestAssert.isFalse(true)).to.throw();
    });
    
    it('should handle async rejections', async () => {
      const failingAsync = async () => {
        throw new Error('Expected failure');
      };
      
      await TestAssert.rejects(failingAsync, 'Expected failure');
      
      const passingAsync = async () => {
        return 'success';
      };
      
      let didThrow = false;
      try {
        await TestAssert.rejects(passingAsync);
      } catch (error) {
        didThrow = true;
        expect(error.message).to.include('Expected function to reject');
      }
      expect(didThrow).to.be.true;
    });
  });
  
  describe('TestHelper Class', () => {
    it('should manage contracts correctly', () => {
      const mockClient = {};
      const mockAddress = 'sei1abc...';
      const helper = new TestHelper(mockClient, mockAddress);
      
      // Add contract
      helper.addContract('test_contract', 'sei1contract...', 123);
      
      // Get contract
      const contractAddr = helper.getContract('test_contract');
      expect(contractAddr).to.equal('sei1contract...');
      
      // Should throw for non-existent contract
      expect(() => helper.getContract('non_existent')).to.throw('Contract non_existent not found');
    });
    
    it('should store multiple contracts', () => {
      const helper = new TestHelper({}, 'sei1abc...');
      
      helper.addContract('contract1', 'addr1', 1);
      helper.addContract('contract2', 'addr2', 2);
      helper.addContract('contract3', 'addr3', 3);
      
      expect(helper.getContract('contract1')).to.equal('addr1');
      expect(helper.getContract('contract2')).to.equal('addr2');
      expect(helper.getContract('contract3')).to.equal('addr3');
    });
  });
  
  describe('Wallet Creation', () => {
    it('should create test wallets', async () => {
      const wallets = await createTestWallets(2, 'sei');
      
      expect(wallets).to.have.lengthOf(2);
      expect(wallets[0]).to.have.property('wallet');
      expect(wallets[0]).to.have.property('account');
      expect(wallets[0].account.address).to.match(/^sei1/);
      expect(wallets[1].account.address).to.match(/^sei1/);
    });
  });
  
  describe('Environment Setup', () => {
    it('should create environment with default config', async () => {
      // Use skipConnection to avoid actual RPC connection in unit tests
      const env = await setupTestEnvironment({ skipConnection: true });
      
      expect(env).to.have.property('client');
      expect(env).to.have.property('account');
      expect(env).to.have.property('wallet');
      expect(env).to.have.property('helper');
      expect(env).to.have.property('config');
      
      expect(env.helper).to.be.instanceOf(TestHelper);
      expect(env.config.prefix).to.equal('sei');
    });
    
    it('should accept custom config', async () => {
      const customConfig = {
        prefix: 'cosmos',
        gasPrice: '0.025uatom',
        skipConnection: true  // Skip actual connection
      };
      
      const env = await setupTestEnvironment(customConfig);
      expect(env.config.prefix).to.equal('cosmos');
      expect(env.config.gasPrice).to.equal('0.025uatom');
    });
    
    it('should handle connection failures gracefully', async () => {
      // This will try to connect but fall back to mock client
      const env = await setupTestEnvironment({ 
        rpcEndpoint: 'http://invalid:99999/',
        skipConnection: false 
      });
      
      expect(env.client).to.exist;
      expect(env.helper).to.be.instanceOf(TestHelper);
      
      // Mock client should still work
      const height = await env.client.getHeight();
      expect(height).to.equal(1);
    });
  });
});