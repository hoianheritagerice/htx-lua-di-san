const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),test=require('node:test');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
function mapContext(search='?dong=VH1'){
  const els=Object.fromEntries(['selDong','selVu','svgwrap','trangthai'].map(k=>[k,{style:{},innerHTML:'',value:'',options:[{value:'HT26'},{value:'DX27'}],classList:{add(){},remove(){}}}]));
  els.selDong.value='VH1';els.selVu.value='HT26';
  const ctx=vm.createContext({$:k=>els[k],location:{hash:'',search},URLSearchParams,console:{log(){},warn(){},error(){}},escHtml:s=>String(s),document:{querySelectorAll:()=>[],querySelector:()=>null,getElementById:k=>els[k]},window:{addEventListener(){}},localStorage:{getItem:()=>null},phienHienTai:()=>null,requestAnimationFrame(){}});
  const map=read('js/ban-do.js');
  vm.runInContext(['js/tl1-ban-do.js','js/ctdm-dx27-ban-do.js','js/vh1-ban-do.js','js/tl2-ban-do.js'].map(read).join('\n')+'\n'+map.slice(0,map.indexOf('/* ---------- khởi động ---------- */')),ctx);
  return {ctx,els};
}
test('VH1 renders only plot A1 and keeps terrain out of cultivated area',()=>{
  const {ctx,els}=mapContext();
  vm.runInContext('MAP_DATA=ALL_FIELDS.VH1;veBanDo()',ctx);
  assert.equal(vm.runInContext('MAP_DATA.plots.map(maThuaNotion).join(",")',ctx),'A1');
  assert.equal(vm.runInContext('MAP_DATA.plots.reduce((s,p)=>s+Number(p.area),0)',ctx),4650);
  assert.equal(vm.runInContext('new Set(MAP_DATA.plots.map(p=>p.farmer)).size',ctx),1);
  assert.equal((els.svgwrap.innerHTML.match(/onclick="chonThua/g)||[]).length,1);
  assert.equal((els.svgwrap.innerHTML.match(/class="nhan-dia-hinh"/g)||[]).length,3);
  assert.match(els.svgwrap.innerHTML,/MƯƠNG TIÊU/);assert.match(els.svgwrap.innerHTML,/BỜ CÁCH LY/);
  assert.equal(vm.runInContext('ALL_FIELDS.CTDM.plots.length',ctx),20);
  assert.equal(vm.runInContext('CTDM_DX27_MAP.plots.length',ctx),32);
  assert.equal(vm.runInContext('ALL_FIELDS.TL1.plots.length',ctx),12);
});
test('VH1 defaults to its first season; explicit history and later server defaults win',()=>{
  const {ctx,els}=mapContext();
  assert.equal(vm.runInContext('apDungVuTheoDongMap()',ctx),true);
  assert.equal(els.selVu.value,'DX27');
  vm.runInContext('VU_THEO_DONG_MAP.VH1="HT26"',ctx);
  assert.equal(vm.runInContext('apDungVuTheoDongMap()',ctx),true);
  assert.equal(els.selVu.value,'HT26');
  const explicit=mapContext('?dong=VH1&vu=HT26');
  assert.equal(vm.runInContext('apDungVuTheoDongMap()',explicit.ctx),false);
  assert.equal(explicit.els.selVu.value,'HT26');
});
test('VH1 is reachable from field tabs and detail pages and included once in totals',()=>{
  const ctx=vm.createContext({});
  vm.runInContext(read('js/canh-dong-so-chot.js')+'\n'+read('js/canh-dong-config.js'),ctx);
  assert.equal(vm.runInContext('CAU_HINH_CANH_DONG.dong.VH1.slug',ctx),'vuon-hoc-1');
  assert.equal(vm.runInContext('tongSoChotCanhDong().soDong',ctx),6);
  assert.equal(vm.runInContext('tongSoChotCanhDong().soThua',ctx),108);
  assert.equal(vm.runInContext('tongSoChotCanhDong().soHo',ctx),78);
  assert.equal(vm.runInContext('tongSoChotCanhDong().dienTich',ctx),94163.1);
  assert.match(read('canh-dong.html'),/data-dong="VH1"/);
  assert.match(read('ban-do.html'),/value="VH1"/);
  assert.match(read('chi-tiet.html'),/'vuon-hoc-1':'VH1'/);
  for(const p of ['index.html','ve-chung-toi.html'])assert.match(read(p),/ma=vuon-hoc-1/);
});
