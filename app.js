const API_URL = 'https://script.google.com/macros/s/AKfycbzSK9rgOIVsxNe1drmJUGFPI_saNwmYB2kMgXV5EUEk0MoVNyYaZPNKSOa-sh1Omt8/exec';

const menu = [
  {c:'世界首創',n:'珍珠奶茶',v:[['冷飲 S',100],['冷飲 M',190],['熱飲 S',115],['熱飲 M',220]]},
  {c:'世界首創',n:'頂級烏瓦紅茶凍飲',v:[['冷飲 S',85],['冷飲 M',160],['熱飲 S',100],['熱飲 M',190]]},
  {c:'特別推薦',n:'翡翠百香綠茶',v:[['冷飲 S',120],['冷飲 M',230]]},
  {c:'夏限定',n:'四季春冰茶',v:[['冷飲 S',90],['冷飲 M',170]]},{c:'夏限定',n:'四季春紅柚蜜茶',v:[['冷飲 S',130],['冷飲 M',250]]},{c:'夏限定',n:'紅心芭樂檸檬綠茶',v:[['冷飲 S',135],['冷飲 M',260]]},
  {c:'茶加鮮奶',n:'紅茶拿鐵',v:[['冷飲 S',115],['冷飲 M',220],['熱飲 S',125],['熱飲 M',240]]},{c:'茶加鮮奶',n:'鐵觀音拿鐵',v:[['冷飲 S',115],['冷飲 M',220],['熱飲 S',125],['熱飲 M',240]]},{c:'茶加鮮奶',n:'黑糖琥珀珍珠拿鐵',v:[['冷飲 S',130],['冷飲 M',250]]},
  {c:'醇奶茶',n:'香醇奶茶',v:[['冷飲 S',95],['冷飲 M',180],['熱飲 S',110],['熱飲 M',210]]},{c:'醇奶茶',n:'胚芽奶茶',v:[['冷飲 S',100],['冷飲 M',190],['熱飲 S',115],['熱飲 M',220]]},{c:'醇奶茶',n:'茉香奶茶',v:[['冷飲 S',95],['冷飲 M',180],['熱飲 S',110],['熱飲 M',210]]},{c:'醇奶茶',n:'茉奶珍珠',v:[['冷飲 S',100],['冷飲 M',190],['熱飲 S',115],['熱飲 M',220]]},{c:'醇奶茶',n:'鐵觀音奶茶',v:[['冷飲 S',95],['冷飲 M',180],['熱飲 S',110],['熱飲 M',210]]},{c:'醇奶茶',n:'觀音珍珠奶茶',v:[['冷飲 S',100],['冷飲 M',190],['熱飲 S',115],['熱飲 M',220]]},
  {c:'純粹茶',n:'鐵觀音凍飲',v:[['冷飲 S',85],['冷飲 M',160]]},{c:'純粹茶',n:'翡翠綠茶凍飲',v:[['冷飲 S',90],['冷飲 M',170]]},
  {c:'調和茶',n:'珍珠紅茶',v:[['冷飲 S',90],['冷飲 M',170]]},{c:'調和茶',n:'珍珠翡翠綠茶',v:[['冷飲 S',90],['冷飲 M',170]]},{c:'調和茶',n:'冰梅凍飲',v:[['冷飲 S',95],['冷飲 M',180],['熱飲 S',110],['熱飲 M',210]]},{c:'調和茶',n:'蜂蜜翡翠綠茶',v:[['冷飲 S',95],['冷飲 M',180]]},{c:'調和茶',n:'翡翠檸檬綠茶',v:[['冷飲 S',110],['冷飲 M',210]]},
  {c:'無茶類',n:'檸檬蜜凍飲',v:[['冷飲 S',105],['冷飲 M',200]]},{c:'無茶類',n:'檸檬蘆薈凍飲',v:[['冷飲 S',110],['冷飲 M',210]]},{c:'無茶類',n:'蜂蜜拿鐵',v:[['冷飲 S',115],['冷飲 M',220],['熱飲 S',125],['熱飲 M',240]]},
  {c:'文人茶',n:'萬壽菊',v:[['壺',220]]},{c:'文人茶',n:'白毫萬壽菊',v:[['壺',220]]},{c:'文人茶',n:'金萱萬壽菊',v:[['壺',220]]},{c:'文人茶',n:'高山金萱',v:[['壺',220]]},{c:'文人茶',n:'高山焙火烏龍',v:[['壺',220]]},{c:'文人茶',n:'白毫烏龍',v:[['壺',220]]},{c:'文人茶',n:'文山包種茶',v:[['壺',220]]},
  {c:'佐茶點心',n:'三沾小麻吉',v:[['份',85]]},{c:'湯品',n:'當歸藥膳湯',v:[['份',180]]},{c:'湯品',n:'金萱剝皮辣椒湯',v:[['份',195]]},
  {c:'拼盤',n:'雙拼燒賣',v:[['份',195]]},{c:'拼盤',n:'招牌滷味豆干米血',v:[['份',195]]},{c:'拼盤',n:'烏龍豆干米血',v:[['份',195]]},
  {c:'蒸物',n:'金菇豆皮',v:[['份',105]]},{c:'蒸物',n:'珍珠燒賣',v:[['份',105]]},{c:'蒸物',n:'蝦仁燒賣',v:[['份',105]]},{c:'蒸物',n:'古早味蘿蔔糕（蒸）',v:[['份',110]]},
  {c:'炸物',n:'黃金花枝蝦排',v:[['份',175]]},{c:'炸物',n:'黃金煉乳饅頭',v:[['份',105]]},{c:'炸物',n:'黃金脆皮薯條',v:[['份',105]]},{c:'炸物',n:'金沙芋泥丸',v:[['份',110]]},{c:'炸物',n:'招牌蘿蔔糕（煎）',v:[['份',115]]},{c:'炸物',n:'黃金香酥雞',v:[['份',120]]},{c:'炸物',n:'經典炸雞翅',v:[['份',125]]},
  {c:'滷煮物',n:'茶香高麗菜',v:[['份',100]]},{c:'滷煮物',n:'古早味地瓜葉',v:[['份',100]]},{c:'滷煮物',n:'招牌米血',v:[['份',105]]},{c:'滷煮物',n:'烏龍米血',v:[['份',105]]},{c:'滷煮物',n:'招牌豆干',v:[['份',105]]},{c:'滷煮物',n:'烏龍豆干',v:[['份',105]]},{c:'滷煮物',n:'鮮肉紅油抄手',v:[['份',115]]},{c:'滷煮物',n:'茶香豪皇鳳爪',v:[['份',115]]},{c:'滷煮物',n:'胡麻拌豚五花',v:[['份',135]]},{c:'滷煮物',n:'椒麻拌豚五花',v:[['份',135]]},
  {c:'精選套餐',n:'醬燒黃燜雞套餐',v:[['套餐',390]]},{c:'精選套餐',n:'古早味虱目魚套餐',v:[['套餐',370]]},{c:'私房特餐',n:'私房肉排蓋飯',v:[['套餐',258]]},
  {c:'傳統飽食',n:'古早味蜜糖肉圓',v:[['份',115]]},{c:'傳統飽食',n:'手工麻香麵線',v:[['份',115]]},{c:'傳統飽食',n:'手工素雞絲麵',v:[['份',115]]},{c:'傳統飽食',n:'五香素麵',v:[['份',115]]},{c:'傳統飽食',n:'功夫麵',v:[['份',120]]},{c:'傳統飽食',n:'胡麻百燙擔擔麵',v:[['份',130]]},{c:'傳統飽食',n:'椒麻豆燙擔擔麵',v:[['份',130]]},{c:'傳統飽食',n:'麻油雞紅藜麥油飯',v:[['份',130]]},{c:'傳統飽食',n:'御品牛肉麵',v:[['份',265]]},{c:'傳統飽食',n:'酸菜白肉湯麵',v:[['份',310]]},{c:'加點',n:'滷蛋',v:[['顆',20]]}
];

let activeCategory = menu[0].c;
const $ = id => document.getElementById(id);
function categories(){return [...new Set(menu.map(x=>x.c))]}
function renderCategories(){const root=$('categories');if(!root)return;root.innerHTML=categories().map(c=>`<button type="button" class="chip ${c===activeCategory?'active':''}" data-category="${c}">${c}</button>`).join('');root.onclick=e=>{if(!e.target.dataset.category)return;activeCategory=e.target.dataset.category;renderCategories();renderItems()}}
function renderItems(){const root=$('items');if(!root)return;const list=menu.filter(x=>x.c===activeCategory);root.innerHTML=list.map((x,i)=>`<label class="item-option"><input type="radio" name="item" value="${x.n}" ${i===0?'checked':''}><span><b>${x.n}</b><small>NT$ ${Math.min(...x.v.map(v=>v[1]))} 起</small></span></label>`).join('');root.onchange=updateVariants;updateVariants()}
function chosen(){const el=document.querySelector('input[name="item"]:checked');return el&&menu.find(x=>x.n===el.value)}
function updateVariants(){const item=chosen(),select=$('variant');if(!item||!select)return;select.innerHTML=item.v.map(([label,price])=>`<option value="${label}" data-price="${price}">${label}｜NT$ ${price}</option>`).join('');updatePrice()}
function updatePrice(){const item=chosen(),opt=$('variant')?.selectedOptions[0],price=Number(opt?.dataset.price||0);if($('total'))$('total').textContent=price;if($('selectedSummary'))$('selectedSummary').innerHTML=item?`<b>${item.n}</b><br>${opt.value}`:'尚未選擇餐點'}
function localOrders(){try{return JSON.parse(localStorage.getItem('teaOrders')||'[]')}catch{return[]}}
function saveLocal(order){const all=localOrders();all.push(order);localStorage.setItem('teaOrders',JSON.stringify(all))}
async function submitOrder(e){e.preventDefault();const item=chosen(),opt=$('variant').selectedOptions[0];if(!item)return;const order={timestamp:new Date().toLocaleString('zh-TW',{hour12:false}),name:$('name').value.trim(),item:item.n,variant:opt.value,sugar:$('sugar').value,ice:$('ice').value,note:$('note').value.trim(),price:Number(opt.dataset.price)};const btn=$('submitBtn');btn.disabled=true;$('message').textContent='正在送出…';try{if(API_URL.startsWith('http')){await fetch(API_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(order)})}saveLocal(order);$('message').textContent='訂單已送出！';e.target.reset();activeCategory=menu[0].c;renderCategories();renderItems()}catch(err){$('message').textContent='送出失敗，請稍後再試。'}finally{btn.disabled=false}}
async function loadOrders(){const body=$('orderRows');if(!body)return;let orders=[];try{if(API_URL.startsWith('http')){const res=await fetch(API_URL);orders=await res.json()}else orders=localOrders()}catch{orders=localOrders()}const rows=Array.isArray(orders)?orders:orders.orders||[];$('updatedAt').textContent=`更新時間：${new Date().toLocaleString('zh-TW',{hour12:false})}`;$('grandTotal').textContent=rows.reduce((s,x)=>s+Number(x.price||0),0);body.innerHTML=rows.length?rows.slice().reverse().map(x=>`<tr><td>${x.timestamp||''}</td><td>${x.name||''}</td><td>${x.item||''}</td><td>${x.variant||''}</td><td>${x.sugar||''}／${x.ice||''}</td><td>${x.note||'—'}</td><td>NT$ ${x.price||0}</td></tr>`).join(''):'<tr><td colspan="7" class="empty">目前還沒有訂單</td></tr>'}
if($('orderForm')){renderCategories();renderItems();$('variant').onchange=updatePrice;$('orderForm').onsubmit=submitOrder}else loadOrders();
