const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const $=id=>document.getElementById(id);
const val=id=>Number($(id).value)||0;
const rows=a=>'<table>'+a.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')+'</table>';
// 2026년 기준 추정 요율 (변경 시 여기만 수정)
const RATE={pension:0.045,pensionCap:6370000,health:0.03545,care:0.1314,employ:0.009};
function incomeTax(annualGross,dependents){
  const g=annualGross;let ded;
  if(g<=5e6)ded=g*0.7;else if(g<=15e6)ded=3.5e6+(g-5e6)*0.4;
  else if(g<=45e6)ded=7.5e6+(g-15e6)*0.15;else if(g<=100e6)ded=12e6+(g-45e6)*0.05;
  else ded=14.75e6+(g-100e6)*0.02;
  ded=Math.min(ded,2e7);
  const base=Math.max(0,g-ded-1.5e6*dependents);
  const br=[[14e6,.06,0],[50e6,.15,1.26e6],[88e6,.24,5.76e6],[150e6,.35,15.44e6],[300e6,.38,19.94e6],[500e6,.40,25.94e6],[1e9,.42,35.94e6],[Infinity,.45,65.94e6]];
  let tax=0;for(const[l,r,d]of br){if(base<=l){tax=base*r-d;break}}
  let credit=tax<=1.3e6?tax*0.55:715000+(tax-1.3e6)*0.30;
  const cap=g<=33e6?740000:g<=70e6?Math.max(660000,740000-(g-33e6)*0.008):g<=120e6?Math.max(500000,660000-(g-70e6)*0.5):500000;
  credit=Math.min(credit,cap);
  return Math.max(0,tax-credit);
}
