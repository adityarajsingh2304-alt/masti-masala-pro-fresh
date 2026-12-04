const screen=document.getElementById('screen'),title=document.getElementById('pageTitle'),back=document.getElementById('backBtn'),toast=document.getElementById('toast');let current='feed',previous='me',timer;function say(s){toast.textContent=s;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2200)}function profile(){return `
<div class="profile-head"><div class="avatar">🌺</div><div><div class="user-name">Adi</div><div class="tags"><span class="tag">♂ 21</span><span class="tag green">◉ West Bengal</span><span class="tag purple">✦ LV6</span></div><div class="uid">ID&nbsp; 593832898</div></div><button class="edit" data-action="edit">♢</button></div>
<div class="stats"><div><strong>3</strong><span>Like</span></div><div><strong>20</strong><span>Like Me</span></div></div>
<div class="bean-banner"><span class="bean-icon">🫘</span><div class="bean-copy"><b>Agency salary beans　ⓘ</b><strong>0 ≈ ₹0</strong></div><button class="exchange" data-action="exchange">Exchange　›</button></div>
<div class="wallet-grid"><div class="wallet-card gems" data-action="gems"><b>My Gems　›</b><strong>301</strong><span class="emoji">💎</span></div><div class="wallet-card beans" data-action="beans"><b>Beans Center　›</b><strong>0</strong><span class="emoji">🫘</span></div></div>
<div class="promo" data-action="monthly"><span class="promo-icon">🎟️</span><div><b>Spend Less, Get More Gems!</b><small>Update to Monthly Card</small></div><span class="discount">50% off</span></div>
<div class="shortcut-grid">
<button class="shortcut" data-action="svip"><span class="ico gold">♛</span>SVIP</button><button class="shortcut" data-action="bag"><span class="ico purple">♟</span>My Bag</button><button class="shortcut" data-action="gems"><span class="ico orange">⬡</span>Gems Center</button><button class="shortcut" data-action="payment"><span class="ico blue">▣</span>Payment details</button>
<button class="shortcut" data-action="level"><span class="ico orange">♛</span>My Level</button><button class="shortcut" data-action="signin"><span class="ico gold">▣</span>Sign-In</button><button class="shortcut" data-action="reward"><span class="ico green">▣</span>Reward</button><button class="shortcut" data-action="earning"><span class="ico blue">＄</span>My Earning</button>
</div>
<div class="settings"><button class="setting" data-action="settings"><span class="sicon">⚙</span>Settings<span class="chev">›</span></button><button class="setting" data-action="feedback"><span class="sicon">✉</span>Feedback<span class="chev">›</span></button><button class="setting" data-action="update"><span class="sicon">⇧</span>Update<span class="chev">›</span></button></div>
<button class="support" data-action="support">☏</button><span class="support-label">Official Support</span>`};
const pages={
feed:{name:'For You',html:`<div class="feed-tabs"><span>Follow Room</span><span>Popular</span><span>New</span></div><div class="feed-placeholder"><b>✦　Discover live rooms</b></div><div class="page-card"><h2>Recommended creators</h2><div class="list-row"><div class="list-avatar">🌸</div><div class="list-main"><b>Creator community</b><small>Discover live hosts and new friends</small></div><button class="pill-btn" data-action="discover">Explore</button></div></div>`},
follow:{name:'Follow',html:`<div class="page-card"><h2>Following</h2><p>Creators and friends you follow will appear here.</p><div class="list-row"><div class="list-avatar">💜</div><div class="list-main"><b>Discover people</b><small>Find creators to follow</small></div><button class="pill-btn" data-action="discover">Discover</button></div></div>`},
game:{name:'Game',html:`<div class="page-card"><h2>Games</h2><p>Play, collect rewards and enjoy time with friends.</p><div class="game-grid"><button class="game-tile" data-action="lucky">🎁<br>Lucky Gift</button><button class="game-tile" data-action="spin">🎡<br>Lucky Spin</button><button class="game-tile" data-action="challenge">🏆<br>Challenge</button><button class="game-tile" data-action="treasure">💎<br>Treasure</button></div></div>`},
messages:{name:'Messages',html:`<div class="feed-tabs"><span>Messages</span><span>Intimacy</span></div><div class="page-card"><div class="list-row"><div class="list-avatar">🔔</div><div class="list-main"><b>Community Notifications</b><small>Stay updated with announcements and events</small></div></div><div class="list-row"><div class="list-avatar">🎁</div><div class="list-main"><b>System</b><small>Welcome to Masti Masala Pro</small></div></div><div class="list-row"><div class="list-avatar">🌻</div><div class="list-main"><b>Creator</b><small>Start a conversation with someone new</small></div></div><div class="list-row"><div class="list-avatar">💬</div><div class="list-main"><b>Messages</b><small>Your chats will appear here</small></div></div></div>`},
me:{name:'Me',html:profile()}
};
function render(tab){current=tab;let p=pages[tab]||{name:tab,html:detail(tab)};title.textContent=p.name;back.hidden=['feed','follow','game','messages','me'].includes(tab);screen.innerHTML=p.html;document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));}
function detail(key){const labels={svip:'SVIP · Exclusive Event',bag:'My Bag',gems:'Gems Center',beans:'Beans Center',payment:'Payment details',level:'My Level',signin:'Sign-In',reward:'Reward',earning:'My Earning',settings:'Settings',feedback:'Feedback',update:'Update',edit:'Edit Profile',exchange:'Exchange beans',monthly:'Monthly Card',support:'Official Support',discover:'Discover creators'};const label=labels[key]||key;return `<div class="page-card"><h2>${label}</h2><p>${key==='svip'?'Unlock exclusive privileges, identity badges and member benefits.':key==='gems'?'Your gem balance and recharge options will be displayed here.':key==='earning'?'Your creator earnings and withdrawal history will appear here.':'This section is part of the Masti Masala Pro interface preview.'}</p><div class="wallet-grid"><div class="wallet-card gems"><b>My Gems</b><strong>301</strong><span class="emoji">💎</span></div><div class="wallet-card beans"><b>Beans Center</b><strong>0</strong><span class="emoji">🫘</span></div></div><button class="pill-btn" data-action="back">Back</button></div>`;}
document.querySelector('.bottom-nav').addEventListener('click',e=>{const b=e.target.closest('button[data-tab]');if(b)render(b.dataset.tab)});
screen.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const a=b.dataset.action;if(a==='back'){render(previous);return}previous=current;render(a);});
back.addEventListener('click',()=>render(previous));document.getElementById('searchBtn').addEventListener('click',()=>say('Search is coming soon'));document.getElementById('topCoin').addEventListener('click',()=>{previous=current;render('gems')});render('me');
/* Supabase authentication */
(function(){
 const gate=document.getElementById('authGate');
 const form=document.getElementById('authForm');
 if(!gate||!form)return;
 const message=document.getElementById('authMessage');
 const submit=document.getElementById('authSubmit');
 const loginTab=document.getElementById('loginTab');
 const signupTab=document.getElementById('signupTab');
 let mode='login';
 let client=null;
 const cfg=window.MASTI_SUPABASE_CONFIG||{};
 if(window.supabase&&cfg.url&&cfg.anonKey&&!cfg.url.includes('YOUR_')&&!cfg.anonKey.includes('YOUR_')){
   client=window.supabase.createClient(cfg.url,cfg.anonKey);
 }
 function setMode(next){
   mode=next;loginTab.classList.toggle('selected',mode==='login');signupTab.classList.toggle('selected',mode==='signup');
   submit.textContent=mode==='login'?'Log In':'Create Account';
   document.getElementById('authPassword').autocomplete=mode==='login'?'current-password':'new-password';
   message.textContent='';
 }
 loginTab.addEventListener('click',()=>setMode('login'));
 signupTab.addEventListener('click',()=>setMode('signup'));
 async function checkSession(){
   if(!client){gate.hidden=false;message.textContent='Backend setup is pending. Add your Supabase project URL and anon key to enable accounts.';return;}
   try{const {data,error}=await client.auth.getSession();if(error)throw error;if(data.session){gate.hidden=true;const {data:userData}=await client.from('profiles').select('display_name').eq('id',data.session.user.id).maybeSingle();const name=userData?.display_name||data.session.user.email?.split('@')[0]||'Member';const nameNode=document.querySelector('.user-name');if(nameNode)nameNode.textContent=name; }else gate.hidden=false;}
   catch(e){gate.hidden=false;message.textContent=e.message||'Unable to check your session.';}
 }
 form.addEventListener('submit',async e=>{
   e.preventDefault();if(!client){message.textContent='Supabase is not configured yet. The app owner must add the project URL and anon key.';return;}
   const email=document.getElementById('authEmail').value.trim();const password=document.getElementById('authPassword').value;
   submit.disabled=true;message.textContent=mode==='login'?'Signing in…':'Creating your account…';
   try{
     if(mode==='signup'){
       const {data,error}=await client.auth.signUp({email,password});if(error)throw error;
       if(data.session){gate.hidden=true;message.textContent='Account created successfully.';}else{message.textContent='Account created. Check your email to confirm your address, then log in.';setMode('login');}
     }else{
       const {data,error}=await client.auth.signInWithPassword({email,password});if(error)throw error;gate.hidden=true;const nameNode=document.querySelector('.user-name');if(nameNode)nameNode.textContent=email.split('@')[0];say('Welcome back!');
     }
   }catch(err){message.textContent=err.message||'Authentication failed. Please try again.';}
   finally{submit.disabled=false;}
 });
 if(client){client.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'||!session)gate.hidden=false;});}
 checkSession();
 window.mastiSignOut=async()=>{if(client){const {error}=await client.auth.signOut();if(error)say(error.message);else say('You have signed out.');}};
})();
