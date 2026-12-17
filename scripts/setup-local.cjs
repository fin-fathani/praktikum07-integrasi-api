// Menyiapkan file rahasia lokal dan sertifikat HTTPS 7 hari. Tanpa tambahan paket.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const root = path.join(__dirname, '..');
const certs = path.join(root, 'certs');
fs.mkdirSync(certs, { recursive: true });
const envFile = path.join(root, '.env');
if (!fs.existsSync(envFile)) {
  const makePass = () => crypto.randomBytes(18).toString('hex');
  fs.writeFileSync(envFile,
    `ADMIN_PASSWORD=${makePass()}\nREADER_PASSWORD=${makePass()}\nPORT=3543\n`, { mode: 0o600 });
  console.log('[OK] File .env dibuat dengan dua password acak berbeda.');
} else {
  console.log('[OK] File .env sudah ada; tidak ditimpa.');
}
const certFile = path.join(certs, 'localhost.crt');
const keyFile = path.join(certs, 'localhost.key');
if (fs.existsSync(certFile) && fs.existsSync(keyFile)) {
  console.log('[OK] Sertifikat localhost sudah ada; tidak ditimpa.');
} else {
  // Utamakan perintah OpenSSL yang diwajibkan modul. Fallback Node murni bagi Windows tanpa OpenSSL.
  try {
    execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-sha256',
      '-days', '7', '-nodes', '-keyout', keyFile, '-out', certFile,
      '-subj', '/CN=localhost', '-addext', 'subjectAltName=DNS:localhost,IP:127.0.0.1'],
      { stdio: 'ignore' });
    console.log('[OK] Sertifikat HTTPS localhost dibuat dengan OpenSSL (7 hari).');
  } catch (err) {
    createNodeCertificate(certFile, keyFile);
    console.log('[OK] OpenSSL tidak ditemukan; sertifikat HTTPS lokal dibuat dengan Node.js (7 hari).');
  }
}
console.log('[AMAN] Jangan unggah .env, certs/localhost.key, atau token.');
console.log('[BERIKUTNYA] npm install, npm run docs, lalu npm start.');

// Fallback sertifikat X.509 v3 ditandatangani RSA-SHA256.
// Tidak digunakan untuk layanan publik dan tidak membentuk CA permanen.
function createNodeCertificate(certPath, privatePath) {
  const d = (tag, content) => {
    const b = Buffer.isBuffer(content) ? content : Buffer.from(content || []);
    if (b.length < 128) return Buffer.concat([Buffer.from([tag,b.length]),b]);
    let n=b.length, bytes=[];
    while(n>0){bytes.unshift(n&255);n>>=8;}
    return Buffer.concat([Buffer.from([tag,0x80|bytes.length,...bytes]),b]);
  };
  const join=(...x)=>Buffer.concat(x);
  const seq=(...x)=>d(0x30,join(...x));
  const set=(...x)=>d(0x31,join(...x));
  const oid=(s)=>{
    const a=s.split('.').map(Number);let bytes=[40*a[0]+a[1]];
    for(const n0 of a.slice(2)){
      let n=n0, v=[n&127];n>>=7;
      while(n){v.unshift((n&127)|128);n>>=7;}
      bytes.push(...v);
    }
    return d(0x06,Buffer.from(bytes));
  };
  const integer=(v)=>d(0x02,typeof v==='number'?Buffer.from([v]):v);
  const bool=(v)=>d(0x01,Buffer.from([v?0xff:0]));
  const octet=(x)=>d(0x04,x);
  const bit=(x,unused=0)=>d(0x03,join(Buffer.from([unused]),x));
  const name=seq(set(seq(oid('2.5.4.3'),d(0x0c,Buffer.from('localhost')))));
  const algo=seq(oid('1.2.840.113549.1.1.11'),d(0x05,[]));
  const validTime=t=>d(0x17,Buffer.from(
    String(t.getUTCFullYear()).slice(-2)+
    String(t.getUTCMonth()+1).padStart(2,'0')+
    String(t.getUTCDate()).padStart(2,'0')+
    String(t.getUTCHours()).padStart(2,'0')+
    String(t.getUTCMinutes()).padStart(2,'0')+
    String(t.getUTCSeconds()).padStart(2,'0')+'Z'));
  const now=new Date(Date.now()-60_000), end=new Date(Date.now()+7*864e5);
  const {publicKey,privateKey}=crypto.generateKeyPairSync('rsa',{modulusLength:2048,publicExponent:65537});
  const ext=(id,inner,critical=false)=>seq(oid(id),...(critical?[bool(true)]:[]),octet(inner));
  const san=ext('2.5.29.17',seq(d(0x82,Buffer.from('localhost')),d(0x87,Buffer.from([127,0,0,1]))));
  const constraints=ext('2.5.29.19',seq(bool(true)),true);
  const usage=ext('2.5.29.15',bit(Buffer.from([0xa4]),2),true);
  const eku=ext('2.5.29.37',seq(oid('1.3.6.1.5.5.7.3.1')));
  const serial=crypto.randomBytes(16);serial[0]&=0x7f;
  const tbs=seq(d(0xa0,integer(2)),integer(serial),algo,name,
    seq(validTime(now),validTime(end)),name,
    publicKey.export({type:'spki',format:'der'}),d(0xa3,seq(constraints,usage,eku,san)));
  const signature=crypto.sign('sha256',tbs,privateKey);
  const cert=seq(tbs,algo,bit(signature));
  const b64=cert.toString('base64').match(/.{1,64}/g).join('\n');
  fs.writeFileSync(certPath,`-----BEGIN CERTIFICATE-----\n${b64}\n-----END CERTIFICATE-----\n`,{mode:0o600});
  fs.writeFileSync(privatePath,privateKey.export({type:'pkcs8',format:'pem'}),{mode:0o600});
}
