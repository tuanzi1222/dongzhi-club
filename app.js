const views={home:"ownerView",players:"playersView",rank:"rankView",messages:"messagesView",me:"meView"};
const ownerNav=document.getElementById("ownerNav"),playerNav=document.getElementById("playerNav");
function showModal(title,text,emoji="❄️"){document.getElementById("modalTitle").textContent=title;document.getElementById("modalText").textContent=text;document.getElementById("modalEmoji").textContent=emoji;document.getElementById("modal").classList.remove("hidden")}
function closeModal(){document.getElementById("modal").classList.add("hidden")}
document.getElementById("closeModal").onclick=closeModal;document.getElementById("modalOk").onclick=closeModal;
function switchView(key){Object.values(views).forEach(id=>document.getElementById(id).classList.add("hidden"));document.getElementById(views[key]||views.home).classList.remove("hidden");document.querySelectorAll("#ownerNav .nav-item").forEach(b=>b.classList.toggle("active",b.dataset.tab===key));}
document.querySelectorAll("#ownerNav [data-tab]").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.tab)));
document.querySelectorAll("[data-scroll]").forEach(b=>b.onclick=()=>document.getElementById(b.dataset.scroll).scrollIntoView({behavior:"smooth"}));
document.querySelectorAll("[data-game]").forEach(b=>b.onclick=()=>showModal(b.dataset.game+" · 服务选择","正式上线后，这里会展示后台配置的服务项目、时长、附加服务与价格。当前为视觉交互演示。","🎮"));
document.querySelectorAll("[data-player]").forEach(b=>b.onclick=()=>showModal(b.dataset.player+" · 陪玩资料","这里将展示头像、语音介绍、个人介绍、擅长游戏、标签、在线状态、评价与后台授权项目。正式价格只会在下单流程中展示。","🌷"));
document.querySelectorAll("[data-tab='players']").forEach(b=>b.onclick=()=>switchView("players"));
document.querySelectorAll("[data-tab='messages']").forEach(b=>b.onclick=()=>switchView("messages"));
document.getElementById("switchPlayer").onclick=()=>showModal("陪玩身份验证","只有提交申请并通过平台审核、获得服务项目授权的账号，才能正式进入陪玩端。此演示版本暂不验证真实身份。","🎧");
document.getElementById("applyPlayer").onclick=()=>showModal("申请成为陪玩","正式上线后可在这里提交个人资料、语音介绍与擅长游戏，等待平台审核。审核通过前不能接单。","🌟");
document.getElementById("backOwner").onclick=()=>{document.getElementById("playerView").classList.add("hidden");ownerNav.classList.remove("hidden");playerNav.classList.add("hidden");switchView("me")};
document.getElementById("statusBtn").onclick=()=>showModal("接单状态","正式版本会在这里切换在线/休息状态，并同步至订单大厅。","❄️");
document.getElementById("loginBtn").onclick=()=>showModal("登录 / 注册","真实账号注册、登录与安全验证需要后端身份系统。当前页面仅为静态原型。","🔐");
document.getElementById("rechargeBtn").onclick=()=>showModal("账户充值","正式上线后会接入合规支付渠道，并区分预存余额与赠送余额。当前不会发生真实扣款或充值。","💳");
document.getElementById("noticeBtn").onclick=()=>switchView("messages");
document.getElementById("allGames").onclick=()=>showModal("全部游戏项目","游戏分类、服务项目、时长和价格由管理后台统一配置。","🎮");
document.getElementById("exitAdmin").onclick=()=>{document.getElementById("adminView").classList.add("hidden");ownerNav.classList.remove("hidden");switchView("me")};
// Prototype-only workspace preview shortcuts: tap the brand mark 5 times to preview admin workspace.
let adminTaps=0,tapTimer;document.querySelector(".brand-mark").addEventListener("click",()=>{adminTaps++;clearTimeout(tapTimer);tapTimer=setTimeout(()=>adminTaps=0,1800);if(adminTaps>=5){adminTaps=0;ownerNav.classList.add("hidden");playerNav.classList.add("hidden");Object.values(views).forEach(id=>document.getElementById(id).classList.add("hidden"));document.getElementById("playerView").classList.add("hidden");document.getElementById("adminView").classList.remove("hidden");showModal("管理后台演示入口","这里只用于预览管理后台界面。正式管理后台必须由服务器验证管理员权限，不能依靠隐藏入口或前端口令。","🛡️")}});
document.querySelectorAll(".menu-card button").forEach(b=>{if(!b.dataset.tab)b.onclick=()=>showModal(b.textContent.trim(),"此功能将在正式版本中连接统一账号、订单、消息与账务数据。","❄️")});
