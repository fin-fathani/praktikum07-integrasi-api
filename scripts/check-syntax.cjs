const {execFileSync} = require('node:child_process');
const files = [
  'src/errors.cjs','src/books.cjs','src/auth.cjs','src/graphql.cjs',
  'app.cjs','server.cjs','public/app.js','scripts/setup-local.cjs',
  'scripts/generate-openapi.cjs','scripts/check-syntax.cjs',
  'tests/test-api.cjs','tests/test-extra.cjs'
];
let failed=false;
for (const file of files) {
  try {
    execFileSync(process.execPath,['--check',file],{stdio:'pipe'});
    console.log(`PASS sintaks ${file}`);
  } catch (err) {
    failed=true;
    console.log(`FAIL sintaks ${file}`);
    process.stderr.write(err.stderr || '');
  }
}
console.log(`HASIL: ${failed?'ADA KESALAHAN':'SEMUA FILE VALID'} (${files.length} file)`);
if (failed) process.exitCode=1;
