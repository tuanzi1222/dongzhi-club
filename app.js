const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let game="王者荣耀", project=null, method="微信", receipt=null, orderNo="";
const projects=[
 {name:"标准陪玩",desc:"轻松上分 · 默契配合",price:38.88,duration:"1 小时"},
 {name:"欢乐开黑",desc:"气氛陪伴 · 一起游戏",price:58.88,duration:"1 小时"},
 {name:"进阶陪练",desc:"技巧交流 · 认真陪练",price:68.88,duration:"1 小时"}
];
function toast(t){let el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function showPage(id,nav=true){$$(".page").forEach(p=>p.classList.toggle("active",p.id===id));if(nav){$$(".nav").forEach(n=>n.classList.toggle("active",n.dataset.page===id));}else{$$(".nav").forEach(n=>n.classList.remove("active"));}}
function renderProjects(){ $("#projectList").innerHTML=projects.map((p,i)=>`<div class="project"><div><b>${p.name}</b><small>${p.desc} · ${p.duration}</small></div><div><span class="price">¥${p.price.toFixed(2)}</span><button data-project="${i}">选择</button></div></div>`).join("");}
renderProjects();
$$(".game-card").forEach(b=>b.addEventListener("click",()=>{$$(".game-card").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");game=b.dataset.game;toast("已选择"+game);}));
$("#projectList").addEventListener("click",e=>{let b=e.target.closest("[data-project]");if(!b)return;project=projects[+b.dataset.project];$("#chosenGame").textContent=game;$("#chosenProject").textContent=project.name;$("#chosenDuration").textContent=project.duration;$("#chosenExtras").textContent="无";$("#chosenPrice").textContent="¥"+project.price.toFixed(2);showPage("checkout",false);});
$("#goPayment").onclick=()=>{if(!$("#agreeOrder").checked){toast("请先确认订单内容");return;}orderNo="DZ"+Date.now().toString().slice(-10);$("#orderNo").textContent=orderNo;$("#adminOrderNo").textContent=orderNo;$("#payAmount").textContent="¥"+project.price.toFixed(2);showPage("payment",false);};
$("#backProjects").onclick=()=>showPage("home");$("#backCheckout").onclick=()=>showPage("checkout",false);
$$(".pay-method").forEach(b=>b.onclick=()=>{$$(".pay-method").forEach(x=>x.classList.remove("active"));b.classList.add("active");method=b.dataset.method;$("#qrLabel").textContent=method+"收款二维码";});
$("#receiptInput").onchange=e=>{let f=e.target.files[0];if(!f)return;if(!f.type.startsWith("image/")){toast("请上传图片格式的付款截图");return;}receipt=f;let url=URL.createObjectURL(f);$("#receiptPreview").innerHTML=`<img alt="付款截图预览" src="${url}">`;$("#receiptPreview").classList.remove("hidden");$("#submitReceipt").disabled=false;};
$("#submitReceipt").onclick=()=>{if(!receipt){toast("请先上传付款截图");return;}showPage("aiResult",false);runDemoChecks();};
function runDemoChecks(){let names=["付款成功页面识别","截图完整性检查","疑似篡改痕迹检查","重复凭证检查","订单金额与渠道匹配","综合风险判断"];$("#checks").innerHTML=names.map(n=>`<div class="check-item"><span>${n}</span><b class="ok">演示检查通过</b></div>`).join("");$("#aiSummary").textContent="截图已提交，以下为前端演示结果。";$("#riskTitle").textContent="演示：低风险 · 初审放行";$("#riskText").textContent="当前原型不会真实识别图片或验证到账。正式版需由服务器执行 OCR、图像分析、交易号去重和风险策略。低风险初审通过后可继续选陪玩，管理端事后复核。";}
$("#continueOrder").onclick=()=>{toast("演示：订单已进入陪玩报名");showPage("companions");};
$("#retryUpload").onclick=()=>showPage("payment",false);
$("#roleBtn").onclick=()=>{let choice=prompt("输入 1 老板端 / 2 管理端");if(choice==="2"){showPage("admin",false);$("#roleBtn").textContent="管理端⌄";}else if(choice==="1"){showPage("home");$("#roleBtn").textContent="老板端⌄";}};
$("#markOk").onclick=()=>{$("#adminFeedback").textContent="已标记为复核正常（演示操作）。";toast("已记录复核结果");};
$("#sendBack").onclick=()=>{$("#adminFeedback").textContent="已标记异常打回（演示操作），正式版需联动订单状态与通知。";toast("已记录异常打回");};
$("#rechargeBtn").onclick=()=>toast("充值入口后续接入独立充值付款流程");
$$(".nav").forEach(n=>n.onclick=()=>showPage(n.dataset.page));
