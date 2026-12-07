// Round-trip test for the file readers and writers (the code between //CORE-START and //CORE-END in index.html).
// Builds the sample design, writes DST, EXP and PES, reads each back and checks stitch counts and size match.
// Run: node tools/test.cjs
const fs = require('fs');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const core = html.split('//CORE-START')[1].split('//CORE-END')[0];
const api = new Function(core + ';return{sample,fromBlocks,toBlocks,writeDST,writeEXP,writePES,readDST,readEXP,readPES,stats,bbox}')();
const d = api.toBlocks(api.fromBlocks(api.sample()).parts);
const want = api.stats(d).st, b0 = api.bbox(d);
const size = b => `${Math.round(b.x1 - b.x0)}x${Math.round(b.y1 - b.y0)}`;
let fail = 0;
const check = (name, back) => {
  const st = api.stats(back).st, ok = Math.abs(st - want) <= back.blocks.length && size(api.bbox(back)) === size(b0);
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${st} stitches (want ~${want}), size ${size(api.bbox(back))} (want ${size(b0)})`);
  if (!ok) fail++;
};
check('DST', api.readDST(api.writeDST(d, 'test').buffer));
check('EXP', api.readEXP(api.writeEXP(d).buffer));
check('PES', api.readPES(api.writePES(d, 'test', 0).bytes.buffer));
process.exit(fail ? 1 : 0);
