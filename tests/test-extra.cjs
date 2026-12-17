// Tambahan bukti opsional; tidak mengganti tes wajib pada modul.
const BASE='https://localhost:3543';
let ok=0,count=0;
async function send(method,path,token,body){
  const r=await fetch(BASE+path,{method,headers:{
    ...(token?{Authorization:`Bearer ${token}`}:{ }),
    ...(body!==undefined?{'Content-Type':'application/json'}:{})
  },...(body!==undefined?{body:JSON.stringify(body)}:{})});
  const text=await r.text();
  return {status:r.status,data:text?JSON.parse(text):null};
}
function test(name,actual,expected){count++;const pass=actual===expected;if(pass)ok++;console.log(`${pass?'PASS':'FAIL'} ${name}: ${actual} / ${expected}`);}
(async()=>{
  const admin=await send('POST','/auth/login',null,{username:'admin',password:process.env.ADMIN_PASSWORD});
  const token=admin.data?.data?.access_token;
  test('Login admin',admin.status,200);
  test('Validasi judul kosong',(await send('POST','/api/buku',token,{judul:' ',tersedia:true})).status,400);
  test('Validasi boolean',(await send('POST','/api/buku',token,{judul:'Contoh',tersedia:'true'})).status,400);
  test('Validasi field tambahan',(await send('POST','/api/buku',token,{judul:'Contoh',tersedia:true,id:99})).status,400);
  test('ID salah',(await send('GET','/api/buku/01',token)).status,400);
  test('ID tidak ditemukan',(await send('GET','/api/buku/9999',token)).status,404);
  test('GraphQL sintaks salah',(await send('POST','/graphql',token,{query:'query {'})).status,400);
  test('GraphQL query panjang',(await send('POST','/graphql',token,{query:' '.repeat(2001)})).status,400);
  const created=await send('POST','/api/buku',token,{judul:'Buku Integrasi Tambahan',tersedia:true});
  test('Admin REST tambah',created.status,201);
  const id=created.data?.data?.id;
  const gql=await send('POST','/graphql',token,{query:`{ detailBuku(id:"${id}") { judul } }`});
  test('GraphQL melihat hasil REST',gql.data?.data?.detailBuku?.judul,'Buku Integrasi Tambahan');
  test('Admin REST ubah',(await send('PUT',`/api/buku/${id}`,token,{judul:'Buku Telah Diubah',tersedia:false})).status,200);
  const list=await send('POST','/graphql',token,{query:'{buku(q:"Diubah"){judul tersedia}}'});
  test('GraphQL melihat hasil PUT',list.data?.data?.buku?.[0]?.tersedia,false);
  test('Admin REST hapus',(await send('DELETE',`/api/buku/${id}`,token)).status,204);
  test('Endpoint tidak ditemukan',(await send('GET','/tidak-ada')).status,404);
  console.log(`HASIL TAMBAHAN: ${ok}/${count} PASS`);
  if(ok!==count)process.exitCode=1;
})().catch(e=>{console.error('ERROR:',e.message);process.exitCode=1});
