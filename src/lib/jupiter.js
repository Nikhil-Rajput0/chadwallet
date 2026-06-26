import axios from 'axios';

const JUPITER_API = 'https://quote-api.jup.ag/v6';

export const SOL_MINT  = 'So11111111111111111111111111111111111111112';
export const USDC_MINT = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';

export async function getSwapQuote(inputMint, outputMint, amount, slippageBps = 50) {
  try {
    const res = await axios.get(`${JUPITER_API}/quote`, {
      params: {
        inputMint,
        outputMint,
        amount: Math.floor(amount),
        slippageBps,
        onlyDirectRoutes: false,
        asLegacyTransaction: false,
      },
    });
    return res.data;
  } catch (e) {
    console.error('Jupiter quote error:', e);
    return null;
  }
}

export async function buildSwapTransaction(quote, userPublicKey, priorityFeeLamports = 5000) {
  try {
    const res = await axios.post(`${JUPITER_API}/swap`, {
      quoteResponse: quote,
      userPublicKey,
      wrapAndUnwrapSol: true,
      computeUnitPriceMicroLamports: priorityFeeLamports,
      dynamicComputeUnitLimit: true,
    });
    return res.data.swapTransaction; // base64 encoded
  } catch (e) {
    console.error('Jupiter swap build error:', e);
    return null;
  }
}

export function formatPriceImpact(pct) {
  const val = typeof pct === 'string' ? parseFloat(pct) : pct;
  const pctVal = val < 1 ? val * 100 : val;
  const formatted = pctVal.toFixed(2) + '%';
  if (pctVal < 0.5) return { value: formatted, color: 'text-chad-green' };
  if (pctVal < 2)   return { value: formatted, color: 'text-yellow-400' };
  return { value: formatted, color: 'text-chad-red' };
}

export const TOKEN_DECIMALS = {
  [SOL_MINT]:  9,
  [USDC_MINT]: 6,
  'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263': 5,
  'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN':  6,
};

export function toRawAmount(uiAmount, decimals) {
  return Math.floor(uiAmount * Math.pow(10, decimals));
}

export function toUiAmount(rawAmount, decimals) {
  return Number(rawAmount) / Math.pow(10, decimals);
}
