import http from 'node:http';
import { Keypair, Horizon, TransactionBuilder, Networks, Operation, Asset, Memo } from '@stellar/stellar-sdk';
const server = new Horizon.Server('https://horizon-testnet.stellar.org');
const invoices = new Map();
let merchant;
async function ensureMerchant(){ if(merchant) return merchant;
  merchant = Keypair.random();
  await fetch(`https://friendbot.stellar.org/?addr=${merchant.publicKey()}`);
  return merchant; }
const brief = {asset:'XAUUSD',bias:'neutral-cautious',note:'Sample rules-generated brief unlocked by Stellar testnet micropayment (x402-style agent payment).',levels:{support:3740,resistance:3795}};
http.createServer(async(req,res)=>{
  const send=(c,o)=>{res.writeHead(c,{'content-type':'application/json','access-control-allow-origin':'*'});res.end(JSON.stringify(o))};
  try{
    if(req.url==='/api/health') return send(200,{ok:true,network:'stellar-testnet'});
    if(req.url==='/api/invoice'&&req.method==='POST'){ const m=await ensureMerchant();
      const id=Math.random().toString(36).slice(2,10);
      const inv={id,amount:'1',asset:'XLM',destination:m.publicKey(),memo:id,status:'pending'};
      invoices.set(id,inv); return send(200,inv); }
    if(req.url.startsWith('/api/pay-demo/')){ const id=req.url.split('/')[3]; const inv=invoices.get(id);
      if(!inv) return send(404,{error:'no invoice'});
      const payer=Keypair.random();
      await fetch(`https://friendbot.stellar.org/?addr=${payer.publicKey()}`);
      const acct=await server.loadAccount(payer.publicKey());
      const tx=new TransactionBuilder(acct,{fee:'100',networkPassphrase:Networks.TESTNET})
        .addOperation(Operation.payment({destination:inv.destination,asset:Asset.native(),amount:inv.amount}))
        .addMemo(Memo.text(id)).setTimeout(60).build();
      tx.sign(payer); const r=await server.submitTransaction(tx);
      inv.status='paid'; inv.tx=r.hash; inv.payer=payer.publicKey();
      return send(200,{...inv,brief,explorer:`https://stellar.expert/explorer/testnet/tx/${r.hash}`}); }
    if(req.url.startsWith('/api/invoice/')){ const inv=invoices.get(req.url.split('/')[3]);
      return inv?send(200,inv):send(404,{error:'no invoice'}); }
    res.writeHead(200,{'content-type':'text/html'}); res.end(`<!doctype html><title>OrbitPay Agent</title>
<body style="font-family:system-ui;background:#0b1020;color:#e8ecff;padding:40px;max-width:760px;margin:auto">
<h1>🛰️ OrbitPay Agent</h1><p>AI agents pay per API call in XLM on Stellar testnet — x402-style micropayments, memo-bound invoices, on-chain receipts. Built for Stellar Hacks: Full Orbit (agent payments track).</p>
<button onclick="go()" style="padding:12px 20px;font-size:16px">Buy XAUUSD brief — 1 XLM (testnet)</button><pre id=o></pre>
<script>async function go(){o.textContent='creating invoice…';
let inv=await(await fetch('/api/invoice',{method:'POST'})).json();o.textContent=JSON.stringify(inv,null,2)+'\\npaying via demo agent wallet…';
let r=await(await fetch('/api/pay-demo/'+inv.id,{method:'POST'})).json();o.textContent=JSON.stringify(r,null,2)}</script></body>`);
  }catch(e){ send(500,{error:String(e.message||e)}) }
}).listen(process.env.PORT||8791,()=>console.log('OrbitPay on',process.env.PORT||8791));
