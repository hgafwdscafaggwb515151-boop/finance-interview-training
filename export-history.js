'use strict';
const exportButton=document.createElement('button');
exportButton.textContent='导出旧版训练记录';
exportButton.className='link';
exportButton.onclick=()=>{
  let data;
  try { data=JSON.parse(localStorage.getItem('financeInterviewHistory')||'[]'); }
  catch { alert('旧记录无法读取，请勿清除浏览器数据。'); return; }
  if(!Array.isArray(data)||!data.length){alert('当前网址下没有旧版训练记录。');return;}
  const blob=new Blob([JSON.stringify({format:'finance-interview-history-v1',records:data},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='财务面试旧版记录.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
document.querySelector('#welcome .hero>div').append(exportButton);
