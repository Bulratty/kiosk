/* Запасные рисунки: показываются, если фото не загрузилось (нет интернета) */
const F='fill="currentColor" fill-opacity=".14"';
function hex(cx,cy,r){let d="";for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6;d+=(i?"L":"M")+(cx+r*Math.cos(a)).toFixed(1)+" "+(cy+r*Math.sin(a)).toFixed(1)}return d+"Z"}
function citrus(){let l="";for(let i=0;i<8;i++){const a=Math.PI/4*i;l+=`M74 64L${(74+27*Math.cos(a)).toFixed(1)} ${(64+27*Math.sin(a)).toFixed(1)}`}return l}
function leaves(){let o="";[[56,92,-1],[64,84,1],[72,76,-1],[80,66,1],[88,58,-1],[96,48,1],[104,40,-1],[112,30,1]].forEach(([x,y,s])=>{o+=`<ellipse cx="${x+s*9}" cy="${y-s*3}" rx="10" ry="5" transform="rotate(${s>0?-20:40} ${x+s*9} ${y-s*3})" ${F}/>`});return o}
const ART={
 barrel:`<path d="M54 32h52c6 22 6 54 0 76H54c-6-22-6-54 0-76z" ${F}/><path d="M50 52h60M49 72h62M50 92h60"/><path d="M68 24c-4-5 4-8 0-14M80 24c-4-5 4-8 0-14M92 24c-4-5 4-8 0-14"/>`,
 stones:`<ellipse cx="80" cy="100" rx="40" ry="10" ${F}/><ellipse cx="80" cy="80" rx="29" ry="9" ${F}/><ellipse cx="80" cy="62" rx="20" ry="8" ${F}/><ellipse cx="80" cy="47" rx="12" ry="6" ${F}/><path d="M74 34c-3-5 3-7 0-12M86 34c-3-5 3-7 0-12"/>`,
 choco:`<path d="M38 42h52v54H46l-8-8z" ${F}/><path d="M38 60h52M38 78h52M56 42v54M73 42v54"/><ellipse cx="114" cy="66" rx="13" ry="22" transform="rotate(20 114 66)" ${F}/><path d="M106 46c10 12 10 28 2 40"/>`,
 citrus:`<circle cx="74" cy="64" r="34" ${F}/><circle cx="74" cy="64" r="28"/><path d="${citrus()}"/><path d="M104 32c6-12 18-14 24-10c-6 10-16 14-24 10z" ${F}/>`,
 herbs:`<path d="M62 56c-16 26-10 46 4 50h28c14-4 20-24 4-50z" ${F}/><path d="M60 56h40M74 56c-4-6 2-10 6-4c4-6 10-2 6 4"/><path d="M80 50C80 36 88 26 100 18"/><path d="M90 32c8-8 16-6 18 0c-8 6-14 6-18 0zM84 40c-8-8-16-6-18 0c8 6 14 6 18 0z" ${F}/>`,
 wave:`<path d="M20 62q15-12 30 0t30 0t30 0t30 0M20 80q15-12 30 0t30 0t30 0t30 0M20 98q15-12 30 0t30 0t30 0t30 0"/><circle cx="112" cy="40" r="5" ${F}/><circle cx="124" cy="28" r="3"/><circle cx="102" cy="26" r="2.5"/>`,
 lotus:`<path d="M80 38c-12 16-12 40 0 58c12-18 12-42 0-58z" ${F}/><path d="M80 96c-24-4-36-24-34-44c16 4 30 22 34 44zM80 96c24-4 36-24 34-44c-16 4-30 22-34 44z" ${F}/><path d="M80 96c-30 4-50-8-58-24c18-4 40 4 58 24zM80 96c30 4 50-8 58-24c-18-4-40 4-58 24z"/><path d="M40 106h80"/>`,
 honey:`<path d="${hex(62,50,16)}" ${F}/><path d="${hex(90,50,16)}"/><path d="${hex(76,74,16)}" ${F}/><path d="${hex(48,74,16)}"/><path d="M114 70c-8 12-8 20 0 24c8-4 8-12 0-24z" ${F}/>`,
 palm:`<circle cx="120" cy="30" r="10" ${F}/><path d="M70 110c4-30 8-50 4-70"/><path d="M74 40c-16-10-34-6-42 6c14-2 30-2 42-6zM74 40c-10-16-26-20-36-14c12 4 26 10 36 14zM74 40c16-12 34-8 42 4c-14-2-30-2-42-4zM74 40c4 14-2 28-14 36c2-12 6-26 14-36z" ${F}/><path d="M24 112q14-8 28 0t28 0t28 0t28 0"/>`,
 pyramid:`<path d="M34 100L76 34l42 66z" ${F}/><path d="M76 34l12 66M22 100h116"/><circle cx="122" cy="34" r="10"/><path d="M122 18v-6M138 34h6M133 23l4-4"/>`,
 shell:`<path d="M80 100C50 96 36 72 44 52C56 30 104 30 116 52C124 72 110 96 80 100z" ${F}/><path d="M80 100L50 58M80 100L60 44M80 100L72 38M80 100L88 38M80 100L100 44M80 100L110 58"/><path d="M70 100h20v8H70z"/>`,
 rose:`<path d="M80 60c6-4 12 2 8 8c-6 8-18 2-16-8c2-12 20-16 28-4c8 14-6 30-22 28c-18-2-26-22-16-38" /><circle cx="80" cy="64" r="24" ${F} stroke="none"/><path d="M80 88v24"/><path d="M80 100c-8-8-18-6-20 0c8 6 16 6 20 0zM80 96c8-8 18-6 20 0c-8 6-16 6-20 0z" ${F}/>`,
 candles:`<rect x="54" y="58" width="18" height="50" rx="2" ${F}/><rect x="88" y="46" width="18" height="62" rx="2" ${F}/><path d="M63 50c-7-8 0-14 0-20c5 7 8 13 0 20zM97 38c-7-8 0-14 0-20c5 7 8 13 0 20z" ${F}/><path d="M40 108h80"/><path d="M80 34c-3-4-9-2-8 3c1 4 8 8 8 8s7-4 8-8c1-5-5-7-8-3z" ${F}/>`,
 leaf:`<path d="M48 104C72 82 94 54 118 22"/>${leaves()}`
};
const THEME_BY_NAME={"Sweet Арома":"leaf","Тайна Клеопатры":"pyramid","Фруктовый рай":"citrus","Баунти":"choco","Русалочка":"wave","Афродита":"shell","Шоколадный каприз":"choco","Гармония души":"lotus","Стоун курорт":"stones","Сластёна":"honey","Нежность манго":"palm","Любимой маме":"rose","Тонус":"barrel","Аполлон":"barrel","SPA-курорт":"stones","Сила трав":"herbs","Ключ здоровья":"leaf","Фараон":"pyramid","Райское наслаждение":"choco","Тишина леса":"herbs","Тай рай":"lotus","Ты и я":"candles","Идеальная пара":"candles","SPA-девичник":"rose","Симфония любви":"candles","Романтическое свидание":"rose","Курорт для двоих":"stones","Сказка для двоих":"citrus","Всё включено":"shell","Гавайское побережье":"palm","Тай SPA":"lotus","Сан Мишель":"leaf"};
function themeFor(p){
  if(p.theme&&ART[p.theme]) return p.theme; if(THEME_BY_NAME[p.name]) return THEME_BY_NAME[p.name];
  const t=(p.name+" "+p.steps.join(" ")).toLowerCase();
  const rules=[["шоколад","choco"],["камн","stones"],["апельсин","citrus"],["фрукт","citrus"],["трав","herbs"],["водоросл","wave"],["тай","lotus"],["мёд","honey"],["мед","honey"],["манго","palm"],["египет","pyramid"]];
  for(const [k,v] of rules) if(t.includes(k)) return v;
  return p.cat==="two"?"candles":"leaf";
}
const svg=k=>`<svg viewBox="0 0 160 120" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ART[k]}</svg>`;
