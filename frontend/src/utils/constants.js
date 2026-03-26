/**
 * Centralized constants for the Stacks Clicker application.
 */

export const STACKS_NETWORK = import.meta.env.VITE_STACKS_NETWORK || 'mainnet';

/** @type {string} Smart contract deployer address */
export const DEPLOYER = 'SP5K2RHMSBH4PAP4PGX77MCVNK1ZEED07CWX9TJT';

/** @type {Object} Contract naming schema */
export const CONTRACTS = {
  CLICKER: 'clicker-v2p',
  TIPJAR: 'tipjar-v2p',
  QUICKPOLL: 'quickpoll-v2p',
};

/** @type {Object} External API and Explorer URLs */
export const CONFIG = {
  EXPLORER_URL: STACKS_NETWORK === 'mainnet' 
    ? 'https://explorer.hiro.so' 
    : 'https://explorer.hiro.so/?chain=testnet',
  API_URL: STACKS_NETWORK === 'mainnet'
    ? 'https://api.mainnet.hiro.so'
    : 'https://api.testnet.hiro.so',
  HIRO_AUTH_URL: 'https://auth.hiro.so',
};

export const HIRO_EXPLORER_TX_BASE = `${CONFIG.EXPLORER_URL}/txid/`;

export default {
  DEPLOYER,
  CONTRACTS,
  STACKS_NETWORK,
  CONFIG,
  HIRO_EXPLORER_TX_BASE,
};
