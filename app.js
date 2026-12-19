// Native Google Play purchases are exposed by play-billing.bundle.js in the Android shell.
const screen=document.getElementById('screen'),title=document.getElementById('pageTitle'),back=document.getElementById('backBtn'),toast=document.getElementById('toast');let current='feed',previous='me',timer;function say(s){toast.textContent=s;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2200)}function profile(){return `
<div class="video-me-page">
 <section class="video-me-hero">
  <div class="video-me-heading"><b>Me</b><button class="video-me-edit" data-action="edit" aria-label="Edit profile">✎</button></div>
  <div class="video-me-identity"><div class="avatar video-me-avatar" id="profileAvatar">🌺</div><div class="video-me-user"><b class="user-name">Member</b><div class="tags"><span class="tag" id="profileAgeTag">Member</span><span class="tag green" id="profileRegionTag">◉ Region not set</span><span class="tag purple" id="profileLevelTag">✦ LV1</span><span class="membership-profile-badge" id="profileMembershipBadge" hidden></span></div><small class="uid">ID <span id="profileUid">—</span></small></div></div>
 </section>
 <section class="video-me-stats"><div><strong id="profileLikesCount">0</strong><span>Like</span></div><div><strong id="profileLikeMeCount">0</strong><span>Like Me</span></div></section>
 <section class="video-me-activity">
  <button data-action="likes">♡ I Like</button><button data-action="likeme">♡ Like Me</button><button data-action="callhistory">▣ Call History</button>
 </section>
 <section class="profile-public-gallery"><div class="video-me-services-heading"><b>My Photos</b><small>Profile gallery</small></div><div id="profilePublicGallery" class="profile-photo-gallery-grid"></div></section>
 <div class="video-me-account-line" id="accountTypeLabel">User account · watch, follow and call</div>
 <button class="video-me-beans" data-action="earning">
  <span class="video-me-bean-icon">🫘</span><span class="video-me-bean-copy"><b>Host Beans</b><small id="profileBeanStatus">Host earnings not active yet</small></span><strong id="profileBeanBalance">—</strong><span class="video-me-detail-link" id="myEarningsShortcut" data-action="earning" hidden>Details　›</span>
 </button>
 <section class="video-me-wallets">
  <button class="video-me-wallet gems" data-action="gems"><span>My Gems　›</span><strong id="profileGemBalance">0</strong><i>💎</i></button>
  <button class="video-me-wallet beans" data-action="beans"><span>Beans Center　›</span><strong>—</strong><i>🫘</i></button>
 </section>
 <button class="video-me-monthly" data-action="monthly"><span class="monthly-icon">🎟️</span><span><b>Monthly Membership</b><small>Explore available membership details</small></span><strong>VIP</strong></button>
 <div class="video-me-services-heading"><b>My Services</b><small>Account shortcuts</small></div>
 <section class="video-me-services">
  <button data-action="svip"><span class="service-icon svip">♛</span><b>SVIP</b></button>
  <button data-action="bag"><span class="service-icon bag">🎒</span><b>My Bag</b></button>
  <button data-action="gems"><span class="service-icon gems">💎</span><b>Gems Center</b></button>
  <button data-action="payment"><span class="service-icon payment">▣</span><b>Payment details</b></button>
  <button data-action="level"><span class="service-icon level">✦</span><b>My Level</b></button>
  <button data-action="signin"><span class="service-icon signin">📅</span><b>Sign-In</b></button>
  <button data-action="reward"><span class="service-icon reward">🎁</span><b>Reward</b></button>
  <button data-action="earning"><span class="service-icon earning">＄</span><b>My Earning</b></button>
  <button data-action="support"><span class="service-icon support">🎙️</span><b>Official Support</b></button>
 </section>
 <section class="video-me-menu">
  <button data-action="settings"><span>⚙</span><b>Settings</b><i>›</i></button>
  <button data-action="feedback"><span>✉</span><b>Feedback</b><i>›</i></button>
  <button data-action="update"><span>⇧</span><b>Update</b><i>›</i></button>
  <button data-action="hostapply" hidden><span>★</span><b>Become a Host</b><i>›</i></button>
  <button data-action="hoststudio" hidden><span>📹</span><b>Host Studio · Go Live</b><i>›</i></button>
 </section>
</div>`}
const pages={
feed:{name:'Hot',html:`<section id="verifiedHostGoLive" class="verified-host-home-cta" hidden><div><b>Ready to connect?</b><small>Your host account is verified. Start your Live broadcast.</small></div><button id="homeGoLiveButton" type="button">📹 GO LIVE <span>›</span></button></section><div class="reference-home-head"><div class="reference-top-tabs" role="tablist" aria-label="Discover categories"><button class="ref-tab active" type="button" role="tab" aria-selected="true" data-home-tab="hot"><span class="ref-tab-icon">♨</span><span class="ref-tab-label">Hot</span></button><button class="ref-tab" type="button" role="tab" aria-selected="false" data-home-tab="live"><span class="ref-tab-icon">◉</span><span class="ref-tab-label">Live</span></button><button class="ref-tab" type="button" role="tab" aria-selected="false" data-home-tab="party"><span class="ref-tab-icon">✺</span><span class="ref-tab-label">Party</span></button><button class="ref-tab" type="button" role="tab" aria-selected="false" data-home-tab="match"><span class="ref-tab-icon">♡</span><span class="ref-tab-label">Match</span></button><button class="ref-tab" type="button" role="tab" aria-selected="false" data-home-tab="ranking"><span class="ref-tab-icon">🏆</span><span class="ref-tab-label">Ranking</span></button></div><div class="reference-top-actions"><button class="discover-search" data-action="search" aria-label="Search">⌕</button><button class="discover-search" data-action="gems" aria-label="Gems">♢</button></div></div><div class="home-filter-toolbar"><button type="button" class="home-filter-toggle" data-toggle-home-filters aria-expanded="false" aria-controls="homeFilterPanel"><span>⚙</span> Filters <span class="home-filter-chevron">⌄</span></button><small id="homeFilterSummary">All creators · All languages · All regions</small></div><div class="home-filter-panel" id="homeFilterPanel" hidden><div class="home-filter-label">Type</div><div class="home-filter-row"><button class="home-chip selected" data-home-filter="all">All Creators</button><button class="home-chip" data-home-filter="new">New</button><button class="home-chip" data-home-filter="popular">Popular</button><button class="home-chip" data-home-filter="following">Following</button></div><div class="home-filter-label">Language</div><div class="home-filter-row"><button class="home-chip selected" data-home-language="all">All Languages</button><button class="home-chip" data-home-language="Hindi">Hindi</button><button class="home-chip" data-home-language="English">English</button><button class="home-chip" data-home-language="Bengali">Bengali</button><button class="home-chip" data-home-language="Urdu">Urdu</button><button class="home-chip" data-home-language="Spanish">Spanish</button></div><div class="home-filter-label">Region</div><div class="home-filter-row"><button class="home-chip selected" data-home-region="all">All</button><button class="home-chip" data-home-region="India">🇮🇳 India</button><button class="home-chip" data-home-region="Bangladesh">🇧🇩 Bangladesh</button><button class="home-chip" data-home-region="Pakistan">🇵🇰 Pakistan</button><button class="home-chip" data-home-region="Philippines">🇵🇭 Philippines</button></div></div><div class="home-live-strip"><div class="home-live-title"><span>● LIVE</span><small id="homeLiveCount">Checking live rooms…</small><button data-action="discover">More ›</button></div><div id="homeLiveList" class="home-live-cards"></div></div><div class="home-creator-heading"><b id="homeCreatorHeading">Recommended Creators</b><small id="homeCreatorSubheading">Discover creators</small></div><div id="homeCreatorList" class="reference-creator-grid">Loading creators…</div><section id="homePartySection" class="home-party-section" hidden><div class="home-creator-heading"><b>Open Party Rooms</b><small>Join a room and meet people</small></div><div id="homePartyRooms" aria-live="polite">Loading party rooms…</div><button class="pill-btn home-create-party" type="button" data-action="partyrooms">Explore all party rooms</button></section>`},
follow:{name:'Follow',html:`<div class="page-card"><h2>Find people</h2><p>Follow members and see your following list.</p><div class="follow-search"><input id="peopleSearch" type="search" placeholder="Search members by name"><button class="pill-btn" id="searchPeopleButton" type="button">Search</button></div><div id="peopleList" aria-live="polite">Loading members…</div></div><div class="page-card"><h2>People you follow</h2><div id="followingList">Loading…</div></div>`},

game:{name:'Game Centre',html:`<div class="arcade-centre arcade-coming-soon-page">
 <section class="arcade-centre-hero"><span>✦ MASTI MASALA ARCADE ✦</span><h2>Game Centre</h2><p>We are preparing a better gaming experience. All games will be available here soon.</p><div class="arcade-centre-stats"><b>🎮 NEW GAMES</b><b>✨ BETTER GAMEPLAY</b><b>🏆 MULTIPLAYER FUN</b></div></section>
 <div class="arcade-coming-feature"><div class="arcade-coming-feature-art">🎮</div><div><small>MASTI MASALA ARCADE</small><h3>Something exciting is coming</h3><p>We are rebuilding our games to make them more fun, polished and enjoyable.</p><strong>COMING SOON</strong></div></div>
 <div class="arcade-section-title"><b>Games lineup</b><small>All games are currently under development</small></div>
 <div class="arcade-coming-grid">
  <div><span>🐠</span><b>Ocean Battle</b><small>COMING SOON</small></div>
  <div><span>🎲</span><b>Ludo Multiplayer</b><small>COMING SOON</small></div>
  <div><span>🏃</span><b>Endless Runner</b><small>COMING SOON</small></div>
  <div><span>🍉</span><b>Fruit Ninja</b><small>COMING SOON</small></div>
  <div><span>💎</span><b>Match-3 Puzzle</b><small>COMING SOON</small></div>
  <div><span>🎁</span><b>Gift Opening</b><small>COMING SOON</small></div>
 </div>
 <div class="arcade-fairplay-note">Games are temporarily unavailable while we work on the new arcade experience.</div>
</div>`},

messages:{name:'Messages',html:`<div class="video-messages-page"><header class="video-messages-heading"><b>Messages</b><button type="button" data-action="callhistory" aria-label="Call history">☎</button></header><div class="video-message-shortcuts"><button data-action="discover" type="button">🔎<small>Find people</small></button><button data-action="giftgallery" type="button">🎁<small>Gift inbox</small></button><button data-action="callhistory" type="button">📞<small>Call history</small></button><button data-action="bag" type="button">🎒<small>My Bag</small></button></div><nav class="video-messages-tabs"><button class="selected" type="button" data-message-tab="messages">Messages</button><button type="button" data-message-tab="intimacy">Intimacy</button><button type="button" data-message-tab="notifications">Notifications</button></nav><section id="messagesTabPanel"><div class="video-inbox-toolbar"><span>Private messages</span><button id="refreshInbox" type="button">Refresh</button></div><div id="inboxList" aria-live="polite">Loading conversations…</div></section></div>`},
me:{name:'Me',html:profile()}
};
const viewerControlStyles=document.createElement('style');viewerControlStyles.textContent=".viewer-call-controls{display:flex;flex-wrap:wrap;gap:9px;justify-content:center;margin:12px 0}.viewer-call-controls .pill-btn{min-height:42px;padding:10px 14px}.viewer-live-user-controls .pill-btn{background:rgba(17,12,22,.88);border:1px solid #9a763d;color:#ffe5a1}.video-private-call{position:relative;z-index:20}";document.head.appendChild(viewerControlStyles);
function render(tab){if(['ludo','runner','fruit','match3','giftopen','lucky','fisharena'].includes(tab))tab='game';document.body.classList.toggle('fish-arena-open',tab==='fisharena');document.body.classList.toggle('live-room-open',tab==='watchlive'||tab==='hostlive');if(tab!=='lucky'&&luckyGameInterval){clearInterval(luckyGameInterval);luckyGameInterval=null;}if(tab!=='runner'&&runnerTimer){clearInterval(runnerTimer);runnerTimer=null;}if(tab!=='fruit'){if(fruitTimer)clearInterval(fruitTimer);if(fruitSpawnTimer)clearInterval(fruitSpawnTimer);fruitTimer=fruitSpawnTimer=null;}if(tab!=='ludo'&&ludoChannel){window.mastiSupabase?.removeChannel(ludoChannel);ludoChannel=null;}current=tab;document.body.classList.toggle('chat-open',tab==='chat');const topBrand=document.querySelector('.brand-mark');if(topBrand&&tab!=='chat'){topBrand.src='brand-logo.svg';topBrand.alt='Masti Masala Pro logo';topBrand.classList.remove('chat-peer-mark');topBrand.onerror=()=>{topBrand.onerror=null;topBrand.src='brand-logo.svg';};}let p=pages[tab]||{name:tab,html:detail(tab)};title.textContent=tab==='feed'?'':(({hostapply:'Become a Host',changeicon:'App Icon'}[tab])||p.name);back.hidden=['feed','follow','game','messages','me'].includes(tab);screen.innerHTML=p.html;if(tab==='fisharena')loadFishArena();if(tab==='ranking')loadMastiRankings();if(tab==='game'&&previous==='hostlive'){screen.insertAdjacentHTML('afterbegin','<button id="returnHostLive" class="host-return-live" type="button">↩ Return to your Live</button>');document.getElementById('returnHostLive').onclick=()=>render('hostlive');}if(tab==='settings'){screen.querySelectorAll('[data-setting-toggle]').forEach(x=>{const saved=localStorage.getItem('masti_setting_'+x.dataset.settingToggle);if(saved!==null)x.setAttribute('aria-pressed',String(saved==='1'));});}if(tab==='giftgallery'){loadGiftCatalog();loadFreeGiftInventory('freeGiftInventory');}if(tab==='bag'){loadMyBag();loadFreeGiftInventory('freeGiftBagInventory');}if(tab==='search')loadSearchPeople();if(tab==='feed'){setHomeCategory(homeCategoryState||'hot');updateHomeFilterSummary();loadHomeFeed('popular');loadHomeCreators();}if(tab==='partyrooms')loadPartyRooms();if(tab==='partyroomlive')joinPartyRoom();if(tab==='edit')loadProfileEditor();if(tab==='hostapply')loadHostApplication();if(tab==='hoststudio')loadHostStudio();if(tab==='hostlive')loadHostLiveRoom();if(tab==='discover')loadPublicLiveList();if(tab==='watchlive')joinSelectedPublicLive();if(tab==='admin'){bindAdminTabs();loadAdminPanel();}if(tab==='blocklist')loadBlocklist();if(tab==='deleteaccount')loadMyDeletionRequest();if(tab==='datadeletionrequest')loadMyDataDeletionRequests();if(tab==='gems')loadGemPackages();if(tab==='monthly'||tab==='svip')loadMembershipPage();if(tab==='level')loadLevelProgress();if(tab==='signin')loadDailyReward();if(tab==='rewardhistory')loadRewardHistory();if(tab==='spin')loadLuckySpin();if(tab==='lucky')loadLuckyGiftGame();if(tab==='ludo')loadLudoPage();if(tab==='runner')loadRunnerGame();if(tab==='fruit')loadFruitGame();if(tab==='match3')loadMatchGame();if(tab==='giftopen')loadGiftOpenGame();if(tab==='challenge')loadChallenges();if(tab==='treasure')loadDailyTreasure();if(tab==='me')refreshProfileCard();if(tab==='follow')loadFollowPeople();if(tab==='messages')loadInbox();if(tab==='chat')loadChatThread();if(tab==='beans')loadBeansCenter();if(tab==='earning')loadHostEarningsAccess();if(tab==='callhistory')loadCallHistory();if(tab==='likes')loadLikeDirectory('likes');if(tab==='likeme')loadLikeDirectory('likeme');document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));}
function bindAdminTabs(){
 if(!screen||screen.dataset.adminTabsBound==='1')return;
 screen.dataset.adminTabsBound='1';
 screen.addEventListener('click',event=>{
  const button=event.target.closest('[data-admin-tab]');
  if(!button||!screen.contains(button))return;
  const target=button.dataset.adminTab;
  screen.querySelectorAll('[data-admin-tab]').forEach(item=>{
   const active=item===button;
   item.classList.toggle('active',active);
   item.setAttribute('aria-selected',String(active));
  });
  screen.querySelectorAll('[data-admin-section]').forEach(section=>{
   section.hidden=section.dataset.adminSection!==target;
   if(target==='upi')loadManualUpiAdminPayments();if(target==='revenue')loadOwnerRevenuePanel();if(target==='content')loadOwnerContent();if(target==='notifications')bindOwnerBroadcast();
  });
 });
}


let activeChatUser=null,activeChatName='Member',activeCreator=null;let liveChatTimer=null,livePresenceTimer=null,hostLiveRefreshTimer=null,liveChatSending=false,chatThreadRefreshTimer=null;
let luckyGameInterval=null,luckyGameScore=0,luckyGameTime=30,luckyGameTarget=0,luckyGameStyles=[];

let ludoRoomId=null,ludoChannel=null,ludoUser=null,ludoRefreshBusy=false;
let runnerTimer=null,runnerScore=0,runnerTime=45,runnerLives=3,runnerLane=1,runnerRows=[],runnerTick=0,runnerAction='';
let fruitTimer=null,fruitSpawnTimer=null,fruitScore=0,fruitTime=45,fruitLives=3,fruitSlicing=false,fruitBest=0,fruitCombo=0,fruitLastHit=0;
let matchGrid=[],matchSelected=-1,matchScore=0,matchMoves=20,matchLevel=1,matchTarget=500;
let giftOpenPoints=0,giftOpenStreak=0,giftOpenCount=0,giftOpenSet=0,giftOpenClaimed=false;
function arcadeBest(k){return Number(localStorage.getItem('masti_arcade_best_'+k)||0);}
function setArcadeBest(k,v){localStorage.setItem('masti_arcade_best_'+k,String(Math.max(arcadeBest(k),v)));}
function loadRunnerGame(){const n=document.getElementById('runnerBest');if(n)n.textContent=arcadeBest('runner');}
function runnerRender(){
 const b=document.getElementById('runnerBoard');if(!b)return;
 b.innerHTML='<div class="runner-lanes">'+runnerRows.map(row=>row.map(x=>'<div class="runner-cell">'+(x==='gift'?'<span class="runner-gift">🎁</span>':x==='block'?'<span class="runner-block">🚧</span>':x==='barrier'?'<span class="runner-barrier">🪵</span>':'')+'</div>').join('')).join('')+'</div><div class="runner-player-row">'+[0,1,2].map(i=>'<div class="runner-player-cell">'+(i===runnerLane?'<span class="runner-player">'+(runnerAction==='jump'?'🦘':runnerAction==='slide'?'🏃‍♂️':'🏃')+'</span>':'')+'</div>').join('')+'</div>';
}
function runnerEnd(reason){if(runnerTimer){clearInterval(runnerTimer);runnerTimer=null;}setArcadeBest('runner',runnerScore);const b=document.getElementById('runnerBoard');if(b)b.innerHTML='<div class="runner-ready"><span>🏁</span><b>'+(reason==='time'?'FINISH!':'RUN OVER!')+'</b><strong>'+runnerScore+' POINTS</strong><small>Personal best: '+arcadeBest('runner')+'</small><button class="arcade-primary" id="runnerStart">RUN AGAIN</button></div>';const best=document.getElementById('runnerBest');if(best)best.textContent=arcadeBest('runner');}
function runnerStep(){const hitRow=runnerRows.pop()||['','',''];const hit=hitRow[runnerLane];if(hit==='gift'){runnerScore+=10;const m=document.getElementById('runnerMessage');if(m)m.textContent='✨ Gift collected! +10';}else if((hit==='block'&&runnerAction!=='jump')||(hit==='barrier'&&runnerAction!=='slide')){runnerLives--;const m=document.getElementById('runnerMessage');if(m)m.textContent='💥 Obstacle hit!';}runnerRows.unshift(['','','']);const lane=Math.floor(Math.random()*3),r=Math.random();runnerRows[0][lane]=r<.56?'gift':r<.78?'block':'barrier';runnerAction='';const sc=document.getElementById('runnerScore'),lv=document.getElementById('runnerLives');if(sc)sc.textContent=runnerScore;if(lv)lv.textContent='❤️'.repeat(runnerLives)+'🖤'.repeat(3-runnerLives);runnerRender();if(runnerLives<=0)runnerEnd('hit');}
function runnerStart(){if(runnerTimer)clearInterval(runnerTimer);runnerScore=0;runnerTime=45;runnerLives=3;runnerLane=1;runnerRows=Array.from({length:5},()=>['','','']);const set=(id,v)=>{const n=document.getElementById(id);if(n)n.textContent=v;};set('runnerScore','0');set('runnerTime','45s');set('runnerLives','❤️❤️❤️');set('runnerBest',arcadeBest('runner'));runnerRender();runnerTimer=setInterval(()=>{runnerTime--;set('runnerTime',runnerTime+'s');if(runnerTime%2===0)runnerStep();if(runnerTime<=0&&runnerTimer)runnerEnd('time');},1000);}
function runnerMove(d){if(!runnerTimer)return;runnerLane=Math.max(0,Math.min(2,runnerLane+d));runnerRender();}
function loadFruitGame(){const n=document.getElementById('fruitBest');if(n)n.textContent=arcadeBest('fruit');}
function fruitSpawn(){const board=document.getElementById('fruitBoard');if(!board||!fruitTimer)return;const item=Math.random()<.18?'💣':['🍉','🍊','🍓','🍍','🥝','🍇'][Math.floor(Math.random()*6)];const el=document.createElement('button');el.type='button';el.className='fruit-flying '+(item==='💣'?'fruit-bomb':'');el.dataset.fruit=item==='💣'?'bomb':'fruit';el.textContent=item;el.style.left=(8+Math.random()*78)+'%';el.style.top=(12+Math.random()*70)+'%';board.appendChild(el);setTimeout(()=>el.remove(),1500);}
function fruitEnd(){if(fruitTimer)clearInterval(fruitTimer);if(fruitSpawnTimer)clearInterval(fruitSpawnTimer);fruitTimer=fruitSpawnTimer=null;setArcadeBest('fruit',fruitScore);const b=document.getElementById('fruitBoard');if(b)b.innerHTML='<div class="fruit-ready"><span>🏁</span><b>TIME UP!</b><strong>'+fruitScore+' POINTS</strong><small>Best: '+arcadeBest('fruit')+'</small><button class="arcade-primary" id="fruitStart">PLAY AGAIN</button></div>';const n=document.getElementById('fruitBest');if(n)n.textContent=arcadeBest('fruit');}
function fruitStart(){if(fruitTimer)clearInterval(fruitTimer);if(fruitSpawnTimer)clearInterval(fruitSpawnTimer);fruitScore=0;fruitTime=45;fruitLives=3;fruitCombo=0;fruitLastHit=0;const b=document.getElementById('fruitBoard');if(!b)return;b.innerHTML='<div class="fruit-playfield" id="fruitPlayfield"><div class="fruit-slice-hint">SWIPE THROUGH THE FRUITS ✨</div></div>';const set=(id,v)=>{const n=document.getElementById(id);if(n)n.textContent=v;};set('fruitScore','0');set('fruitTime','45s');set('fruitLives','❤️❤️❤️');fruitSpawnTimer=setInterval(fruitSpawn,650);fruitTimer=setInterval(()=>{fruitTime--;set('fruitTime',fruitTime+'s');if(fruitTime<=0)fruitEnd();},1000);}
function fruitHit(el){if(!fruitTimer||!el||el.dataset.hit)return;el.dataset.hit='1';if(el.dataset.fruit==='bomb'){fruitCombo=0;fruitLives--;const n=document.getElementById('fruitLives');if(n)n.textContent='❤️'.repeat(fruitLives)+'🖤'.repeat(3-fruitLives);const m=document.getElementById('fruitMessage');if(m)m.textContent='💥 Bomb! Combo reset.';el.textContent='💥';el.classList.add('fruit-explode');if(fruitLives<=0)setTimeout(fruitEnd,180);}else{const now=Date.now();fruitCombo=now-fruitLastHit<850?fruitCombo+1:1;fruitLastHit=now;const bonus=fruitCombo>=3?10:0;fruitScore+=10+bonus;const n=document.getElementById('fruitScore');if(n)n.textContent=fruitScore;const m=document.getElementById('fruitMessage');if(m)m.textContent=fruitCombo>=3?'🔥 '+fruitCombo+'x COMBO! +'+(10+bonus):'✨ Fruit sliced! +10';el.textContent=fruitCombo>=3?'💥':'✨';el.classList.add('fruit-sliced');}setTimeout(()=>el.remove(),160);}
function matchNewBoard(){let tries=0;do{matchGrid=Array.from({length:36},()=>Math.floor(Math.random()*5));tries++;}while((matchFind().length||!matchHasMove())&&tries<500);matchSelected=-1;matchRender();}
function matchHasMove(){for(let i=0;i<36;i++){for(const j of [i+1,i+6]){if(j>=36||(j===i+1&&Math.floor(i/6)!==Math.floor(j/6)))continue;[matchGrid[i],matchGrid[j]]=[matchGrid[j],matchGrid[i]];const ok=matchFind().length>0;[matchGrid[i],matchGrid[j]]=[matchGrid[j],matchGrid[i]];if(ok)return true;}}return false;}
function loadMatchGame(){matchLevel=1;matchScore=0;matchMoves=20;matchTarget=500;matchNewBoard();const m=document.getElementById('matchMessage');if(m)m.textContent='✨ Match 3 or more gems. Build combos to clear the level!';}
function matchRender(){const b=document.getElementById('matchBoard');if(!b)return;b.innerHTML=matchGrid.map((v,i)=>'<button class="match-gem '+(i===matchSelected?'selected':'')+'" data-match-cell="'+i+'">'+['🔴','🔵','🟢','🟣','🟡'][v]+'</button>').join('');const set=(id,v)=>{const n=document.getElementById(id);if(n)n.textContent=v;};set('matchLevel',matchLevel);set('matchScore',matchScore);set('matchMoves',matchMoves);set('matchTarget',matchTarget);}
function matchFind(){const found=new Set();for(let r=0;r<6;r++)for(let c=0;c<6;c++){const i=r*6+c,v=matchGrid[i];if(c<4&&v===matchGrid[i+1]&&v===matchGrid[i+2]){let k=c;while(k<6&&matchGrid[r*6+k]===v)found.add(r*6+k++);}if(r<4&&v===matchGrid[i+6]&&v===matchGrid[i+12]){let k=r;while(k<6&&matchGrid[k*6+c]===v)found.add(k++*6+c);}}return [...found];}
function matchSwap(i){if(matchMoves<=0)return;if(matchSelected<0){matchSelected=i;matchRender();return;}const a=matchSelected,b=i;matchSelected=-1;if(a===b){matchRender();return;}if(Math.abs(a-b)!==6&&!(Math.abs(a-b)===1&&Math.floor(a/6)===Math.floor(b/6))){const msg=document.getElementById('matchMessage');if(msg)msg.textContent='Choose a neighbouring gem.';matchRender();return;}[matchGrid[a],matchGrid[b]]=[matchGrid[b],matchGrid[a]];let hits=matchFind();if(!hits.length){[matchGrid[a],matchGrid[b]]=[matchGrid[b],matchGrid[a]];const msg=document.getElementById('matchMessage');if(msg)msg.textContent='No match. Try another swap.';matchRender();return;}matchMoves--;while(hits.length){matchScore+=hits.length*10;hits.forEach(k=>matchGrid[k]=-1);for(let c=0;c<6;c++){const vals=[];for(let r=5;r>=0;r--)if(matchGrid[r*6+c]!==-1)vals.push(matchGrid[r*6+c]);while(vals.length<6)vals.push(Math.floor(Math.random()*5));for(let r=5;r>=0;r--)matchGrid[r*6+c]=vals[5-r];}hits=matchFind();}const msg=document.getElementById('matchMessage');if(matchScore>=matchTarget){matchLevel++;matchTarget+=500;matchMoves=20;if(msg)msg.textContent='🎉 Level cleared! New target unlocked.';}else if(matchMoves<=0){if(msg)msg.textContent='Round over. Tap Restart Level to try again.';}else if(msg)msg.textContent='✨ Great match! Keep going.';matchRender();}
function loadGiftOpenGame(){giftOpenPoints=Number(localStorage.getItem('masti_giftopen_points')||0);giftOpenCount=Number(localStorage.getItem('masti_giftopen_count')||0);giftOpenStreak=Number(localStorage.getItem('masti_giftopen_streak')||0);giftOpenSet=0;giftOpenClaimed=false;giftOpenRender();}
function giftOpenRender(){const set=(id,v)=>{const n=document.getElementById(id);if(n)n.textContent=v;};set('giftOpenPoints',giftOpenPoints);set('giftOpenCount',giftOpenCount);set('giftOpenStreak',giftOpenStreak);const c=document.getElementById('giftOpenCollection');if(c){const arr=JSON.parse(localStorage.getItem('masti_giftopen_collection')||'[]');c.innerHTML=arr.length?arr.slice(-12).reverse().map(x=>'<span class="gift-collection-chip">'+x+'</span>').join(''):'No surprises collected yet.';}}
function giftOpenReveal(index){if(giftOpenClaimed)return;giftOpenClaimed=true;const prizes=[{e:'🎀',n:'Lucky Ribbon',p:10},{e:'👑',n:'Royal Crown',p:30},{e:'💎',n:'Shining Jewel',p:20},{e:'🧸',n:'Cute Buddy',p:15},{e:'🌟',n:'Star Badge',p:25},{e:'🚀',n:'Rocket Boost',p:50},{e:'🏆',n:'Golden Trophy',p:100}];const pick=prizes[(Math.floor(Math.random()*prizes.length)+Number(index||0))%prizes.length];giftOpenPoints+=pick.p;giftOpenCount++;giftOpenStreak++;localStorage.setItem('masti_giftopen_points',giftOpenPoints);localStorage.setItem('masti_giftopen_count',giftOpenCount);localStorage.setItem('masti_giftopen_streak',giftOpenStreak);const arr=JSON.parse(localStorage.getItem('masti_giftopen_collection')||'[]');arr.push(pick.e+' '+pick.n);localStorage.setItem('masti_giftopen_collection',JSON.stringify(arr.slice(-40)));const stage=document.getElementById('giftOpenStage');if(stage)stage.innerHTML='<div class="giftopen-reveal"><div class="giftopen-burst">✨ 🎉 ✨</div><span class="giftopen-prize-emoji">'+pick.e+'</span><b>'+pick.n+'</b><strong>+'+pick.p+' STAR POINTS</strong><small>Your surprise has been added to your collection.</small><div class="giftopen-rarity">'+(pick.p>=50?'🌟 RARE SURPRISE':pick.p>=25?'💜 SPECIAL FIND':'✨ NICE FIND')+'</div></div>';const msg=document.getElementById('giftOpenMessage');if(msg)msg.textContent='🎉 You found '+pick.n+'!';giftOpenRender();}
function ludoPageShell(){return '<div class="ludo-lobby"><label for="ludoPlayerCount">Players</label><select id="ludoPlayerCount"><option value="2">2 Players</option><option value="4">4 Players</option></select><button class="arcade-primary" id="ludoCreateRoom">＋ Create Private Room</button><div class="ludo-or">OR JOIN FRIEND</div><input id="ludoRoomCode" maxlength="6" placeholder="ENTER 6-CHAR CODE" autocomplete="off"><button class="arcade-secondary" id="ludoJoinRoom">Join Room</button><p id="ludoStatus" class="arcade-status">Create a room or enter your friend’s code.</p></div>';}

function ludoBoardMarkup(players){
 const path=[];for(let c=0;c<=12;c++)path.push([0,c]);for(let r=0;r<=12;r++)path.push([r,13]);for(let c=13;c>=1;c--)path.push([13,c]);for(let r=13;r>=1;r--)path.push([r,0]);
 const pathMap=new Map(path.map((p,i)=>[p.join(','),i])),markers=new Map();
 players.forEach(p=>p.tokens.forEach(pos=>{if(pos>=0&&pos<51){const idx=(p.seat*13+pos)%52,key=path[idx].join(',');markers.set(key,(markers.get(key)||'')+['🔴','🟢','🟡','🔵'][p.seat]);}}));
 const homes=[{r:[3,4,5],c:[3,4,5],cls:'red',emoji:'🔴'},{r:[3,4,5],c:[8,9,10],cls:'green',emoji:'🟢'},{r:[8,9,10],c:[8,9,10],cls:'yellow',emoji:'🟡'},{r:[8,9,10],c:[3,4,5],cls:'blue',emoji:'🔵'}];
 let html='';for(let r=0;r<14;r++)for(let c=0;c<14;c++){const key=r+','+c,pi=pathMap.get(key);let cls='ludo-board-cell',content='';if(pi!==undefined){cls+=' ludo-track';content=markers.get(key)||'<span class="ludo-track-dot">·</span>';}else{const home=homes.find(h=>h.r.includes(r)&&h.c.includes(c));if(home){cls+=' ludo-home '+home.cls;if((r===4&&c===4)||(r===4&&c===9)||(r===9&&c===9)||(r===9&&c===4))content=home.emoji;}else if(r>=6&&r<=7&&c>=6&&c<=7){cls+=' ludo-center';content=(r===6&&c===6)?'🏆':'';}}
 html+='<div class="'+cls+'">'+content+'</div>';}
 return '<div class="ludo-board-shell"><div class="ludo-board">'+html+'</div><div class="ludo-board-legend"><span>🔴 Red</span><span>🟢 Green</span><span>🟡 Yellow</span><span>🔵 Blue</span></div></div>';
}
async function loadLudoPage(){const root=document.getElementById('ludoLobby');if(!root)return;try{ludoUser=await getCurrentUser();const {data:p}=await window.mastiSupabase.from('profiles').select('display_name').eq('id',ludoUser.id).maybeSingle();root.querySelector('.arcade-status').textContent='Signed in as '+(p?.display_name||'Player')+'. Create a private room or join a friend.';if(ludoRoomId)await openLudoRoom(ludoRoomId);}catch(e){root.querySelector('.arcade-status').textContent=e.message||'Please sign in to play.';}}
async function createLudoRoom(){const c=window.mastiSupabase,u=await getCurrentUser();const {data:p}=await c.from('profiles').select('display_name').eq('id',u.id).maybeSingle();const {data,error}=await c.rpc('ludo_create_room',{p_display_name:p?.display_name||u.email?.split('@')[0]||'Player',p_max_players:Number(document.getElementById('ludoPlayerCount')?.value||2)});if(error)throw error;const row=Array.isArray(data)?data[0]:data;ludoRoomId=row.room_id;await openLudoRoom(ludoRoomId);say('Room created. Share code '+row.room_code);}
async function joinLudoRoom(){const code=document.getElementById('ludoRoomCode')?.value.trim().toUpperCase();if(!code||code.length!==6)throw new Error('Enter the 6-character room code');const c=window.mastiSupabase,u=await getCurrentUser();const {data:p}=await c.from('profiles').select('display_name').eq('id',u.id).maybeSingle();const {data,error}=await c.rpc('ludo_join_room',{p_room_code:code,p_display_name:p?.display_name||u.email?.split('@')[0]||'Player'});if(error)throw error;ludoRoomId=data;await openLudoRoom(ludoRoomId);}
async function openLudoRoom(id){ludoRoomId=id;if(ludoChannel){await window.mastiSupabase.removeChannel(ludoChannel);ludoChannel=null;}await refreshLudoRoom();ludoChannel=window.mastiSupabase.channel('ludo-room-'+id).on('postgres_changes',{event:'*',schema:'public',table:'ludo_rooms',filter:'id=eq.'+id},()=>refreshLudoRoom()).on('postgres_changes',{event:'*',schema:'public',table:'ludo_room_players',filter:'room_id=eq.'+id},()=>refreshLudoRoom()).subscribe();}
async function refreshLudoRoom(){
 if(!ludoRoomId||ludoRefreshBusy)return;
 ludoRefreshBusy=true;
 try{
  const c=window.mastiSupabase;
  const [{data:r,error:re},{data:players,error:pe},{data:{user}}]=await Promise.all([
   c.from('ludo_rooms').select('*').eq('id',ludoRoomId).single(),
   c.from('ludo_room_players').select('*').eq('room_id',ludoRoomId).order('seat'),
   c.auth.getUser()
  ]);
  if(re)throw re;if(pe)throw pe;ludoUser=user;
  const lobby=document.getElementById('ludoLobby'),panel=document.getElementById('ludoRoomPanel');
  if(lobby)lobby.hidden=true;if(!panel)return;panel.hidden=false;
  const turn=players.find(p=>p.user_id===r.current_turn_user_id);
  const boardHtml=ludoBoardMarkup(players);
  const playerHtml=players.map(p=>`<div class="ludo-player-card ${p.user_id===r.current_turn_user_id?'turn':''}"><b>${['🔴','🟢','🟡','🔵'][p.seat]} ${escapeUi(p.display_name)}</b><small>${p.tokens.filter(x=>x>=0).length}/4 tokens out</small><div class="ludo-token-row">${p.tokens.map((v,k)=>`<button ${p.user_id!==user.id||r.current_turn_user_id!==user.id||r.dice_value===null||r.status!=='playing'||(v===-1&&r.dice_value!==6)||(v>=0&&v+r.dice_value>57)?'disabled':''} data-ludo-piece="${k}">${v<0?'🏠':v===57?'🏆':v}</button>`).join('')}</div></div>`).join('');
  const turnText=r.status==='waiting'?`Waiting for ${r.max_players} players · ${players.length}/${r.max_players}`:r.status==='finished'?'🏆 Game finished':`🎲 ${escapeUi(turn?.display_name||'Player')}’s turn`;
  const actionText=r.status==='waiting'?'Share the room code. Game starts when all players join.':r.status==='finished'?`Winner: ${escapeUi(players.find(p=>p.user_id===r.winner_user_id)?.display_name||'Player')}`:r.current_turn_user_id===user.id?(r.dice_value?'Choose a token to move.':'Your turn — roll the dice.'):`Waiting for ${escapeUi(turn?.display_name||'opponent')}…`;
  panel.innerHTML=`<div class="ludo-room-top"><div><small>PRIVATE ROOM</small><b>${r.room_code}</b></div><button id="ludoCopyCode" data-copy-room="${r.room_code}">COPY CODE</button></div><div class="ludo-room-status">${turnText}</div>${boardHtml}<div class="ludo-player-list">${playerHtml}</div><div class="ludo-dice-panel"><div class="ludo-dice">${r.dice_value||'🎲'}</div><button class="arcade-primary" id="ludoRoll" ${r.status!=='playing'||r.current_turn_user_id!==user.id||r.dice_value!==null?'disabled':''}>ROLL DICE</button><p>${actionText}</p></div><button class="arcade-secondary" id="ludoBackLobby">Back to lobby</button>`;
 }catch(e){const p=document.getElementById('ludoRoomPanel');if(p)p.innerHTML='<p class="arcade-status">'+escapeUi(e.message||'Could not load room')+'</p>';}
 finally{ludoRefreshBusy=false;}
}
async function ludoRoll(){const {error}=await window.mastiSupabase.rpc('ludo_roll_dice',{p_room_id:ludoRoomId});if(error)throw error;await refreshLudoRoom();}
async function ludoMovePiece(i){const {error}=await window.mastiSupabase.rpc('ludo_move_piece',{p_room_id:ludoRoomId,p_piece_index:i});if(error)throw error;await refreshLudoRoom();}
function ludoBackLobby(){ludoRoomId=null;if(ludoChannel){window.mastiSupabase.removeChannel(ludoChannel);ludoChannel=null;}const panel=document.getElementById('ludoRoomPanel'),lobby=document.getElementById('ludoLobby');if(panel)panel.hidden=true;if(lobby)lobby.hidden=false;}
function luckyGameBestKey(){return 'masti_lucky_game_best';}
function renderLuckyGameBoard(){
 const board=document.getElementById('luckyGameBoard');if(!board)return;
 board.innerHTML='<div class="lucky-game-grid">'+Array.from({length:9},(_,i)=>'<button type="button" class="lucky-game-cell '+(i===luckyGameTarget?'target':'')+'" data-lucky-target="'+i+'" aria-label="'+(i===luckyGameTarget?'Tap glowing gift':'Empty tile')+'">'+(i===luckyGameTarget?'<span class="lucky-target-glow">🎁</span>':'<span class="lucky-empty-star">✦</span>')+'</button>').join('')+'</div>';
}
function finishLuckyGame(){
 if(luckyGameInterval){clearInterval(luckyGameInterval);luckyGameInterval=null;}
 const best=Number(localStorage.getItem(luckyGameBestKey())||0),newBest=Math.max(best,luckyGameScore);
 localStorage.setItem(luckyGameBestKey(),String(newBest));
 const time=document.getElementById('luckyGameTime'),score=document.getElementById('luckyGameScore'),bestNode=document.getElementById('luckyGameBest'),board=document.getElementById('luckyGameBoard'),msg=document.getElementById('luckyGameMessage');
 if(time)time.textContent='0s';if(score)score.textContent=String(luckyGameScore);if(bestNode)bestNode.textContent=String(newBest);
 const fill=document.getElementById('luckyTimerFill');if(fill)fill.style.width='0%';
 if(board)board.innerHTML='<div class="lucky-game-ready lucky-game-result"><span>🏁</span><b>TIME IS UP!</b><strong>'+luckyGameScore+' <small>GIFTS CAUGHT</small></strong><button type="button" class="pill-btn" id="startLuckyGame">PLAY AGAIN <span>↻</span></button></div>';
 if(msg)msg.textContent=luckyGameScore>best?'🏆 NEW PERSONAL BEST! You are on fire!':'✨ Great round! One more try to beat your best.';
}
function startLuckyGame(){
 if(luckyGameInterval)clearInterval(luckyGameInterval);
 luckyGameScore=0;luckyGameTime=30;luckyGameTarget=Math.floor(Math.random()*9);
 const score=document.getElementById('luckyGameScore'),time=document.getElementById('luckyGameTime'),best=document.getElementById('luckyGameBest'),msg=document.getElementById('luckyGameMessage');
 if(score)score.textContent='0';if(time)time.textContent='30s';if(best)best.textContent=localStorage.getItem(luckyGameBestKey())||'0';if(msg)msg.textContent='⚡ Go! Catch the glowing gift!';
 const fill=document.getElementById('luckyTimerFill');if(fill)fill.style.width='100%';renderLuckyGameBoard();
 luckyGameInterval=setInterval(()=>{luckyGameTime--;const t=document.getElementById('luckyGameTime'),fill=document.getElementById('luckyTimerFill');if(t)t.textContent=luckyGameTime+'s';if(fill)fill.style.width=(luckyGameTime/30*100)+'%';if(luckyGameTime<=0)finishLuckyGame();},1000);
}
async function loadLuckyGiftGame(){
 const shop=document.getElementById('luckyGameShop');if(!shop)return;
 const best=document.getElementById('luckyGameBest');if(best)best.textContent=localStorage.getItem(luckyGameBestKey())||'0';
 try{
  const c=window.mastiSupabase,u=await getCurrentUser();
  const [{data:items,error},{data:owned,error:ownedError},{data:wallet,error:walletError}]=await Promise.all([
   c.from('lucky_game_cosmetics').select('item_id,item_name,item_emoji,price_gems,description').eq('is_active',true).order('display_order'),
   c.from('user_lucky_game_cosmetics').select('item_id').eq('user_id',u.id),
   c.from('gem_wallets').select('balance_gems').eq('user_id',u.id).maybeSingle()
  ]);
  if(error)throw error;if(ownedError)throw ownedError;if(walletError)throw walletError;
  const have=new Set((owned||[]).map(x=>x.item_id)),balance=Number(wallet?.balance_gems||0);
  const walletNode=document.getElementById('luckyGameWallet');if(walletNode)walletNode.textContent='Your balance: '+balance.toLocaleString('en-IN')+' Gems';
  shop.innerHTML=(items||[]).map(x=>'<article class="lucky-game-shop-item"><div class="lucky-shop-art">'+escapeUi(x.item_emoji)+'</div><b>'+escapeUi(x.item_name)+'</b><small>'+escapeUi(x.description)+'</small><button type="button" class="pill-btn" data-buy-lucky-style="'+escapeUi(x.item_id)+'" '+(have.has(x.item_id)?'disabled':'')+'>'+(have.has(x.item_id)?'✓ IN COLLECTION':'UNLOCK · '+Number(x.price_gems).toLocaleString('en-IN')+' 💎')+'</button></article>').join('')||'No styles available right now.';
 }catch(e){shop.textContent='Game shop unavailable: '+(e.message||'Please try again later.');}
}
async function buyLuckyGameStyle(itemId,button){
 if(!itemId||!button)return;button.disabled=true;button.textContent='Processing…';
 try{
  const {data,error}=await window.mastiSupabase.rpc('buy_lucky_game_cosmetic',{p_item_id:itemId});if(error)throw error;
  const row=Array.isArray(data)?data[0]:data;if(!row)throw new Error('Purchase could not be confirmed.');
  say(row.already_owned?'You already own this style.':row.item_name+' unlocked!');
  await loadLuckyGiftGame();
 }catch(e){button.disabled=false;button.textContent='Try again';say(e.message||'Could not buy this style.');}
}
let catcherInterval=null,catcherScore=0,catcherTime=45,catcherLives=3,catcherLane=1,catcherRows=[],catcherCombo=0,catcherTick=0;
function catcherBestKey(){return 'masti_gift_catcher_best';}
function renderCatcherBoard(){
 const board=document.getElementById('catcherBoard');if(!board)return;
 const cells=catcherRows.map((row,r)=>row.map((item,c)=>'<div class="catcher-cell">'+(item==='gift'?'<span class="falling-gift">🎁</span>':item==='bomb'?'<span class="falling-bomb">💣</span>':'')+'</div>').join('')).join('');
 board.innerHTML='<div class="catcher-grid">'+cells+'</div><div class="catcher-basket-row">'+[0,1,2].map(c=>'<div class="catcher-basket-cell">'+(c===catcherLane?'<span class="catcher-basket">🧺</span>':'')+'</div>').join('')+'</div>';
}
function finishGiftCatcher(reason){
 if(catcherInterval){clearInterval(catcherInterval);catcherInterval=null;}
 const best=Number(localStorage.getItem(catcherBestKey())||0),record=Math.max(best,catcherScore);localStorage.setItem(catcherBestKey(),String(record));
 const board=document.getElementById('catcherBoard'),combo=document.getElementById('catcherCombo');
 const score=document.getElementById('catcherScore'),time=document.getElementById('catcherTime'),lives=document.getElementById('catcherLives'),bestNode=document.getElementById('catcherBest');
 if(score)score.textContent=String(catcherScore);if(time)time.textContent=catcherTime+'s';if(lives)lives.textContent='❤️'.repeat(catcherLives)+'🖤'.repeat(3-catcherLives);if(bestNode)bestNode.textContent=String(record);
 if(board)board.innerHTML='<div class="catcher-ready catcher-result"><span>'+(reason==='time'?'🏁':'💥')+'</span><b>'+(reason==='time'?'TIME UP!':'GAME OVER!')+'</b><strong>'+catcherScore+' POINTS</strong><small>'+(catcherScore>best?'🏆 NEW PERSONAL BEST!':'Best score: '+record)+'</small><button type="button" class="pill-btn" id="startGiftCatcher">PLAY AGAIN</button></div>';
 if(combo)combo.textContent=catcherScore>best?'🏆 New record! You are the Gift Catcher champion!':'✨ Nice try! One more round?';
}
function catcherStep(){
 catcherRows.shift();catcherRows.push(['','','']);
 const lane=Math.floor(Math.random()*3),kind=Math.random()<.76?'gift':'bomb';catcherRows[0][lane]=kind;
 const bottom=catcherRows[catcherRows.length-1][catcherLane];
 if(bottom==='gift'){catcherScore+=10;catcherCombo++;if(catcherCombo>0&&catcherCombo%5===0){catcherScore+=25;const combo=document.getElementById('catcherCombo');if(combo)combo.textContent='🔥 '+catcherCombo+' COMBO! +25 BONUS';}}
 else if(bottom==='bomb'){catcherLives--;catcherCombo=0;const combo=document.getElementById('catcherCombo');if(combo)combo.textContent='💥 Bomb! Watch out!';}
 else {catcherCombo=0;}
 const score=document.getElementById('catcherScore'),lives=document.getElementById('catcherLives');if(score)score.textContent=String(catcherScore);if(lives)lives.textContent='❤️'.repeat(catcherLives)+'🖤'.repeat(3-catcherLives);
 renderCatcherBoard();if(catcherLives<=0)finishGiftCatcher('lives');
}
function startGiftCatcher(){
 if(catcherInterval)clearInterval(catcherInterval);
 catcherScore=0;catcherTime=45;catcherLives=3;catcherLane=1;catcherCombo=0;catcherTick=0;catcherRows=Array.from({length:5},()=>['','','']);
 const score=document.getElementById('catcherScore'),time=document.getElementById('catcherTime'),lives=document.getElementById('catcherLives'),best=document.getElementById('catcherBest'),combo=document.getElementById('catcherCombo');
 if(score)score.textContent='0';if(time)time.textContent='45s';if(lives)lives.textContent='❤️❤️❤️';if(best)best.textContent=localStorage.getItem(catcherBestKey())||'0';if(combo)combo.textContent='🎁 Catch gifts · Dodge bombs · Build combos!';
 renderCatcherBoard();
 catcherInterval=setInterval(()=>{catcherTick++;if(catcherTick%2===0){catcherTime--;const t=document.getElementById('catcherTime');if(t)t.textContent=catcherTime+'s';catcherStep();if(catcherTime<=0&&catcherInterval)finishGiftCatcher('time');}},500);
}
function moveCatcher(delta){
 if(!catcherInterval)return;catcherLane=Math.max(0,Math.min(2,catcherLane+delta));renderCatcherBoard();
}
function setLuckyMode(mode){
 const dash=document.getElementById('luckyDashMode'),catcher=document.getElementById('luckyCatcherMode');
 if(!dash||!catcher)return;const isCatcher=mode==='catcher';dash.hidden=isCatcher;catcher.hidden=!isCatcher;
 document.querySelectorAll('[data-lucky-mode]').forEach(b=>b.classList.toggle('active',b.dataset.luckyMode===mode));
 if(isCatcher){const best=document.getElementById('catcherBest');if(best)best.textContent=localStorage.getItem(catcherBestKey())||'0';}
 if(catcherInterval&&!isCatcher){clearInterval(catcherInterval);catcherInterval=null;}
}
async function loadLikeDirectory(mode){
 const node=document.getElementById('likeDirectory');if(!node)return;
 node.textContent='Loading members…';
 try{
  const c=window.mastiSupabase,u=await getCurrentUser();
  const col=mode==='likeme'?'liker_id':'liked_id';
  const filter=mode==='likeme'?'liked_id':'liker_id';
  const {data:rows,error}=await c.from('profile_likes').select('liker_id,liked_id,created_at').eq(filter,u.id).order('created_at',{ascending:false}).limit(100);
  if(error)throw error;
  const ids=[...new Set((rows||[]).map(x=>x[col]).filter(Boolean))];
  if(!ids.length){node.innerHTML='<p class="owner-muted">No members to show yet.</p>';return;}
  const {data:profiles,error:pe}=await c.from('profiles').select('id,display_name,region,avatar_url').in('id',ids);
  if(pe)throw pe;
  const map=new Map((profiles||[]).map(p=>[p.id,p]));
  node.innerHTML=ids.map(id=>map.has(id)?memberRow(map.get(id),false):'').join('')||'<p class="owner-muted">No member profiles available.</p>';
 }catch(e){node.innerHTML='<p class="owner-muted">'+escapeUi(e.message||'Could not load members.')+'</p>';}
}
async function submitFeedback(){
 const status=document.getElementById('feedbackStatus'),button=document.getElementById('submitFeedbackButton');
 const category=document.getElementById('feedbackCategory')?.value||'general',message=document.getElementById('feedbackText')?.value.trim()||'';
 if(!status)return;
 if(message.length<5||message.length>2000){status.textContent='Please enter 5–2000 characters.';return;}
 const client=window.mastiSupabase;
 if(!client){status.textContent='Connection unavailable. Please try again.';return;}
 const file=document.getElementById('paymentScreenshot')?.files?.[0]||null;
 const utr=document.getElementById('paymentUtr')?.value.trim()||'';
 const paymentDate=document.getElementById('paymentDate')?.value||'';
 const paymentTime=document.getElementById('paymentTime')?.value||'';
 if(category==='payment'){
  if(!file){status.textContent='Please upload your payment screenshot.';return;}
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)){status.textContent='Use a JPG, PNG or WEBP screenshot.';return;}
  if(file.size>5*1024*1024){status.textContent='Screenshot must be 5 MB or smaller.';return;}
  if(utr.length<6||utr.length>100){status.textContent='Enter a valid UTR / transaction ID.';return;}
  if(!paymentDate||!paymentTime){status.textContent='Payment date and time are required.';return;}
 }
 if(button){button.disabled=true;button.textContent='Submitting…';}
 let uploadedPath=null;
 try{
  const {data:{user},error:userError}=await client.auth.getUser();
  if(userError||!user)throw new Error('Please sign in again.');
  if(category==='payment'){
   const ext=file.type==='image/png'?'png':file.type==='image/webp'?'webp':'jpg';
   uploadedPath=user.id+'/'+(crypto.randomUUID?crypto.randomUUID():Date.now())+'.'+ext;
   const {error:uploadError}=await client.storage.from('payment-complaints').upload(uploadedPath,file,{contentType:file.type,upsert:false});
   if(uploadError)throw uploadError;
  }
  const {data,error}=await client.rpc('submit_user_feedback',{
   p_category:category,p_message:message,p_payment_utr:category==='payment'?utr:null,
   p_payment_date:category==='payment'?paymentDate:null,p_payment_time:category==='payment'?paymentTime:null,
   p_screenshot_path:uploadedPath
  });
  if(error)throw error;
  document.getElementById('feedbackText').value='';
  ['paymentScreenshot','paymentUtr','paymentDate','paymentTime'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  status.textContent='Complaint submitted successfully. Reference: '+String(data).slice(0,8);
 }catch(e){
  if(uploadedPath){try{await client.storage.from('payment-complaints').remove([uploadedPath]);}catch(_){}}
  status.textContent='Could not submit feedback: '+(e.message||'Please try again.');
 }finally{if(button){button.disabled=false;button.textContent='Submit Feedback';}}
}
async function loadBlocklist(){const node=document.getElementById('blocklistRows');if(!node)return;try{const c=window.mastiSupabase,u=await getCurrentUser();const {data:rows,error}=await c.from('user_blocks').select('blocked_user_id,created_at').eq('blocker_user_id',u.id).order('created_at',{ascending:false});if(error)throw error;if(!rows?.length){node.innerHTML='<p class="owner-muted">Your blocklist is empty.</p>';return;}const ids=rows.map(x=>x.blocked_user_id),{data:profiles,error:pe}=await c.from('profiles').select('id,display_name').in('id',ids);if(pe)throw pe;const map=new Map((profiles||[]).map(x=>[x.id,x]));node.innerHTML=rows.map(x=>{const p=map.get(x.blocked_user_id)||{display_name:'Member'};return '<article class="list-row"><div class="list-main"><b>'+escapeLiveText(p.display_name)+'</b><small>Blocked member</small></div><button class="pill-btn" data-unblock-user="'+x.blocked_user_id+'">Unblock</button></article>';}).join('');}catch(e){node.textContent='Could not load blocklist: '+(e.message||'Please try again.');}}
async function blockMember(userId){if(!userId||!confirm('Block this member? You can unblock them from Settings → Blocklist.'))return;try{const {error}=await window.mastiSupabase.rpc('block_user',{p_user_id:userId});if(error)throw error;say('Member blocked.');if(current==='creatorprofile')render('blocklist');}catch(e){say('Could not block member: '+e.message);}}
async function unblockMember(userId){try{const {error}=await window.mastiSupabase.rpc('unblock_user',{p_user_id:userId});if(error)throw error;await loadBlocklist();say('Member unblocked.');}catch(e){say('Could not unblock member: '+e.message);}}
async function loadCallHistory(){
 const node=document.getElementById('callHistoryList');if(!node)return;
 node.textContent='Loading call history…';
 try{
  const c=window.mastiSupabase;
  await getCurrentUser();
  const {data:rows,error}=await c.rpc('get_my_call_history');
  if(error)throw error;
  if(!rows?.length){node.innerHTML='<p class="owner-muted">No video calls yet.</p>';return;}
  node.innerHTML=rows.map(row=>{
   const state={requested:'Requested',accepted:'Connected',ended:'Ended',rejected:'Declined',expired:'Missed'}[row.call_status]||'Call';
   const when=new Date(row.call_created_at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'});
   const p={display_name:row.other_display_name||'Member',avatar_url:row.other_avatar_url};
   return '<article class="call-history-row">'+avatarMarkup(p,'call-history-avatar')+'<div class="call-history-main"><b>'+escapeUi(p.display_name)+'</b><small>Video call · '+when+'</small></div><span class="call-history-status '+escapeUi(row.call_status)+'">'+state+'</span></article>';
  }).join('');
 }catch(e){node.innerHTML='<p class="owner-muted">'+escapeUi(e.message||'Could not load call history.')+'</p>';}
}
function escapeUi(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function getCurrentUser(){const c=window.mastiSupabase;if(!c)throw new Error('Supabase unavailable');const {data:{user},error}=await c.auth.getUser();if(error||!user)throw new Error('Please log in again');return user;}
function avatarMarkup(p,extra=''){const name=escapeUi(p?.display_name||'Member');let url='';if(p?.avatar_url){const c=window.mastiSupabase;url=c.storage.from('avatars').getPublicUrl(p.avatar_url).data.publicUrl;}return '<div class="account-avatar '+extra+'">'+(url?'<img src="'+escapeUi(url)+'" alt="'+name+' profile photo" loading="lazy">':'<span>'+escapeUi((p?.display_name||'M').trim().charAt(0).toUpperCase())+'</span>')+'</div>';}
function memberRow(p,followed=false){return '<article class="list-row">'+avatarMarkup(p)+'<div class="list-main"><b>'+escapeUi(p.display_name||'Member')+'</b><small>'+escapeUi(p.region||'Masti Masala Pro')+'</small></div><button class="pill-btn" data-open-chat="'+p.id+'" data-member-name="'+escapeUi(p.display_name||'Member')+'">Message</button><button class="pill-btn" data-follow-user="'+p.id+'" data-followed="'+(followed?'yes':'no')+'">'+(followed?'Unfollow':'Follow')+'</button></article>';}
async function loadFollowPeople(term=''){
 const people=document.getElementById('peopleList'),following=document.getElementById('followingList');if(!people||!following)return;
 try{const c=window.mastiSupabase,u=await getCurrentUser();const [{data:profiles,error},{data:rels,error:relError}]=await Promise.all([c.from('profiles').select('id,display_name,region,avatar_url').neq('id',u.id).order('created_at',{ascending:false}).limit(60),c.from('user_follows').select('following_id').eq('follower_id',u.id)]);
 if(error)throw error;if(relError)throw relError;const ids=new Set((rels||[]).map(x=>x.following_id));let list=(profiles||[]).filter(p=>(p.display_name||'').toLowerCase().includes(term.toLowerCase()));people.innerHTML=list.length?list.map(p=>memberRow(p,ids.has(p.id))).join(''):'<p class="owner-muted">No members found.</p>';
 const followed=(profiles||[]).filter(p=>ids.has(p.id));following.innerHTML=followed.length?followed.map(p=>memberRow(p,true)).join(''):'<p class="owner-muted">You are not following anyone yet.</p>';
 }catch(e){people.innerHTML=following.innerHTML='<p class="owner-muted">'+escapeUi(e.message)+'</p>';}
}
async function loadSearchPeople(term=''){
 const node=document.getElementById('globalPeopleResults');if(!node)return;
 node.innerHTML='<div class="search-loading"><span>✦</span> Finding people…</div>';
 try{const c=window.mastiSupabase,u=await getCurrentUser();const [{data:profiles,error},{data:rels,error:relError}]=await Promise.all([c.from('profiles').select('id,display_name,region,avatar_url').neq('id',u.id).order('created_at',{ascending:false}).limit(100),c.from('user_follows').select('following_id').eq('follower_id',u.id)]);
 if(error)throw error;if(relError)throw relError;
 const ids=new Set((rels||[]).map(x=>x.following_id));const q=String(term||'').trim().toLowerCase();const list=(profiles||[]).filter(p=>!q||(p.display_name||'').toLowerCase().includes(q)||(p.region||'').toLowerCase().includes(q));
 node.innerHTML=list.length?list.map(p=>'<article class="search-person-row">'+avatarMarkup(p,'search-person-avatar')+'<div class="search-person-info"><b>'+escapeUi(p.display_name||'Member')+'</b><small>'+escapeUi(p.region||'Masti Masala Pro')+'</small></div><div class="search-person-actions"><button class="search-message-btn" data-open-chat="'+p.id+'" data-member-name="'+escapeUi(p.display_name||'Member')+'">Message</button><button class="search-follow-btn" data-follow-user="'+p.id+'" data-followed="'+(ids.has(p.id)?'yes':'no')+'">'+(ids.has(p.id)?'Following':'Follow')+'</button></div></article>').join(''):'<div class="search-empty"><span>⌕</span><b>No people found</b><small>Try another display name or region</small></div>';
 }catch(e){node.innerHTML='<p class="owner-muted">'+escapeUi(e.message)+'</p>';}
}
async function loadAppNotifications(){
 const node=document.getElementById('appNotificationsList');if(!node)return;
 try{
  const c=window.mastiSupabase,u=await getCurrentUser();
  const {data:rows,error}=await c.from('app_notifications').select('id,actor_user_id,event_type,title,body,reference_id,created_at,read_at').eq('recipient_user_id',u.id).order('created_at',{ascending:false}).limit(80);
  if(error)throw error;
  if(!rows?.length){node.innerHTML='<div class="video-messages-empty"><span>🔔</span><b>No notifications yet</b><small>Messages, new followers, gifts and private call updates will appear here.</small></div>';return;}
  const ids=[...new Set(rows.map(x=>x.actor_user_id).filter(Boolean))];
  const {data:profiles,error:profileError}=ids.length?await c.from('profiles').select('id,display_name,avatar_url').in('id',ids):{data:[],error:null};
  if(profileError)throw profileError;
  const people=new Map((profiles||[]).map(x=>[x.id,x]));
  node.innerHTML='<div class="video-inbox-toolbar"><span>'+rows.filter(x=>!x.read_at).length+' unread</span><button type="button" id="markAllNotificationsRead">Mark all read</button></div><div class="app-notification-list">'+rows.map(x=>{
   const p=people.get(x.actor_user_id)||{display_name:'Masti Masala Pro'};
   const date=new Date(x.created_at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'});
   const canChat=!!x.actor_user_id&&['message','follow','live_gift','party_gift','intimacy_level'].includes(x.event_type);
   return '<article class="app-notification-row '+(x.read_at?'read':'unread')+'">'+avatarMarkup(p,'app-notification-avatar')+'<div class="app-notification-copy"><b>'+escapeUi(x.title)+'</b><small>'+escapeUi(x.body)+'</small><small>'+date+'</small><div class="app-notification-actions">'+(canChat?'<button type="button" data-notification-chat="'+x.actor_user_id+'" data-notification-name="'+escapeUi(p.display_name||'Member')+'">Message</button>':'')+(!x.read_at?'<button type="button" data-notification-read="'+x.id+'">Mark read</button>':'')+'</div></div><span class="app-notification-dot">'+(x.read_at?'':'●')+'</span></article>';
  }).join('')+'</div>';
 }catch(e){node.innerHTML='<div class="video-messages-empty"><span>⚠️</span><b>Notifications unavailable</b><small>'+escapeUi(e.message||'Please try again later.')+'</small></div>';}
}
async function markAppNotificationRead(id){
 try{const {error}=await window.mastiSupabase.from('app_notifications').update({read_at:new Date().toISOString()}).eq('id',id);if(error)throw error;await loadAppNotifications();}
 catch(e){say('Could not update notification: '+e.message);}
}
async function markAllAppNotificationsRead(){
 try{const u=await getCurrentUser();const {error}=await window.mastiSupabase.from('app_notifications').update({read_at:new Date().toISOString()}).eq('recipient_user_id',u.id).is('read_at',null);if(error)throw error;await loadAppNotifications();}
 catch(e){say('Could not mark notifications read: '+e.message);}
}
async function loadInbox(){
 const node=document.getElementById('inboxList');if(!node)return;node.textContent='Loading conversations…';
 try{const c=window.mastiSupabase,u=await getCurrentUser();const {data:rows,error}=await c.from('direct_messages').select('sender_id,recipient_id,body,created_at').or('sender_id.eq.'+u.id+',recipient_id.eq.'+u.id).order('created_at',{ascending:false}).limit(200);if(error)throw error;
 const latest=new Map();for(const m of rows||[]){const other=m.sender_id===u.id?m.recipient_id:m.sender_id;if(!latest.has(other))latest.set(other,m);}
 const ids=[...latest.keys()];if(!ids.length){node.innerHTML='<p class="owner-muted">No messages yet. Open Follow and message a member.</p>';return;}
 const {data:profiles,error:pe}=await c.from('profiles').select('id,display_name,region,avatar_url').in('id',ids);if(pe)throw pe;const map=new Map((profiles||[]).map(p=>[p.id,p]));
 node.innerHTML=ids.map(id=>{const p=map.get(id)||{display_name:'Member'},m=latest.get(id);return '<article class="list-row">'+avatarMarkup(p)+'<div class="list-main"><b>'+escapeUi(p.display_name)+'</b><small>'+escapeUi(chatInboxPreview(m.body))+'</small></div><button class="pill-btn" data-open-chat="'+id+'" data-member-name="'+escapeUi(p.display_name)+'">Open</button></article>';}).join('');
 }catch(e){node.innerHTML='<p class="owner-muted">'+escapeUi(e.message)+'</p>';}
}
async function loadChatThread(){
 const node=document.getElementById('chatMessages'),heading=document.getElementById('chatHeading');if(!node||!activeChatUser)return;
 if(heading)heading.textContent='Chat · '+activeChatName;
 if(!chatThreadRefreshTimer)chatThreadRefreshTimer=setInterval(()=>{if(current==='chat'&&activeChatUser)loadChatThread();else{clearInterval(chatThreadRefreshTimer);chatThreadRefreshTimer=null;}},6000);
 try{
  const c=window.mastiSupabase,u=await getCurrentUser();
  const {data:chatProfiles,error:profileError}=await c.from('profiles').select('id,display_name,avatar_url').in('id',[u.id,activeChatUser]);if(profileError)throw profileError;
  const profileMap=new Map((chatProfiles||[]).map(p=>[p.id,p]));
  const peerProfile=profileMap.get(activeChatUser)||{display_name:activeChatName};
  const topBrand=document.querySelector('.brand-mark');
  if(topBrand){
   const initial=String(peerProfile.display_name||activeChatName||'M').trim().charAt(0).toUpperCase()||'M';
   const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#9b63bd"/><stop offset="1" stop-color="#342044"/></linearGradient></defs><circle cx="50" cy="50" r="49" fill="url(#g)"/><text x="50" y="63" text-anchor="middle" font-family="Arial,sans-serif" font-size="48" font-weight="700" fill="#fff0c8">'+initial+'</text></svg>';
   const fallback='data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg);
   const photo=peerProfile.avatar_url?c.storage.from('avatars').getPublicUrl(peerProfile.avatar_url).data.publicUrl:'';
   topBrand.classList.add('chat-peer-mark');topBrand.alt=peerProfile.display_name||activeChatName||'Chat member';topBrand.onerror=()=>{topBrand.onerror=null;topBrand.src=fallback;};topBrand.src=photo||fallback;
  }
  const {data,error}=await c.from('direct_messages').select('id,sender_id,recipient_id,body,created_at').or('and(sender_id.eq.'+u.id+',recipient_id.eq.'+activeChatUser+'),and(sender_id.eq.'+activeChatUser+',recipient_id.eq.'+u.id+')').order('created_at',{ascending:true}).limit(200);if(error)throw error;
  const rows=data||[];
  node.innerHTML=(await Promise.all(rows.map(async m=>{
   const mine=m.sender_id===u.id;
   const sender=m.sender_id==='0b239fc0-931b-4fb1-98a9-0b88e4ec8eed'?{display_name:'Masti Masala Pro AI System'}:(profileMap.get(m.sender_id)||{display_name:mine?'You':activeChatName});
   const time=new Date(m.created_at).toLocaleString('en-IN',{hour:'2-digit',minute:'2-digit'});
   const sticker=parseChatSticker(m.body);
   const media=parseChatMedia(m.body);
   let content='';
   if(sticker) content='<div class="direct-chat-sticker">'+escapeUi(sticker.emoji)+'</div>';
   else if(media){
    const {data:signed,error:signedError}=await c.storage.from('chat-media').createSignedUrl(media.path,3600);
    if(signedError) content='<span class="direct-chat-media-error">Attachment unavailable</span>';
    else if(media.kind==='image') content='<a class="direct-chat-media-link" href="'+escapeUi(signed.signedUrl)+'" target="_blank" rel="noopener"><img class="direct-chat-media-image" src="'+escapeUi(signed.signedUrl)+'" alt="Shared photo" loading="lazy"></a>';
    else if(media.kind==='audio') content='<audio class="direct-chat-media-audio" controls preload="metadata"><source src="'+escapeUi(signed.signedUrl)+'" type="'+escapeUi(media.type)+'"></audio>';
    else content='<video class="direct-chat-media-video" controls playsinline preload="metadata"><source src="'+escapeUi(signed.signedUrl)+'" type="'+escapeUi(media.type)+'"></video>';
   }else content='<span>'+escapeUi(m.body)+'</span>';
   return '<div class="direct-chat-message '+(mine?'mine':'theirs')+'">'+(mine?'':'<div class="direct-chat-avatar">'+avatarMarkup(sender,'chat-avatar')+'</div>')+'<div class="direct-chat-bubble '+(mine?'mine':'theirs')+(media?' has-media':'')+'">'+content+'<small>'+time+'</small></div></div>';
  }))).join('')||'<div class="direct-chat-empty"><span>✉</span><b>Start your conversation</b><small>Send a message or share a photo.</small></div>';
  node.scrollTop=node.scrollHeight;
 }catch(e){node.innerHTML='<p class="owner-muted">'+escapeUi(e.message||'Could not load messages.')+'</p>';}
}
const CHAT_MEDIA_PREFIX='__MASTI_CHAT_MEDIA__:';
const CHAT_STICKER_PREFIX='__MASTI_CHAT_STICKER__:';
function parseChatSticker(body){
 if(typeof body!=='string'||!body.startsWith(CHAT_STICKER_PREFIX))return null;
 const emoji=body.slice(CHAT_STICKER_PREFIX.length);
 return emoji&&emoji.length<=16?{emoji}:null;
}
function chatInboxPreview(body){
 const sticker=parseChatSticker(body);if(sticker)return '✨ Sticker '+sticker.emoji;
 const media=parseChatMedia(body);if(media)return media.kind==='image'?'📷 Photo':media.kind==='audio'?'🎙 Voice message':'🎬 Video';
 return String(body||'').slice(0,90);
}
async function sendChatSticker(emoji){
 if(!activeChatUser||!emoji)return;
 try{const c=window.mastiSupabase,u=await getCurrentUser();const {error}=await c.from('direct_messages').insert({sender_id:u.id,recipient_id:activeChatUser,body:CHAT_STICKER_PREFIX+emoji});if(error)throw error;const tray=document.getElementById('chatStickerTray');if(tray)tray.hidden=true;await loadChatThread();}
 catch(e){say('Sticker not sent: '+(e.message||'Please try again.'));}
}
function parseChatMedia(body){
 if(typeof body!=='string'||!body.startsWith(CHAT_MEDIA_PREFIX))return null;
 try{const media=JSON.parse(body.slice(CHAT_MEDIA_PREFIX.length));if(!media||typeof media.path!=='string'||!['image','video','audio'].includes(media.kind))return null;return media;}catch(_){return null;}
}
async function sendChatAttachment(file){
 if(!file||!activeChatUser)return;
 const allowed=['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','video/quicktime','audio/webm','audio/mp4','audio/ogg','audio/aac','audio/mpeg'];
 if(!allowed.includes(file.type)){say('Choose a JPG, PNG, WEBP, GIF or supported video.');return;}
 if(file.size>15*1024*1024){say('File must be 15 MB or smaller.');return;}
 const button=document.getElementById('chatAttachButton');if(button){button.disabled=true;button.textContent='…';}
 let uploadedPath=null;
 try{
  const c=window.mastiSupabase,u=await getCurrentUser();
  const ext=(file.name.split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8)||'bin';
  const path=u.id+'/'+activeChatUser+'/'+(crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2))+'.'+ext;
  const {error:uploadError}=await c.storage.from('chat-media').upload(path,file,{cacheControl:'3600',upsert:false,contentType:file.type});
  if(uploadError)throw uploadError;
  uploadedPath=path;
  const media={path,kind:file.type.startsWith('image/')?'image':file.type.startsWith('audio/')?'audio':'video',type:file.type,name:file.name};
  const {error}=await c.from('direct_messages').insert({sender_id:u.id,recipient_id:activeChatUser,body:CHAT_MEDIA_PREFIX+JSON.stringify(media)});
  if(error)throw error;
  await loadChatThread();say('Attachment sent.');
 }catch(e){
  if(uploadedPath){try{await window.mastiSupabase.storage.from('chat-media').remove([uploadedPath]);}catch(_){}}
  say('Attachment not sent: '+(e.message||'Please try again.'));
 }finally{
  const input=document.getElementById('chatAttachmentInput');if(input)input.value='';
  if(button){button.disabled=false;button.textContent='▧';}
 }
}
 
let chatSelectedGiftId=null,chatGiftRecipientLiveRoomId=null,chatCallSessionId=null,chatCallPoll=null,chatCallRoom=null,chatRecordingStream=null,chatMediaRecorder=null,chatVoiceChunks=[];
function closeChatFeatureOverlays(){document.querySelectorAll('#chatGiftOverlay,#chatCallOverlay').forEach(x=>x.hidden=true);}
async function openChatGiftPicker(){
 const overlay=document.getElementById('chatGiftOverlay'),grid=document.getElementById('chatGiftGrid'),balance=document.getElementById('chatGiftBalance'),status=document.getElementById('chatGiftStatus'),send=document.getElementById('chatSendGiftButton');
 if(!overlay||!grid)return;
 overlay.hidden=false;grid.innerHTML='Loading gifts…';if(status)status.textContent='Loading gift catalogue…';chatSelectedGiftId=null;chatGiftRecipientLiveRoomId=null;
 if(send){send.disabled=true;send.textContent='Select a gift';}
 try{
  const c=window.mastiSupabase,u=await getCurrentUser();
  const [{data:gifts,error},{data:wallet,error:we},live]=await Promise.all([
   c.from('gift_catalog').select('id,name,emoji,gem_cost').eq('is_active',true).order('display_order'),
   c.from('gem_wallets').select('balance_gems').eq('user_id',u.id).maybeSingle(),
   callLiveApi({action:'list_live'}).catch(()=>({rooms:[]}))
  ]);
  if(error)throw error;if(we)throw we;
  const room=(live.rooms||[]).find(x=>x.host_user_id===activeChatUser);
  chatGiftRecipientLiveRoomId=room?.id||'offline';
  if(balance)balance.textContent=Number(wallet?.balance_gems||0).toLocaleString('en-IN')+' Gems available';
  grid.innerHTML=(gifts||[]).map(g=>'<button type="button" class="chat-gift-choice" data-chat-gift-pick="'+escapeUi(g.id)+'"><b>'+escapeUi(g.emoji||'🎁')+'</b><span>'+escapeUi(g.name)+'</span><small>'+Number(g.gem_cost).toLocaleString('en-IN')+' Gems</small></button>').join('')||'No gifts available';
  if(status)status.textContent=room?'Host is LIVE. Select a gift to send.':'Host is offline. You can still send a profile gift; it will appear in their gifts inbox.';
  if(send){send.disabled=true;send.textContent='Select a gift';}
 }catch(e){
  chatGiftRecipientLiveRoomId=null;grid.textContent=e.message||'Could not load gifts.';
  if(status)status.textContent='Could not load gifts. Please try again.';
  if(send){send.disabled=true;send.textContent='Unavailable';}
 }
}
async function sendChatGift(){
 const status=document.getElementById('chatGiftStatus'),send=document.getElementById('chatSendGiftButton');
 if(!chatSelectedGiftId||!activeChatUser||!chatGiftRecipientLiveRoomId)return;
 if(send){send.disabled=true;send.textContent='Sending…';}
 try{
  const c=window.mastiSupabase,u=await getCurrentUser(),key='profile-gift-'+crypto.randomUUID();
  const {data,error}=await c.rpc('send_profile_gift',{p_host_user_id:activeChatUser,p_gift_id:chatSelectedGiftId,p_idempotency_key:key});
  if(error)throw error;
  const result=Array.isArray(data)?data[0]:data;
  if(!result?.event_id)throw new Error('Gift delivery could not be confirmed.');
  const {error:messageError}=await c.from('direct_messages').insert({sender_id:u.id,recipient_id:activeChatUser,body:'🎁 Sent '+result.gift_emoji+' '+result.gift_name+' · '+Number(result.gems_spent).toLocaleString('en-IN')+' Gems'});
  if(messageError)console.warn('Gift delivered but chat receipt could not be saved:',messageError);
  if(status)status.textContent='Gift sent! It is saved to the host profile, even when offline.';
  await loadChatThread();setTimeout(()=>{const o=document.getElementById('chatGiftOverlay');if(o)o.hidden=true;},900);
 }catch(e){
  if(status)status.textContent=e.message||'Gift could not be sent.';
  say(e.message||'Gift could not be sent.');
 }finally{
  if(send){send.textContent=chatGiftRecipientLiveRoomId==='offline'?'Send Gift · Offline delivery':'Send Gift';send.disabled=!chatSelectedGiftId||!chatGiftRecipientLiveRoomId;}
 }
}
async function startChatVideoCall(){
 const overlay=document.getElementById('chatCallOverlay'),status=document.getElementById('chatCallStatus'),end=document.getElementById('chatEndCallButton');if(!overlay||!status||!activeChatUser)return;
 overlay.hidden=false;status.textContent='Checking host availability…';if(end)end.hidden=true;
 try{const request=await callLiveApi({action:'request_call',host_user_id:activeChatUser});chatCallSessionId=request.session_id;status.textContent=request.host_is_live?'Calling host… waiting for answer':'Calling host… waiting for answer';
 chatCallPoll=setInterval(async()=>{try{const state=await callLiveApi({action:'call_status',session_id:chatCallSessionId});if(state.status==='accepted'){
 clearInterval(chatCallPoll);chatCallPoll=null;status.textContent='Connecting video…';
 const join=await callLiveApi({action:'join_private',session_id:chatCallSessionId});startPrivateCallTimer(join.accepted_at,'caller');const LK=await getLiveKit();const callRoom=new LK.Room({adaptiveStream:true,dynacast:true});
 callRoom.on('trackSubscribed',track=>{if(track.kind==='video'){const v=document.getElementById('chatCallRemoteVideo');if(v){track.attach(v);v.autoplay=true;v.playsInline=true;v.style.width='100%';v.style.height='100%';v.style.objectFit='cover';v.style.objectPosition='center center';v.play?.().catch(()=>{});}}else if(track.kind==='audio'){const audio=track.attach();audio.autoplay=true;audio.dataset.mastiCallAudio='1';audio.muted=!viewerPrivateSoundEnabled;audio.play?.().catch(()=>{});}});
 callRoom.on('trackUnsubscribed',track=>track.detach());await callRoom.connect(join.livekit_url,join.participant_token);chatCallRoom=callRoom;viewerPrivateSoundEnabled=true;viewerPrivateMicEnabled=true;
 const soundButton=document.getElementById('chatCallSoundToggle'),micButton=document.getElementById('chatCallMicToggle'),giftButton=document.getElementById('chatCallGiftButton');
 if(soundButton){soundButton.onclick=()=>{viewerPrivateSoundEnabled=!viewerPrivateSoundEnabled;document.querySelectorAll('audio[data-masti-call-audio="1"]').forEach(a=>a.muted=!viewerPrivateSoundEnabled);soundButton.textContent=viewerPrivateSoundEnabled?'🔊 Sound On':'🔇 Sound Off';};}
 if(micButton){micButton.onclick=async()=>{try{viewerPrivateMicEnabled=!viewerPrivateMicEnabled;await callRoom.localParticipant.setMicrophoneEnabled(viewerPrivateMicEnabled);micButton.textContent=viewerPrivateMicEnabled?'🎙 Mic On':'🎙 Mic Off';}catch(e){viewerPrivateMicEnabled=!viewerPrivateMicEnabled;say('Microphone unavailable: '+(e.message||'permission denied'));}};}
 if(giftButton)giftButton.onclick=()=>openChatGiftPicker();const callCameraButton=document.getElementById('chatCallCameraToggle'),callFlipButton=document.getElementById('chatCallFlipCamera');if(callCameraButton)callCameraButton.onclick=async()=>{try{const pub=[...callRoom.localParticipant.videoTrackPublications.values()].find(x=>x.track);if(!pub?.track)throw new Error('Camera track unavailable');const enabled=!(pub.track.mediaStreamTrack?.enabled);pub.track.mediaStreamTrack.enabled=enabled;callCameraButton.textContent=enabled?'📷 Camera On':'🚫 Camera Off';}catch(e){say('Camera control failed: '+e.message);}};if(callFlipButton)callFlipButton.onclick=async()=>{try{const pub=[...callRoom.localParticipant.videoTrackPublications.values()].find(x=>x.track);if(pub?.track?.switchCamera)await pub.track.switchCamera();else say('Camera switch is not supported on this device.');}catch(e){say('Camera switch failed: '+e.message);}};
 try{const framedCamera=await mastiOpenFramedCamera(LK);await callRoom.localParticipant.publishTrack(framedCamera,{source:LK.Track.Source.Camera});const callMic=await LK.createLocalAudioTrack({echoCancellation:true,noiseSuppression:true,autoGainControl:true});await callRoom.localParticipant.publishTrack(callMic,{source:LK.Track.Source.Microphone});const localVideo=document.getElementById('chatCallLocalVideo');if(localVideo){framedCamera.attach(localVideo);localVideo.muted=true;localVideo.autoplay=true;localVideo.playsInline=true;localVideo.style.width='100%';localVideo.style.height='100%';localVideo.style.objectFit='cover';localVideo.style.objectPosition='center center';localVideo.play?.().catch(()=>{});}}catch(mediaError){status.textContent='Connected. Camera/microphone permission is needed for two-way video.';}
 if(end)end.hidden=false;if(status)status.textContent='Connected with '+activeChatName;
 }else if(['rejected','ended','expired'].includes(state.status)){clearInterval(chatCallPoll);chatCallPoll=null;status.textContent=state.status==='rejected'?'Host declined the call.':'Call ended or expired.';if(end)end.hidden=false;}
 }catch(e){clearInterval(chatCallPoll);chatCallPoll=null;status.textContent=e.message||'Call connection failed.';if(end)end.hidden=false;}},2500);
 }catch(e){status.textContent=e.message||'Could not start call.';if(end)end.hidden=false;}
}
async function endChatVideoCall(){
 if(chatCallPoll){clearInterval(chatCallPoll);chatCallPoll=null;}const id=chatCallSessionId;chatCallSessionId=null;
 try{if(chatCallRoom){await chatCallRoom.disconnect();chatCallRoom=null;}if(id)await callLiveApi({action:'end_call',session_id:id});stopPrivateCallTimer();}catch(e){console.warn('Chat call end:',e);}
 const overlay=document.getElementById('chatCallOverlay');if(overlay)overlay.hidden=true;['chatCallRemoteVideo','chatCallLocalVideo'].forEach(id=>{const video=document.getElementById(id);if(video){video.pause?.();video.srcObject=null;video.removeAttribute('src');}});
}
async function toggleChatVoiceRecording(){
 const button=document.getElementById('chatVoiceButton'),status=document.getElementById('chatVoiceStatus');
 if(chatMediaRecorder&&chatMediaRecorder.state==='recording'){chatMediaRecorder.stop();if(button)button.textContent='🎙';if(status)status.textContent='Sending voice note…';return;}
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){say('Voice recording is not supported in this browser.');return;}
 try{chatRecordingStream=await navigator.mediaDevices.getUserMedia({audio:true});chatVoiceChunks=[];chatMediaRecorder=new MediaRecorder(chatRecordingStream);
 chatMediaRecorder.ondataavailable=e=>{if(e.data?.size)chatVoiceChunks.push(e.data);};
 chatMediaRecorder.onstop=async()=>{const type=chatMediaRecorder?.mimeType||'audio/webm';const blob=new Blob(chatVoiceChunks,{type});chatRecordingStream?.getTracks().forEach(t=>t.stop());chatRecordingStream=null;chatMediaRecorder=null;chatVoiceChunks=[];if(status)status.textContent='';const file=new File([blob],'voice-note.'+(type.includes('mp4')?'mp4':'webm'),{type});await sendChatAttachment(file);};
 chatMediaRecorder.start();if(button)button.textContent='■';if(status)status.textContent='Recording… tap mic to send';
 }catch(e){chatRecordingStream?.getTracks().forEach(t=>t.stop());chatRecordingStream=null;if(status)status.textContent='';say('Microphone permission was not granted.');}
}
screen.addEventListener('click',async e=>{
 if(e.target.closest('#chatAttachButton')){document.getElementById('chatAttachmentInput')?.click();return;}
 if(e.target.closest('#chatCameraButton')){document.getElementById('chatCameraInput')?.click();return;}
 if(e.target.closest('#chatVideoCameraButton')){document.getElementById('chatVideoCameraInput')?.click();return;}
 if(e.target.closest('#chatEmojiButton')){const t=document.getElementById('chatEmojiTray');if(t)t.hidden=!t.hidden;const st=document.getElementById('chatStickerTray');if(st)st.hidden=true;return;}
 if(e.target.closest('#chatStickerButton')){const t=document.getElementById('chatStickerTray');if(t)t.hidden=!t.hidden;const em=document.getElementById('chatEmojiTray');if(em)em.hidden=true;return;}
 const emoji=e.target.closest('[data-chat-emoji]');if(emoji){const input=document.getElementById('chatMessageInput');if(input){const start=input.selectionStart??input.value.length,end=input.selectionEnd??input.value.length;input.value=input.value.slice(0,start)+emoji.dataset.chatEmoji+input.value.slice(end);input.focus();input.setSelectionRange(start+emoji.dataset.chatEmoji.length,start+emoji.dataset.chatEmoji.length);}return;}
 const sticker=e.target.closest('[data-chat-sticker]');if(sticker){await sendChatSticker(sticker.dataset.chatSticker);return;}
 if(e.target.closest('#chatVoiceButton')){await toggleChatVoiceRecording();return;}
 if(e.target.closest('#chatRechargeButton')){previous='chat';render('gems');return;}
 if(e.target.closest('#chatVideoCallButton')){await startChatVideoCall();return;}
 if(e.target.closest('#chatGiftButton')){await openChatGiftPicker();return;}
 const pick=e.target.closest('[data-chat-gift-pick]');if(pick){chatSelectedGiftId=pick.dataset.chatGiftPick;document.querySelectorAll('[data-chat-gift-pick]').forEach(x=>x.classList.toggle('selected',x===pick));const send=document.getElementById('chatSendGiftButton');if(send){send.disabled=!chatGiftRecipientLiveRoomId;send.textContent=chatGiftRecipientLiveRoomId==='offline'?'Send Gift · Offline delivery':chatGiftRecipientLiveRoomId?'Send Gift':'Host unavailable';}return;}
 if(e.target.closest('#chatSendGiftButton')){await sendChatGift();return;}
 if(e.target.closest('#chatEndCallButton')){await endChatVideoCall();return;}if(e.target.closest('#endViewerPrivateCall')){await endViewerPrivateCall();return;}
 if(e.target.closest('[data-close-chat-feature]')){if(e.target.closest('#chatCallOverlay')&&chatCallSessionId){await endChatVideoCall();}else closeChatFeatureOverlays();return;}
});

async function sendDirectMessage(){
 const input=document.getElementById('chatMessageInput');if(!input||!activeChatUser)return;const body=input.value.trim();if(!body)return;
 try{const c=window.mastiSupabase,u=await getCurrentUser();const {error}=await c.from('direct_messages').insert({sender_id:u.id,recipient_id:activeChatUser,body});if(error)throw error;input.value='';await loadChatThread();}catch(e){say('Message not sent: '+e.message);}
}

screen.addEventListener('click',async e=>{
 const runMove=e.target.closest('[data-runner-move]');if(runMove){if(!runnerTimer)return;runnerLane=Math.max(0,Math.min(2,runnerLane+Number(runMove.dataset.runnerMove)));runnerRender();return;}
 const runAction=e.target.closest('[data-runner-action]');if(runAction){runnerAction=runAction.dataset.runnerAction;runnerRender();return;}
 if(e.target.closest('#runnerStart')){runnerStart();return;}
 if(e.target.closest('#fruitStart')){fruitStart();return;}
 const giftOpen=e.target.closest('[data-open-gift]');if(giftOpen){giftOpenReveal(Number(giftOpen.dataset.openGift));return;}
 if(e.target.closest('#giftOpenAgain')){giftOpenClaimed=false;const stage=document.getElementById('giftOpenStage');if(stage)stage.innerHTML='<div class="giftopen-intro"><span>🎁</span><b>Three gifts. One surprise.</b><small>Choose one box to reveal your reward.</small></div><div class="giftopen-boxes"><button data-open-gift="0">🎁</button><button data-open-gift="1">🎁</button><button data-open-gift="2">🎁</button></div>';const msg=document.getElementById('giftOpenMessage');if(msg)msg.textContent='Choose a mystery gift to begin.';return;}
 if(e.target.closest('#matchReset')){matchScore=0;matchMoves=20;matchTarget=500;matchNewBoard();const msg=document.getElementById('matchMessage');if(msg)msg.textContent='Fresh board! Find your first combo.';return;}
 const match=e.target.closest('[data-match-cell]');if(match){matchSwap(Number(match.dataset.matchCell));return;}
 if(e.target.closest('#ludoCreateRoom')){const status=document.getElementById('ludoStatus');try{if(status)status.textContent='Creating room…';await createLudoRoom();}catch(err){if(status)status.textContent=err.message||'Could not create room';}return;}
 if(e.target.closest('#ludoJoinRoom')){const status=document.getElementById('ludoStatus');try{if(status)status.textContent='Joining room…';await joinLudoRoom();}catch(err){if(status)status.textContent=err.message||'Could not join room';}return;}
 if(e.target.closest('#ludoRoll')){try{await ludoRoll();}catch(err){say(err.message||'Dice roll failed');}return;}
 const piece=e.target.closest('[data-ludo-piece]');if(piece){try{await ludoMovePiece(Number(piece.dataset.ludoPiece));}catch(err){say(err.message||'Token move failed');}return;}
 if(e.target.closest('#ludoBackLobby')){ludoBackLobby();return;}
 const copy=e.target.closest('[data-copy-room]');if(copy){try{await navigator.clipboard.writeText(copy.dataset.copyRoom);say('Room code copied');}catch(_){say('Room code: '+copy.dataset.copyRoom);}return;}
});
screen.addEventListener('pointerdown',e=>{if(e.target.closest('#fruitBoard')){fruitSlicing=true;const f=e.target.closest('[data-fruit]');if(f)fruitHit(f);}});
screen.addEventListener('pointermove',e=>{if(!fruitSlicing)return;const f=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('[data-fruit]');if(f)fruitHit(f);});
window.addEventListener('pointerup',()=>{fruitSlicing=false;});
screen.addEventListener('click',async e=>{
 const more=e.target.closest('#creatorProfileMore');if(more){const menu=document.getElementById('creatorProfileActionMenu');if(menu){menu.hidden=!menu.hidden;more.setAttribute('aria-expanded',String(!menu.hidden));}return;}
 const menuAction=e.target.closest('[data-creator-menu-action]');if(menuAction){const menu=document.getElementById('creatorProfileActionMenu');if(menu)menu.hidden=true;const action=menuAction.dataset.creatorMenuAction;if(action==='cancel')return;const target=activeCreator?.id;if(!target){say('Profile unavailable.');return;}if(action==='report'){window.mastiReportTarget=target;previous='creatorprofile';render('reportuser');return;}if(action==='block'){await blockMember(target);return;}}
 if(!e.target.closest('#creatorProfileActionMenu')&&!e.target.closest('#creatorProfileMore')){const menu=document.getElementById('creatorProfileActionMenu');if(menu&&!menu.hidden){menu.hidden=true;document.getElementById('creatorProfileMore')?.setAttribute('aria-expanded','false');}}
 const modeBtn=e.target.closest('[data-lucky-mode]');if(modeBtn){setLuckyMode(modeBtn.dataset.luckyMode);return;}
 if(e.target.closest('#startGiftCatcher')){startGiftCatcher();return;}
 const moveBtn=e.target.closest('[data-catcher-move]');if(moveBtn){moveCatcher(Number(moveBtn.dataset.catcherMove));return;}
 if(e.target.closest('#startLuckyGame')){startLuckyGame();return;}const luckyTarget=e.target.closest('[data-lucky-target]');if(luckyTarget&&luckyGameInterval){luckyGameScore++;luckyGameTarget=Math.floor(Math.random()*9);const score=document.getElementById('luckyGameScore');if(score)score.textContent=String(luckyGameScore);renderLuckyGameBoard();return;}const luckyBuy=e.target.closest('[data-buy-lucky-style]');if(luckyBuy){await buyLuckyGameStyle(luckyBuy.dataset.buyLuckyStyle,luckyBuy);return;}
 if(e.target.closest('#claimDailyRewardButton')){await claimDailyReward();return;}
 if(e.target.closest('#submitFeedbackButton')){await submitFeedback();return;}if(e.target.closest('#requestAccountDeletion')){await submitAccountDeletion();return;}if(e.target.closest('#submitDataDeletionRequest')){await submitMyDataDeletionRequest();return;}if(e.target.closest('#cancelDataDeletionRequest')){const id=e.target.closest('#cancelDataDeletionRequest').dataset.requestId;if(!id)return;const {data,error}=await window.mastiSupabase.rpc('cancel_my_data_deletion_request',{p_request_id:id});if(error)say(error.message);else{say(data?'Data deletion request cancelled.':'No cancellable request.');await loadMyDataDeletionRequests();}return;}if(e.target.closest('#cancelDeletionRequest')){const {data,error}=await window.mastiSupabase.rpc('cancel_my_deletion_request');if(error)say(error.message);else{say(data?'Request cancelled.':'No cancellable request.');await loadMyDeletionRequest();}return;}if(e.target.closest('#submitUserReport')){await submitMemberReport(window.mastiReportTarget);return;}const report=e.target.closest('[data-report-user]');if(report){window.mastiReportTarget=report.dataset.reportUser;previous=current;render('reportuser');return;}const block=e.target.closest('[data-block-user]');if(block){await blockMember(block.dataset.blockUser);return;}const unblock=e.target.closest('[data-unblock-user]');if(unblock){await unblockMember(unblock.dataset.unblockUser);return;}if(e.target.closest('#enablePushNotifications')){try{const result=await window.enableMastiPushNotifications?.();say(result||'Push notifications enabled.');}catch(err){say(err.message||'Could not enable notifications.');}return;}const settingToggle=e.target.closest('[data-setting-toggle]');if(settingToggle){const key='masti_setting_'+settingToggle.dataset.settingToggle,next=settingToggle.getAttribute('aria-pressed')!=='true';settingToggle.setAttribute('aria-pressed',String(next));localStorage.setItem(key,next?'1':'0');return;}const setLanguage=e.target.closest('[data-set-language]');if(setLanguage){localStorage.setItem('masti_app_language',setLanguage.dataset.setLanguage);say('Language preference saved. Full translation will be enabled in a later update.');return;}const filterToggle=e.target.closest('[data-toggle-home-filters]');if(filterToggle){const panel=document.getElementById('homeFilterPanel');if(panel){const opening=panel.hidden;panel.hidden=!opening;filterToggle.setAttribute('aria-expanded',String(opening));filterToggle.classList.toggle('is-open',opening);}return;}const homeTab=e.target.closest('[data-home-tab]');if(homeTab){setHomeCategory(homeTab.dataset.homeTab);return;}const homeFilter=e.target.closest('[data-home-filter]');if(homeFilter){homeTagFilter=homeFilter.dataset.homeFilter;screen.querySelectorAll('[data-home-filter]').forEach(x=>x.classList.toggle('selected',x===homeFilter));updateHomeFilterSummary();loadHomeCreators();return;}const homeRegion=e.target.closest('[data-home-region]');if(homeRegion){homeRegionFilter=homeRegion.dataset.homeRegion;screen.querySelectorAll('[data-home-region]').forEach(x=>x.classList.toggle('selected',x===homeRegion));updateHomeFilterSummary();loadHomeCreators();return;}const homeLanguage=e.target.closest('[data-home-language]');if(homeLanguage){homeLanguageFilter=homeLanguage.dataset.homeLanguage==='all'?'all':homeLanguage.dataset.homeLanguage;screen.querySelectorAll('[data-home-language]').forEach(x=>x.classList.toggle('selected',x===homeLanguage));updateHomeFilterSummary();loadHomeCreators();return;}if(e.target.closest('#viewerLiveChatSend')){await sendViewerLiveChat();return;}const hostViewers=e.target.closest('[data-host-viewers]');if(hostViewers){document.querySelector('.host-live-viewers-panel')?.scrollIntoView({behavior:'smooth',block:'start'});return;}const freeGift=e.target.closest('[data-send-free-gift]');if(freeGift){await sendFreeLiveGift(freeGift.dataset.sendFreeGift);return;}if(e.target.closest('#sendLiveGiftButton')){await sendSelectedLiveGift();return;}const equipItem=e.target.closest('[data-equip-cosmetic]');if(equipItem){await equipCosmetic(equipItem.dataset.equipCosmetic);return;}const bagTab=e.target.closest('[data-bag-tab]');if(bagTab){screen.querySelectorAll('[data-bag-tab]').forEach(x=>x.classList.toggle('selected',x===bagTab));const node=document.getElementById('myBagContent');if(node&&bagTab.dataset.bagTab==='gifts')await loadMyBag();else if(node)await loadCosmeticCategory(bagTab.dataset.bagTab);return;}const giftCategory=e.target.closest('[data-gift-category]');if(giftCategory){screen.querySelectorAll('[data-gift-category]').forEach(x=>x.classList.toggle('active',x===giftCategory));selectedGiftIndex=-1;const label=document.getElementById('giftSelectedLabel'),send=document.getElementById('sendLiveGiftButton');if(label)label.textContent='Choose a gift';if(send)send.disabled=true;renderGiftCatalogGrid();return;}const giftPick=e.target.closest('[data-select-gift]');if(giftPick){selectedGiftIndex=Number(giftPick.dataset.selectGift);screen.querySelectorAll('[data-select-gift]').forEach(x=>x.classList.toggle('selected',Number(x.dataset.selectGift)===selectedGiftIndex));const g=window.mastiGiftCatalog?.[selectedGiftIndex];const label=document.getElementById('giftSelectedLabel'),send=document.getElementById('sendLiveGiftButton');if(label&&g)label.textContent=g.name+' · '+Number(g.gem_cost).toLocaleString('en-IN')+' Gems';if(send)send.disabled=!g||!selectedPublicLive;return;}
 const notificationRead=e.target.closest('[data-notification-read]');if(notificationRead){await markAppNotificationRead(notificationRead.dataset.notificationRead);return;}if(e.target.closest('#markAllNotificationsRead')){await markAllAppNotificationsRead();return;}const notificationChat=e.target.closest('[data-notification-chat]');if(notificationChat){activeChatUser=notificationChat.dataset.notificationChat;activeChatName=notificationChat.dataset.notificationName||'Member';previous='messages';render('chat');return;}const messageTab=e.target.closest('[data-message-tab]');if(messageTab){screen.querySelectorAll('[data-message-tab]').forEach(x=>x.classList.toggle('selected',x===messageTab));const panel=document.getElementById('messagesTabPanel');if(panel){if(messageTab.dataset.messageTab==='messages'){panel.innerHTML='<div class="video-inbox-toolbar"><span>Private messages</span><button id="refreshInbox" type="button">Refresh</button></div><div id="inboxList" aria-live="polite">Loading conversations…</div>';await loadInbox();}else if(messageTab.dataset.messageTab==='intimacy'){panel.innerHTML='<div id="intimacyDashboard" class="intimacy-dashboard">Loading your intimacy…</div>';await loadIntimacyDashboard();}else{panel.innerHTML='<div id="appNotificationsList">Loading notifications…</div>';await loadAppNotifications();}}return;}
 const follow=e.target.closest('[data-follow-user]');if(follow){const id=follow.dataset.followUser;try{const c=window.mastiSupabase,u=await getCurrentUser();if(follow.dataset.followed==='yes'){const {error}=await c.from('user_follows').delete().eq('follower_id',u.id).eq('following_id',id);if(error)throw error;}else{const {error}=await c.from('user_follows').insert({follower_id:u.id,following_id:id});if(error)throw error;}if(current==='feed')await loadHomeCreators();if(current==='follow')await loadFollowPeople(document.getElementById('peopleSearch')?.value||'');if(current==='search')await loadSearchPeople(document.getElementById('globalPeopleSearch')?.value||'');}catch(err){say(err.message);}return;}

 const cfInvite=e.target.closest('[data-closefriend-invite]');if(cfInvite){await createCloseFriendInvite(cfInvite.dataset.closefriendInvite,cfInvite.dataset.profileId,cfInvite);return;}
 const cfRespond=e.target.closest('[data-closefriend-respond]');if(cfRespond){await respondCloseFriendInvite(cfRespond.dataset.invitationId,cfRespond.dataset.closefriendRespond==='accept',cfRespond);return;}
 const creator=e.target.closest('[data-open-creator]');if(creator){const id=creator.dataset.openCreator;try{const c=window.mastiSupabase;const {data:p,error}=await c.from('profiles').select('id,display_name,region,avatar_url,level,account_type,bio,avatar_frame,user_number').eq('id',id).single();if(error)throw error;const liveData=await callLiveApi({action:'list_live'}).catch(()=>({rooms:[]}));p.liveRoom=(liveData.rooms||[]).find(x=>x.host_user_id===id)||null;activeCreator=p;previous=current;render('creatorprofile');loadPublicProfileGallery(id,'creatorPublicGallery');loadPublicProfileGiftHighlights(id);loadCloseFriendProfile(id);}catch(err){say('Could not open creator profile: '+err.message);}return;}
 const chat=e.target.closest('[data-open-chat]');if(chat){activeChatUser=chat.dataset.openChat;activeChatName=chat.dataset.memberName||'Member';previous=current;render('chat');return;}
 if(e.target.closest('#searchPeopleButton')){await loadFollowPeople(document.getElementById('peopleSearch')?.value||'');return;}
 if(e.target.closest('#refreshInbox')){await loadInbox();return;}
 const partyTab=e.target.closest('[data-open-party-tab]');if(partyTab){previous=current;render('partyrooms');return;}const liveFilter=e.target.closest('[data-live-filter]');if(liveFilter){await loadHomeFeed(liveFilter.dataset.liveFilter);return;}
 const partyJoin=e.target.closest('[data-join-party]');if(partyJoin){activePartyRoom={id:partyJoin.dataset.joinParty,title:partyJoin.closest('.list-row')?.querySelector('b')?.textContent||'Party Room'};render('partyroomlive');return;}
 if(e.target.closest('#partyRoomsRefresh')){await loadPartyRooms();return;}if(e.target.closest('#partyRoomMenuButton')){const m=document.getElementById('partyRoomMenuScrim');if(m)m.hidden=false;return;}if(e.target.closest('#partyRoomMenuClose')||e.target.id==='partyRoomMenuScrim'){const m=document.getElementById('partyRoomMenuScrim');if(m)m.hidden=true;return;}if(e.target.closest('#partyMenuInvite')){await sharePartyRoom();return;}if(e.target.closest('#partyMenuSounds')){document.getElementById('partyRoomMenuScrim').hidden=true;document.getElementById('partyMusicChooseButton')?.click();return;}if(e.target.closest('#partyMenuExit')){await leavePartyRoom();return;}if(e.target.closest('#partyMenuReport')){const n=document.getElementById('partyMenuStatus');if(n)n.textContent='To report a safety issue, use the in-app Report option on the member profile or contact support. Room reporting will be connected to the safety-report workflow next.';return;}if(e.target.closest('[data-party-gift-scroll]')){document.querySelector('.party-room-giftbar')?.scrollIntoView({behavior:'smooth',block:'center'});return;}const partyGift=e.target.closest('[data-party-gift]');if(partyGift){await sendPartyRoomGift(partyGift.dataset.partyGift);return;}if(e.target.closest('#leavePartyRoomButton')){await leavePartyRoom();return;}if(e.target.closest('#partyRoomShareButton')){await sharePartyRoom();return;}if(e.target.closest('[data-party-chat-focus]')){document.getElementById('partyRoomChatInput')?.focus();return;}if(e.target.closest('#partyMicToggle')){await togglePartyMic();return;}if(e.target.closest('#partyMusicChooseButton')||e.target.closest('#partyMusicQuickButton')){document.getElementById('partyMusicFile')?.click();return;}if(e.target.closest('#partyMusicStopButton')){await stopPartyMusic();return;}
});

screen.addEventListener('change',async e=>{if(e.target.id==='partySeatSelect'){partyPreferredSeat=Math.max(0,Math.min(7,Number(e.target.value)||0));updatePartyRoomPeople();const st=document.getElementById('partyRoomStatus');if(st)st.textContent='Your seat changed to Seat '+(partyPreferredSeat+1)+'.';return;}if(e.target.id==='partyMusicFile'&&e.target.files?.[0])await startPartyMusic(e.target.files[0]);if((e.target.id==='chatAttachmentInput'||e.target.id==='chatCameraInput'||e.target.id==='chatVideoCameraInput')&&e.target.files?.[0])await sendChatAttachment(e.target.files[0]);});
screen.addEventListener('submit',async e=>{if(e.target.id==='chatSendForm'){e.preventDefault();await sendDirectMessage();}if(e.target.id==='createPartyRoomForm'){e.preventDefault();await createPartyRoom();}if(e.target.id==='partyRoomChatForm'){e.preventDefault();await sendPartyRoomMessage();}if(e.target.id==='searchPeopleForm'){e.preventDefault();await loadSearchPeople(document.getElementById('globalPeopleSearch')?.value||'');}});

let selectedPublicLive=null,viewerPublicRoom=null,viewerPrivateRoom=null,viewerCallId=null,viewerPollTimer=null,selectedGiftIndex=-1,pendingGiftRequest=null;
function escapeLiveText(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
let homeLiveFilter='popular',partyRoomInstance=null,activePartyRoom=null,partyChatTimer=null;
async function loadHomeFeed(filter='popular'){
 homeLiveFilter=filter;
 const node=document.getElementById('homeLiveList'),count=document.getElementById('homeLiveCount');if(!node)return;
 node.innerHTML='<span class="home-empty">Looking for live rooms…</span>';
 try{
  const data=await callLiveApi({action:'list_live'});let rooms=Array.isArray(data&&data.rooms)?data.rooms:[];
  if(filter==='follow'){const c=window.mastiSupabase,u=await getCurrentUser();const {data:rels,error}=await c.from('user_follows').select('following_id').eq('follower_id',u.id);if(error)throw error;const ids=new Set((rels||[]).map(x=>x.following_id));rooms=rooms.filter(r=>ids.has(r.host_user_id));}
  if(count)count.textContent=rooms.length?rooms.length+' creators live':'No creators live right now';
  node.innerHTML=rooms.length?rooms.slice(0,10).map(r=>'<button class="home-live-card" type="button" data-watch-live="'+r.id+'" data-host-id="'+r.host_user_id+'" data-host-name="'+escapeLiveText(r.host?.display_name||'Live Host')+'"><span class="home-live-thumb">'+(r.host?.avatar_url?'<img src="'+escapeLiveText(window.mastiSupabase.storage.from("avatars").getPublicUrl(r.host.avatar_url).data.publicUrl)+'" alt="">':'<span class="home-live-avatar">LIVE</span>')+'</span><b>'+escapeLiveText(r.host?.display_name||'Live Host')+'</b><small>● LIVE NOW</small></button>').join(''):'<span class="home-empty">No live rooms right now</span>';
 }catch(e){if(count)count.textContent='Live unavailable';node.innerHTML='<span class="home-empty">'+escapeLiveText(e.message)+'</span>';}
}
let homeRegionFilter='all',homeTagFilter='all',homeLanguageFilter='all',homeCategoryState='hot';
function updateHomeFilterSummary(){const node=document.getElementById('homeFilterSummary');if(!node)return;const typeLabels={all:'All creators',new:'New',popular:'Popular',following:'Following'};const language=homeLanguageFilter==='all'?'All languages':homeLanguageFilter;const region=homeRegionFilter==='all'?'All regions':homeRegionFilter;node.textContent=[typeLabels[homeTagFilter]||'All creators',language,region].join(' · ');}
function setHomeCategory(category){if(category==='ranking'){render('ranking');return;}homeCategoryState=category;document.querySelectorAll('[data-home-tab]').forEach(x=>{const active=x.dataset.homeTab===category;x.classList.toggle('active',active);x.setAttribute('aria-selected',String(active));});const party=category==='party',live=category==='live';const partySection=document.getElementById('homePartySection'),liveSection=document.querySelector('.home-live-strip'),creatorList=document.getElementById('homeCreatorList'),creatorHead=document.getElementById('homeCreatorHeading'),creatorSub=document.getElementById('homeCreatorSubheading');if(partySection)partySection.hidden=!party;if(liveSection)liveSection.hidden=party;if(creatorList)creatorList.hidden=party;if(creatorHead)creatorHead.textContent=live?'Live Creators':category==='match'?'People to Match With':'Recommended Creators';if(creatorSub)creatorSub.textContent=live?'Watch creators who are live now':category==='match'?'Discover members and open their profiles':'Discover creators';if(!party){loadHomeCreators();loadHomeFeed(homeTagFilter==='following'?'follow':'popular');}else loadHomePartyRooms();}
async function refreshVerifiedHostHomeAction(){
 const section=document.getElementById('verifiedHostGoLive');
 if(!section)return;
 section.hidden=true;
 try{
  const c=window.mastiSupabase;
  if(!c)return;
  const {data:{user},error:authError}=await c.auth.getUser();
  if(authError||!user)return;
  const {data:profile,error:profileError}=await c.from('profiles').select('is_owner').eq('id',user.id).maybeSingle();
  if(profileError)throw profileError;
  let verified=profile?.is_owner===true||['admin','owner'].includes(user.app_metadata?.role);
  if(!verified){
   const {data:host,error}=await c.from('host_applications').select('application_status,verification_status,gender').eq('user_id',user.id).maybeSingle();
   if(error)throw error;
   verified=host?.gender==='female'&&host.application_status==='approved'&&host.verification_status==='verified';
  }
  section.hidden=!verified;
  const button=document.getElementById('homeGoLiveButton');
  if(button)button.onclick=()=>render('hoststudio');
 }catch(error){
  console.warn('Could not verify Home Go Live access:',error);
  section.hidden=true;
 }
}
async function loadHomeCreators(){
 const node=document.getElementById('homeCreatorList');if(!node)return;
 await refreshVerifiedHostHomeAction();
 node.innerHTML='<p class="owner-muted">Loading creator profiles…</p>';
 try{
  const c=window.mastiSupabase,u=await getCurrentUser();
  const [{data:profiles,error},{data:rels,error:relError},{data:apps,error:appError},liveResult]=await Promise.all([
   c.from('profiles').select('id,display_name,region,spoken_languages,avatar_url,created_at,account_type,level').neq('id',u.id).order('created_at',{ascending:false}).limit(40),
   c.from('user_follows').select('following_id').eq('follower_id',u.id),
   c.from('host_applications').select('user_id,application_status,verification_status,gender').eq('application_status','approved').eq('verification_status','verified'),
   callLiveApi({action:'list_live'}).catch(()=>({rooms:[]}))
  ]);
  if(error)throw error;if(relError)throw relError;
  const followed=new Set((rels||[]).map(x=>x.following_id)),verifiedHosts=new Set((apps||[]).filter(x=>x.gender==='female').map(x=>x.user_id));
  const liveMap=new Map((liveResult && Array.isArray((liveResult&&liveResult.rooms)||[])?(liveResult&&liveResult.rooms)||[]:[]).map(r=>[r.host_user_id,r]));
  let rankedHostIds=[];try{const rankingResult=await c.rpc('get_masti_rankings',{p_live_room_id:null});if(!rankingResult.error)rankedHostIds=(rankingResult.data?.host_rankings||[]).map(x=>x.host_user_id);}catch(rankError){console.warn('Host ranking priority unavailable:',rankError);}
  const rankPriority=new Map(rankedHostIds.map((id,index)=>[id,index]));
  let rankedTopProfiles=[];
  if(rankedHostIds.length){const {data:rankedRows,error:rankedRowsError}=await c.from('profiles').select('id,display_name,region,spoken_languages,avatar_url,created_at,account_type,level').in('id',rankedHostIds.slice(0,3));if(!rankedRowsError)rankedTopProfiles=rankedRows||[];}
  const profileMap=new Map([...(profiles||[]),...rankedTopProfiles].map(p=>[p.id,p]));
  let list=[...profileMap.values()].filter(p=>!homeRegionFilter||homeRegionFilter==='all'||(p.region||'').toLowerCase().includes(homeRegionFilter.toLowerCase()));
  if(homeTagFilter==='following')list=list.filter(p=>followed.has(p.id));
  if(homeLanguageFilter&&homeLanguageFilter!=='all')list=list.filter(p=>(p.spoken_languages||[]).some(lang=>String(lang).toLowerCase()===homeLanguageFilter.toLowerCase()));
  if(homeCategoryState==='live')list=list.filter(p=>liveMap.has(p.id));
  if(homeTagFilter==='new')list.sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  if(homeTagFilter==='popular')list.sort((a,b)=>Number(b.level||1)-Number(a.level||1));
  list=list.sort((a,b)=>(rankPriority.has(a.id)?rankPriority.get(a.id):999999)-(rankPriority.has(b.id)?rankPriority.get(b.id):999999)||Number(!!liveMap.get(b.id))-Number(!!liveMap.get(a.id))||Number(verifiedHosts.has(b.id))-Number(verifiedHosts.has(a.id)));
  if(!list.length){node.innerHTML='<div class="home-no-creators"><span>✦</span><b>No creators found</b><small>New creators will appear here after they join Masti Masala Pro.</small></div>';return;}
  node.innerHTML=list.map(p=>{
   const room=liveMap.get(p.id),name=escapeLiveText(p.display_name||'Creator');
   const photo=p.avatar_url?c.storage.from('avatars').getPublicUrl(p.avatar_url).data.publicUrl:'';
   const live=!!room,host=verifiedHosts.has(p.id);
   return '<article class="reference-creator-card"><button class="reference-creator-photo" type="button" data-open-creator="'+p.id+'">'+(photo?'<img src="'+escapeLiveText(photo)+'" alt="'+name+'" loading="lazy">':'<span class="reference-avatar-fallback"><i>✦</i><b>'+escapeLiveText((p.display_name||'M').trim().charAt(0).toUpperCase())+'</b></span>')+'<span class="reference-card-badge '+(live?'live':host?'host':'online')+'">'+(live?'● LIVE':host?'HOST':'NEW')+'</span>'+(live?'<span class="reference-watch">Watch Live</span>':'')+'</button><div class="reference-creator-meta"><b>'+name+'</b><small>'+escapeLiveText(p.region||'Masti Masala member')+'</small><div class="reference-creator-actions"><button type="button" data-follow-user="'+p.id+'" data-followed="'+(followed.has(p.id)?'yes':'no')+'">'+(followed.has(p.id)?'Following':'Follow')+'</button><button type="button" data-open-creator="'+p.id+'">Profile</button></div></div></article>';
  }).join('');
 }catch(e){node.innerHTML='<div class="home-no-creators"><b>Creator list unavailable</b><small>'+escapeLiveText(e.message||'Please try again later.')+'</small></div>';}
}
async function loadHomePartyRooms(){
 const node=document.getElementById('homePartyRooms');if(!node)return;
 try{const data=await callLiveApi({action:'list_party_rooms'});const rooms=Array.isArray(data&&data.rooms)?data.rooms:[];node.innerHTML=rooms.length?rooms.slice(0,3).map(r=>'<article class="list-row"><div class="list-avatar">🎙️</div><div class="list-main"><b>'+escapeLiveText(r.title)+'</b><small>'+escapeLiveText(r.creator_name||'Member')+' · Group voice room</small></div><button class="pill-btn" data-join-party="'+r.id+'">Join</button></article>').join(''):'<p class="owner-muted">No party rooms open. Create the first one!</p>';}catch(e){node.textContent=e.message;}
}
async function loadPartyRooms(){
 const node=document.getElementById('partyRoomsList');if(!node)return;
 try{
  const data=await callLiveApi({action:'list_party_rooms'});const rooms=Array.isArray(data&&data.rooms)?data.rooms:[];
  node.innerHTML=rooms.length?'<div class="party-popular-list">'+rooms.map((r,i)=>'<article class="party-popular-row"><button class="party-room-cover party-cover-'+(i%6)+'" type="button" data-join-party="'+r.id+'" aria-label="Join '+escapeLiveText(r.title)+'"><span>✦</span><small>● LIVE</small></button><div class="party-popular-info"><b>'+escapeLiveText(r.title||'Party Room')+'</b><small>'+escapeLiveText(r.creator_name||'Room host')+'</small><div><span>● '+Number(r.participant_count||0)+' online</span><i>·</i><span>'+Number(r.max_participants||8)+' seats</span></div></div><button class="party-join-pill" type="button" data-join-party="'+r.id+'">Join</button></article>').join('')+'</div>':'<div class="party-empty-state"><span>🎧</span><b>No party rooms are open yet</b><small>Create your own room and invite friends to join.</small></div>';
 }catch(e){node.innerHTML='<div class="party-empty-state"><span>⚠️</span><b>Party rooms unavailable</b><small>'+escapeLiveText(e.message||'Please try again.')+'</small></div>';}
}
async function createPartyRoom(){
 const title=document.getElementById('partyRoomTitle')?.value.trim();if(!title||title.length<3){say('Enter a room name (at least 3 characters).');return;}
 try{const data=await callLiveApi({action:'create_party_room',title,max_participants:Number(document.getElementById('partyRoomLimit')?.value||8)});say('Party room created.');activePartyRoom={id:data.room_id,title};render('partyroomlive');}catch(e){say(e.message);}
}
async function joinPartyRoom(){
 const status=document.getElementById('partyRoomStatus');if(!status||!activePartyRoom)return;
 try{status.textContent='Connecting to party room…';const data=await callLiveApi({action:'join_party_room',room_id:activePartyRoom.id});const LK=await getLiveKit();const room=new LK.Room({adaptiveStream:true,dynacast:true});
  room.on('participantConnected',()=>updatePartyRoomPeople());room.on('participantDisconnected',()=>updatePartyRoomPeople());
  room.on('trackSubscribed',(track,publication,participant)=>{if(track.kind==='audio'){const el=track.attach();el.autoplay=true;el.play?.().catch(()=>{});el.dataset.participant=participant.identity;document.getElementById('partyRoomAudio')?.appendChild(el);}});
  await room.connect(data.livekit_url,data.participant_token);partyRoomInstance=room;await room.localParticipant.setMicrophoneEnabled(false);status.textContent='You joined '+activePartyRoom.title+'. Mic is muted.';updatePartyRoomPeople();updatePartyMicButton();
  await loadPartyRoomChat();clearInterval(partyChatTimer);partyChatTimer=setInterval(loadPartyRoomChat,3000);
 }catch(e){status.textContent='Could not join room: '+e.message;}
}
function updatePartyMicButton(){const mic=document.getElementById('partyMicToggle');if(!mic)return;const enabled=!!partyRoomInstance?.localParticipant?.isMicrophoneEnabled;mic.innerHTML=enabled?'🔇<small>Mute mic</small>':'🎙<small>Unmute mic</small>';mic.setAttribute('aria-pressed',String(enabled));}
async function togglePartyMic(){if(!partyRoomInstance){say('Join a party room first.');return;}const mic=document.getElementById('partyMicToggle');if(mic)mic.disabled=true;try{const enabled=!!partyRoomInstance.localParticipant.isMicrophoneEnabled;await partyRoomInstance.localParticipant.setMicrophoneEnabled(!enabled);updatePartyMicButton();const st=document.getElementById('partyRoomStatus');if(st)st.textContent=!enabled?'Microphone is on.':'Mic is muted.';}catch(e){say('Microphone could not be changed: '+(e.message||'Check microphone permission.'));}finally{if(mic)mic.disabled=false;}}
let partyMusicAudio=null,partyMusicContext=null,partyMusicTrack=null,partyMusicObjectUrl=null;
let partyPreferredSeat=0;
async function startPartyMusic(file){if(!partyRoomInstance){say('Join a party room before sharing music.');return;}if(!file||!file.type.startsWith('audio/')){say('Please choose an audio file from your phone.');return;}if(file.size>30*1024*1024){say('Audio file must be 30 MB or smaller.');return;}try{await stopPartyMusic();partyMusicObjectUrl=URL.createObjectURL(file);partyMusicAudio=new Audio(partyMusicObjectUrl);partyMusicAudio.loop=false;partyMusicAudio.preload='auto';partyMusicContext=new (window.AudioContext||window.webkitAudioContext)();await partyMusicContext.resume();const source=partyMusicContext.createMediaElementSource(partyMusicAudio);const destination=partyMusicContext.createMediaStreamDestination();source.connect(destination);source.connect(partyMusicContext.destination);const audioTrack=destination.stream.getAudioTracks()[0];const LK=await getLiveKit();partyMusicTrack=new LK.LocalAudioTrack(audioTrack);await partyRoomInstance.localParticipant.publishTrack(partyMusicTrack,{name:'party-music',source:LK.Track?.Source?.Unknown});await partyMusicAudio.play();const status=document.getElementById('partyMusicStatus');if(status)status.textContent='Now sharing: '+file.name+' — everyone in this room can hear it.';const btn=document.getElementById('partyMusicStopButton');if(btn)btn.hidden=false;}catch(e){await stopPartyMusic();say('Could not share this audio: '+(e.message||'This browser may not support shared audio.'));}}
async function stopPartyMusic(){try{if(partyMusicAudio){partyMusicAudio.pause();partyMusicAudio.currentTime=0;}if(partyMusicTrack&&partyRoomInstance){await partyRoomInstance.localParticipant.unpublishTrack(partyMusicTrack);partyMusicTrack.stop();}}catch(e){}partyMusicTrack=null;if(partyMusicAudio){partyMusicAudio.src='';partyMusicAudio=null;}if(partyMusicContext){await partyMusicContext.close().catch(()=>{});partyMusicContext=null;}if(partyMusicObjectUrl){URL.revokeObjectURL(partyMusicObjectUrl);partyMusicObjectUrl=null;}const status=document.getElementById('partyMusicStatus');if(status)status.textContent='No song playing.';const btn=document.getElementById('partyMusicStopButton');if(btn)btn.hidden=true;}
function updatePartyRoomPeople(){const node=document.getElementById('partyRoomPeople');if(!node||!partyRoomInstance)return;const people=[partyRoomInstance.localParticipant,...partyRoomInstance.remoteParticipants.values()];const me=people.shift();const slot=Math.max(0,Math.min(7,partyPreferredSeat));people.splice(Math.min(slot,people.length),0,me);const count=document.getElementById('partyRoomOccupancy');if(count)count.textContent=people.length+' / 8 members';node.innerHTML=Array.from({length:8},(_,i)=>{const p=people[i];return p?'<div class="party-seat occupied"><span>🎧</span><b>'+escapeLiveText(p.identity===partyRoomInstance.localParticipant.identity?'You':p.identity)+'</b><small>Seat '+(i+1)+'</small></div>':'<div class="party-seat"><span>＋</span><small>Seat '+(i+1)+'</small></div>';}).join('');}
async function leavePartyRoom(){clearInterval(partyChatTimer);partyChatTimer=null;await stopPartyMusic();if(partyRoomInstance){await partyRoomInstance.disconnect();partyRoomInstance=null;}activePartyRoom=null;render('partyrooms');}
async function loadPartyRoomChat(){
 const node=document.getElementById('partyRoomChatMessages');if(!node||!activePartyRoom)return;
 try{
  const c=window.mastiSupabase;const {data,error}=await c.rpc('party_get_messages',{p_room_id:activePartyRoom.id});if(error)throw error;
  const rows=(Array.isArray(data)?data:[]).slice().reverse();
  node.innerHTML=rows.length?rows.map(x=>'<div class="party-chat-line"><b>'+escapeLiveText(x.display_name||'Member')+'</b><span>'+escapeLiveText(x.message)+'</span><small>'+new Date(x.created_at).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})+'</small></div>').join(''):'<p class="owner-muted">No messages yet. Say hello!</p>';
  node.scrollTop=node.scrollHeight;
 }catch(e){node.innerHTML='<p class="owner-muted">Room chat unavailable: '+escapeLiveText(e.message||'Please try again.')+'</p>';}
}
async function sendPartyRoomMessage(){
 const input=document.getElementById('partyRoomChatInput');if(!input||!activePartyRoom)return;
 const message=input.value.trim();if(!message)return;
 const button=document.querySelector('#partyRoomChatForm button');if(button){button.disabled=true;button.textContent='Sending…';}
 try{const c=window.mastiSupabase;const {error}=await c.rpc('party_send_message',{p_room_id:activePartyRoom.id,p_message:message});if(error)throw error;input.value='';await loadPartyRoomChat();}
 catch(e){say('Message not sent: '+(e.message||'Please try again.'));}
 finally{if(button){button.disabled=false;button.textContent='Send';}input?.focus();}
}
async function sendPartyRoomGift(giftId){
 if(!activePartyRoom)return;
 const status=document.getElementById('partyGiftStatus');
 const buttons=[...document.querySelectorAll('[data-party-gift]')];
 buttons.forEach(b=>b.disabled=true);
 try{
  const c=window.mastiSupabase;
  const key='party:'+activePartyRoom.id+':'+giftId+':'+(crypto.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2));
  const {data,error}=await c.rpc('send_party_room_gift',{p_room_id:activePartyRoom.id,p_gift_id:giftId,p_idempotency_key:key});
  if(error)throw error;
  const row=Array.isArray(data)?data[0]:data;
  if(status)status.textContent=(row?.gift_emoji||'🎁')+' '+(row?.gift_name||'Gift')+' sent! '+Number(row?.gems_spent||0).toLocaleString('en-IN')+' Gems · host earned '+Number(row?.host_gems||0).toLocaleString('en-IN')+' Gems.';
  say('Party gift sent successfully.');
 }catch(e){if(status)status.textContent='Gift not sent: '+(e.message||'Please try again.');}
 finally{buttons.forEach(b=>b.disabled=false);}
}
async function sharePartyRoom(){
 if(!activePartyRoom)return;
 const url=window.location.origin+window.location.pathname+'?party_room='+encodeURIComponent(activePartyRoom.id);
 const shareData={title:'Masti Masala Pro · '+activePartyRoom.title,text:'Join my Party Room on Masti Masala Pro',url};
 try{if(navigator.share)await navigator.share(shareData);else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);say('Party room link copied.');}else{say('Sharing is not available in this browser.');}}
 catch(e){if(e?.name!=='AbortError')say('Could not share this room.');}
}
async function loadPublicLiveList(){
 const node=document.getElementById('publicLiveList');if(!node)return;
 node.innerHTML='<p class="owner-muted">Finding hosts who are live…</p>';
 try{const data=await callLiveApi({action:'list_live'});const rooms=(Array.isArray(data&&data.rooms)?data.rooms:[]);
  if(!rooms.length){node.innerHTML='<p class="owner-muted">No hosts are live right now. Check again soon.</p>';return;}
  node.innerHTML=rooms.map(r=>'<article class="list-row live-discovery-row"><div class="list-avatar">🔴</div><div class="list-main"><b>'+escapeLiveText(r.host?.display_name||'Live Host')+'</b><small>Public Live · '+escapeLiveText(r.host?.region||'Masti Masala Pro')+'</small></div><button class="pill-btn" data-watch-live="'+r.id+'" data-host-id="'+r.host_user_id+'" data-host-name="'+escapeLiveText(r.host?.display_name||'Live Host')+'">Watch Live</button></article>').join('');
 }catch(e){node.innerHTML='<p class="owner-muted">Could not load live rooms: '+escapeLiveText(e.message)+'</p>';}
}
function giftCategoryForCost(cost){const n=Number(cost||0);return n<=1000?'popular':n<=10000?'luxury':'special';}
function renderGiftCatalogGrid(){
 const grid=document.getElementById('giftCatalogGrid');if(!grid)return;
 const category=document.querySelector('[data-gift-category].active')?.dataset.giftCategory||'popular';
 const visible=(window.mastiGiftCatalog||[]).map((g,i)=>({g,i})).filter(x=>giftCategoryForCost(x.g.gem_cost)===category);
 grid.innerHTML=visible.length?visible.map(({g,i})=>'<button class="gift-tile '+(selectedGiftIndex===i?'selected':'')+'" data-select-gift="'+i+'" type="button"><span class="gift-art">'+escapeLiveText(g.emoji)+'</span><b>'+escapeLiveText(g.name)+'</b><small>💎 '+Number(g.gem_cost).toLocaleString('en-IN')+'</small></button>').join(''):'<div class="reference-bag-empty"><span>🎁</span><b>No gifts in this category</b><small>New gifts will appear here when added to the catalog.</small></div>';
}
async function loadCosmeticCategory(category){
 const node=document.getElementById('myBagContent');if(!node)return;
 node.innerHTML='<p class="owner-muted">Loading '+escapeUi(category)+'…</p>';
 try{
  const {data,error}=await window.mastiSupabase.rpc('get_my_cosmetic_inventory',{p_category:category});if(error)throw error;
  const rows=data||[];
  if(!rows.length){node.innerHTML='<div class="reference-bag-empty"><span>✦</span><b>No '+escapeUi(category)+' available</b></div>';return;}
  node.innerHTML='<div class="cosmetic-inventory-grid">'+rows.map(x=>'<article class="cosmetic-inventory-card '+(x.is_equipped?'equipped':'')+'"><span class="cosmetic-inventory-art">'+escapeUi(x.emoji)+'</span><b>'+escapeUi(x.name)+'</b><small>'+escapeUi(x.description||'Masti Masala item')+'</small><span class="cosmetic-inventory-status">'+(Number(x.quantity)>0?'Owned ×'+Number(x.quantity):'Not owned')+(x.is_equipped?' · Equipped':'')+'</span>'+(Number(x.quantity)>0?'<button class="pill-btn" data-equip-cosmetic="'+escapeUi(x.cosmetic_id)+'" '+(x.is_equipped?'disabled':'')+'>'+(x.is_equipped?'Equipped':'Equip')+'</button>':'<button class="pill-btn" disabled>Locked</button>')+'</article>').join('')+'</div>';
 }catch(e){node.innerHTML='<div class="reference-bag-empty"><span>⚠️</span><b>Inventory unavailable</b><small>'+escapeUi(e.message||'Please try again later.')+'</small></div>';}
}
async function equipCosmetic(id){
 try{
  const {data,error}=await window.mastiSupabase.rpc('equip_my_cosmetic',{p_cosmetic_id:id});if(error)throw error;
  if(data!==true)throw new Error('Could not confirm item equip.');
  say('Item equipped successfully.');
  const category=document.querySelector('[data-bag-tab].selected')?.dataset.bagTab||'frames';
  await loadCosmeticCategory(category);
 }catch(e){say(e.message||'Could not equip item.');}
}
async function loadIntimacyDashboard(){
 const node=document.getElementById('intimacyDashboard');if(!node)return;
 try{
  const {data,error}=await window.mastiSupabase.rpc('get_my_intimacy');if(error)throw error;
  const rows=data||[];
  if(!rows.length){node.innerHTML='<div class="video-messages-empty"><span>♡</span><b>No intimacy connections yet</b><small>Chat with someone, spend time on a private video call or send gifts to build intimacy together. Every 100 points unlocks one free gift for each of you.</small></div>';return;}
  node.innerHTML=rows.map(x=>'<article class="page-card intimacy-pair-card"><div class="list-row">'+avatarMarkup({display_name:x.partner_name,avatar_url:x.partner_avatar})+'<div class="list-main"><b>'+escapeUi(x.partner_name||'Member')+'</b><small>Intimacy Level '+Number(x.intimacy_level)+'</small></div><strong>♡ '+Number(x.points).toLocaleString('en-IN')+'</strong></div><div class="level-progress-track"><span style="width:'+Math.min(100,(Number(x.points)%100))+'%"></span></div><small>'+(100-(Number(x.points)%100))+' points to next level · Next level gives 1 free gift to each of you</small><button class="pill-btn" type="button" data-open-chat="'+x.partner_id+'" data-member-name="'+escapeUi(x.partner_name||'Member')+'">Open Chat</button></article>').join('');
 }catch(e){node.innerHTML='<div class="video-messages-empty"><span>⚠️</span><b>Intimacy unavailable</b><small>'+escapeUi(e.message||'Please try again later.')+'</small></div>';}
}
async function loadFreeGiftInventory(targetId){
 const node=document.getElementById(targetId);if(!node)return;
 try{
  const c=window.mastiSupabase,u=await getCurrentUser();
  const {data:items,error}=await c.from('user_gift_inventory').select('gift_id,quantity').eq('user_id',u.id).gt('quantity',0).order('updated_at',{ascending:false});
  if(error)throw error;
  if(!items?.length){node.innerHTML='<div class="reference-bag-empty"><span>🎁</span><b>No free gifts yet</b><small>Build intimacy with another member. Every level-up grants one free gift to each person.</small></div>';return;}
  const ids=items.map(x=>x.gift_id);
  const {data:gifts,error:giftError}=await c.from('gift_catalog').select('id,name,emoji').in('id',ids);if(giftError)throw giftError;
  const map=new Map((gifts||[]).map(x=>[x.id,x]));
  node.innerHTML='<div class="cosmetic-inventory-grid">'+items.map(x=>{const g=map.get(x.gift_id)||{};return '<article class="cosmetic-inventory-card"><span class="cosmetic-inventory-art">'+escapeUi(g.emoji||'🎁')+'</span><b>'+escapeUi(g.name||'Free Gift')+'</b><span class="cosmetic-inventory-status">Available ×'+Number(x.quantity)+'</span><button class="pill-btn" type="button" data-send-free-gift="'+escapeUi(x.gift_id)+'" '+(!selectedPublicLive?'disabled':'')+'>Send in LIVE</button></article>';}).join('')+'</div>';
 }catch(e){node.innerHTML='<p class="owner-muted">Free gift inventory unavailable: '+escapeUi(e.message||'Please try again later.')+'</p>';}
}
async function sendFreeLiveGift(giftId){
 if(!selectedPublicLive){say('Open a LIVE room first.');return;}
 try{
  const {data,error}=await window.mastiSupabase.rpc('send_free_live_gift',{p_live_room_id:selectedPublicLive.id,p_gift_id:giftId});if(error)throw error;
  const row=Array.isArray(data)?data[0]:data;if(!row?.event_id)throw new Error('Free gift delivery could not be confirmed.');
  say('Free '+row.gift_emoji+' '+row.gift_name+' sent! No Gems charged.');
  await loadFreeGiftInventory('freeGiftInventory');
 }catch(e){say(e.message||'Could not send free gift.');}
}
async function loadMyBag(){
 const node=document.getElementById('myBagContent');if(!node)return;
 try{
  const c=window.mastiSupabase,u=await getCurrentUser();
  const [{data:liveEvents,error:liveError},{data:partyEvents,error:partyError}]=await Promise.all([
   c.from('live_gift_events').select('id,gift_id,gems_spent,created_at').eq('host_user_id',u.id).order('created_at',{ascending:false}).limit(50),
   c.from('party_room_gift_events').select('id,gift_id,gems_spent,created_at').eq('creator_user_id',u.id).order('created_at',{ascending:false}).limit(50)
  ]);
  if(liveError)throw liveError;if(partyError)throw partyError;
  const events=[...(liveEvents||[]).map(x=>({...x,source:'Live'})),...(partyEvents||[]).map(x=>({...x,source:'Party Room'}))].sort((x,y)=>new Date(y.created_at)-new Date(x.created_at)).slice(0,50);
  if(!events.length){node.innerHTML='<div class="reference-bag-empty"><span>🎁</span><b>No received gifts yet</b><small>Gifts sent during your public Live sessions and Party Rooms will appear here.</small></div>';return;}
  const ids=[...new Set(events.map(x=>x.gift_id))];
  const {data:gifts,error:giftError}=await c.from('gift_catalog').select('id,name,emoji').in('id',ids);
  if(giftError)throw giftError;
  const catalog=new Map((gifts||[]).map(g=>[g.id,g]));
  node.innerHTML='<div class="bag-gift-history">'+events.map(e=>{const g=catalog.get(e.gift_id)||{};const date=e.created_at?new Date(e.created_at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'}):'Date unavailable';return '<article class="bag-gift-row"><span class="bag-gift-art">'+escapeLiveText(g.emoji||'🎁')+'</span><div><b>'+escapeLiveText(g.name||'Gift')+'</b><small>'+escapeLiveText(e.source||'Live')+' · '+date+'</small></div><strong>+'+Number(e.gems_spent||0).toLocaleString('en-IN')+' 🫘</strong></article>';}).join('')+'</div>';
 }catch(e){node.innerHTML='<div class="reference-bag-empty"><span>⚠️</span><b>Could not load gifts</b><small>'+escapeLiveText(e.message||'Please try again later.')+'</small></div>';}
}
async function loadRewardHistory(){
 const node=document.getElementById('rewardHistoryList');if(!node)return;
 node.innerHTML='<p class="owner-muted">Loading your reward history…</p>';
 try{
  const {data,error}=await window.mastiSupabase.rpc('get_my_reward_history');if(error)throw error;
  const rows=Array.isArray(data)?data:[];
  if(!rows.length){node.innerHTML='<div class="reward-history-empty"><span>🎁</span><b>No rewards claimed yet</b><small>Your confirmed reward claims will appear here.</small></div>';return;}
  node.innerHTML='<div class="reward-history-total">'+rows.length+' reward claim'+(rows.length===1?'':'s')+'</div>'+rows.map(r=>'<article class="reward-history-row"><span class="reward-history-icon">💎</span><div class="reward-history-copy"><b>'+escapeUi(r.reward_type)+'</b><small>'+escapeUi(r.description)+'</small><time>'+new Date(r.created_at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})+'</time></div><strong>+'+Number(r.reward_gems||0).toLocaleString('en-IN')+'</strong></article>').join('');
 }catch(e){node.innerHTML='<p class="owner-muted">Reward history unavailable: '+escapeUi(e.message||'Please try again later.')+'</p>';}
}
async function loadDailyReward(){
 const node=document.getElementById('dailyRewardPanel');if(!node)return;
 node.innerHTML='<p class="owner-muted">Checking today’s claim…</p>';
 try{
  const {data,error}=await window.mastiSupabase.rpc('get_my_daily_reward_status');if(error)throw error;
  const row=Array.isArray(data)?data[0]:data;if(!row)throw new Error('Reward status unavailable.');
  const rewards=[50,75,100,125,150,200,300],streak=Number(row.current_streak||0),nextDay=streak>=7?1:streak+1;
  node.innerHTML='<div class="daily-reward-streak"><strong>🔥 '+streak+' day streak</strong><span>'+(row.claimed_today?'Claimed today':'Next reward: '+rewards[nextDay-1]+' Gems')+'</span></div><div class="daily-reward-week">'+rewards.map((n,i)=>'<div class="daily-reward-day '+(i+1<=streak?'earned':'')+' '+(i+1===nextDay&&!row.claimed_today?'next':'')+'"><small>Day '+(i+1)+'</small><b>💎 '+n+'</b>'+(i+1<=streak?'✓':'')+'</div>').join('')+'</div><button class="pill-btn daily-reward-claim" id="claimDailyRewardButton" type="button" '+(row.claimed_today?'disabled':'')+'>'+(row.claimed_today?'Come back tomorrow':'Claim today’s reward')+'</button><p id="dailyRewardMessage" class="owner-muted" aria-live="polite">'+(row.claimed_today?'Your reward has already been claimed for today.':'One claim per UTC calendar day.')+'</p>';
 }catch(e){node.innerHTML='<p class="owner-muted">Daily rewards unavailable: '+escapeUi(e.message||'Please try again later.')+'</p>';}
}
async function claimDailyReward(){
 const button=document.getElementById('claimDailyRewardButton'),message=document.getElementById('dailyRewardMessage');if(!button||button.disabled)return;
 button.disabled=true;button.textContent='Claiming…';
 try{
  const {data,error}=await window.mastiSupabase.rpc('claim_daily_reward');if(error)throw error;
  const row=Array.isArray(data)?data[0]:data;if(!row)throw new Error('No claim confirmation returned.');
  if(message)message.textContent=row.claimed?'Success! '+Number(row.reward_gems).toLocaleString('en-IN')+' Gems credited. Streak day '+row.streak_day+'.':'Today’s reward was already claimed.';
  say(row.claimed?'Daily reward claimed!':'Already claimed today.');
  await loadDailyReward();
 }catch(e){button.disabled=false;button.textContent='Claim today’s reward';if(message)message.textContent=e.message||'Could not claim reward.';say(e.message||'Claim failed');}
}
async function loadGiftCatalog(){
 const grid=document.getElementById('giftCatalogGrid'),balanceNode=document.getElementById('giftBalanceValue');if(!grid)return;
 try{
  const c=window.mastiSupabase,u=await getCurrentUser();
  const [{data:gifts,error},{data:wallet,error:walletError}]=await Promise.all([
   c.from('gift_catalog').select('id,name,emoji,gem_cost').eq('is_active',true).order('display_order'),
   c.from('gem_wallets').select('balance_gems').eq('user_id',u.id).maybeSingle()
  ]);
  if(error)throw error;if(walletError)throw walletError;
  window.mastiGiftCatalog=gifts||[];
  if(balanceNode)balanceNode.textContent=(wallet?.balance_gems??0).toLocaleString('en-IN')+' Gems';
  renderGiftCatalogGrid();
  const chosen=window.mastiGiftCatalog[selectedGiftIndex];const label=document.getElementById('giftSelectedLabel'),send=document.getElementById('sendLiveGiftButton');
  if(label)label.textContent=chosen?chosen.name+' · '+Number(chosen.gem_cost).toLocaleString('en-IN')+' Gems':'Choose a gift';
  if(send)send.disabled=!chosen||!selectedPublicLive;
 }catch(e){grid.textContent='Gift catalog unavailable: '+e.message;if(balanceNode)balanceNode.textContent='Unavailable';}
}
async function sendSelectedLiveGift(){
 const button=document.getElementById('sendLiveGiftButton'),status=document.getElementById('giftSendStatus'),gift=window.mastiGiftCatalog?.[selectedGiftIndex];
 if(!gift||!selectedPublicLive){if(status)status.textContent='Open a live room first, then choose a gift.';return;}
 if(button){button.disabled=true;button.textContent='Sending…';}
 try{
  const c=window.mastiSupabase,requestKey=selectedPublicLive.id+':'+gift.id;
  if(!pendingGiftRequest||pendingGiftRequest.requestKey!==requestKey)pendingGiftRequest={requestKey,key:'gift-'+crypto.randomUUID()};
  const {data,error}=await c.rpc('send_live_gift',{p_live_room_id:selectedPublicLive.id,p_gift_id:gift.id,p_idempotency_key:pendingGiftRequest.key});
  if(error)throw error;
  const result=Array.isArray(data)?data[0]:data;
  if(!result?.event_id)throw new Error('Gift delivery could not be confirmed.');
  const balance=document.getElementById('giftBalanceValue');
  if(balance)balance.textContent=(result.owner_unlimited?'Unlimited':Number(result.sender_balance).toLocaleString('en-IN')+' Gems');
  if(status)status.textContent='Sent '+result.gift_emoji+' '+result.gift_name+' to '+(selectedPublicLive.host?.display_name||'the creator')+'. '+Number(result.gems_spent).toLocaleString('en-IN')+' Gems spent.';
  say('Gift sent successfully');
  pendingGiftRequest=null;selectedGiftIndex=-1;
  await loadGiftCatalog();
 }catch(e){if(status)status.textContent=e.message||'Gift could not be sent.';say(e.message||'Gift could not be sent');}
 finally{if(button){button.textContent='Send Gift';button.disabled=!window.mastiGiftCatalog?.[selectedGiftIndex]||!selectedPublicLive;}}
}
async function renderLiveChatRows(node,roomId){
 if(!node||!roomId)return;try{const c=window.mastiSupabase;const {data:rows,error}=await c.from('live_chat_messages').select('id,sender_user_id,message,message_type,created_at').eq('live_room_id',roomId).order('created_at',{ascending:true}).limit(60);if(error)throw error;const ids=[...new Set((rows||[]).filter(x=>x.message_type!=='ai_welcome').map(x=>x.sender_user_id))];const {data:profiles}=ids.length?await c.from('profiles').select('id,display_name').in('id',ids):{data:[]};const names=new Map((profiles||[]).map(p=>[p.id,p.display_name||'Member']));node.innerHTML=(rows||[]).map(x=>'<div class="live-chat-line '+(x.message_type==='ai_welcome'?'ai':'')+'"><b>'+(x.message_type==='ai_welcome'?'Masti AI':escapeLiveText(names.get(x.sender_user_id)||'Member'))+'</b><span>'+escapeLiveText(x.message)+'</span></div>').join('');node.scrollTop=node.scrollHeight;}catch(e){node.innerHTML='<small>Live chat unavailable: '+escapeLiveText(e.message)+'</small>';}
}
async function refreshViewerLiveChat(){if(current!=='watchlive'||!selectedPublicLive)return;try{const c=window.mastiSupabase;const {data,error}=await c.rpc('live_get_chat',{p_live_room_id:selectedPublicLive.id});if(error)throw error;const node=document.getElementById('liveCommentOverlay');if(!node)return;const rows=Array.isArray(data)?data:[];node.innerHTML=rows.map(x=>'<div class="live-chat-line '+(x.message_type==='ai_welcome'?'ai':'')+(x.royal_frame?' royal-message-frame':'')+(x.royal_entry?' royal-entry-trigger':'')+'">'+(x.royal_entry?'<strong class="royal-entry-banner">♛ ROYAL ENTRY · LEVEL '+Number(x.level||7)+'</strong>':'')+'<b>'+escapeLiveText(x.display_name||'Member')+(x.royal_frame?'<em class="royal-level-tag">♛ LV '+Number(x.level||7)+'</em>':'')+'</b><span>'+escapeLiveText(x.message)+'</span></div>').join('');node.scrollTop=node.scrollHeight;}catch(e){const node=document.getElementById('liveCommentOverlay');if(node)node.innerHTML='<small>Live chat unavailable: '+escapeLiveText(e.message)+'</small>';}}
async function sendViewerLiveChat(){if(liveChatSending||!selectedPublicLive)return;const input=document.getElementById('viewerLiveChatInput'),message=input?.value.trim();if(!message)return;liveChatSending=true;try{const c=window.mastiSupabase;const {error}=await c.rpc('live_send_chat',{p_live_room_id:selectedPublicLive.id,p_message:message,p_message_type:'text'});if(error)throw error;input.value='';await refreshViewerLiveChat();}catch(e){say('Chat not sent: '+e.message);}finally{liveChatSending=false;}}

let hostLivePauseTimer=null,hostLivePauseCountdownTimer=null,hostLivePausedUntil=0,hostLiveMicEnabled=true,hostLiveCameraEnabled=true,hostLivePrePauseMic=true,hostLivePrePauseCamera=true;
function updateHostLiveControlLabels(){const mic=document.getElementById('hostLiveMicToggle'),cam=document.getElementById('hostLiveCameraToggle'),pause=document.getElementById('hostLivePauseButton');if(mic)mic.textContent=hostLiveMicEnabled?'🎙 Mic On':'🔇 Mic Off';if(cam)cam.textContent=hostLiveCameraEnabled?'📷 Camera On':'📷 Camera Off';if(pause)pause.textContent=hostLivePausedUntil?'▶ Resume Live':'Ⅱ Pause';}
async function setHostLiveMic(){if(!hostPublicRoom)return;try{hostLiveMicEnabled=!hostLiveMicEnabled;await hostPublicRoom.localParticipant.setMicrophoneEnabled(hostLiveMicEnabled);updateHostLiveControlLabels();}catch(e){hostLiveMicEnabled=!hostLiveMicEnabled;say('Microphone control failed: '+e.message);}}
async function setHostLiveCamera(){if(!hostPublicRoom)return;try{hostLiveCameraEnabled=!hostLiveCameraEnabled;if(hostLiveEffectsTrack){hostLiveEffectsTrack.enabled=hostLiveCameraEnabled;const video=document.getElementById('hostLiveVideo');if(video)video.style.visibility=hostLiveCameraEnabled?'visible':'hidden';}else await hostPublicRoom.localParticipant.setCameraEnabled(hostLiveCameraEnabled);updateHostLiveControlLabels();}catch(e){hostLiveCameraEnabled=!hostLiveCameraEnabled;say('Camera control failed: '+e.message);}}
async function resumeHostLivePause(auto=false){if(!hostPublicRoom||!hostLivePausedUntil)return;clearTimeout(hostLivePauseTimer);clearInterval(hostLivePauseCountdownTimer);hostLivePauseTimer=null;hostLivePauseCountdownTimer=null;try{if(hostLiveEffectsTrack){hostLiveEffectsTrack.enabled=hostLivePrePauseCamera;const video=document.getElementById('hostLiveVideo');if(video)video.style.visibility=hostLivePrePauseCamera?'visible':'hidden';}else await hostPublicRoom.localParticipant.setCameraEnabled(hostLivePrePauseCamera);await hostPublicRoom.localParticipant.setMicrophoneEnabled(hostLivePrePauseMic);hostLiveCameraEnabled=hostLivePrePauseCamera;hostLiveMicEnabled=hostLivePrePauseMic;hostLivePausedUntil=0;const overlay=document.getElementById('hostLivePauseOverlay');if(overlay)overlay.hidden=true;const pill=document.getElementById('hostLiveStatusPill');if(pill)pill.textContent='● LIVE';const status=document.getElementById('hostLiveStatusText');if(status)status.textContent='Public broadcast · viewers can chat and send gifts';updateHostLiveControlLabels();if(auto)say('Your Live has automatically resumed.');}catch(e){say('Could not resume Live: '+e.message);}}
async function toggleHostLivePause(){if(!hostPublicRoom)return;if(hostLivePausedUntil){await resumeHostLivePause(false);return;}try{hostLivePrePauseCamera=hostLiveCameraEnabled;hostLivePrePauseMic=hostLiveMicEnabled;if(hostLiveEffectsTrack){hostLiveEffectsTrack.enabled=false;const video=document.getElementById('hostLiveVideo');if(video)video.style.visibility='hidden';}else await hostPublicRoom.localParticipant.setCameraEnabled(false);await hostPublicRoom.localParticipant.setMicrophoneEnabled(false);hostLiveCameraEnabled=false;hostLiveMicEnabled=false;hostLivePausedUntil=Date.now()+120000;const overlay=document.getElementById('hostLivePauseOverlay'),pauseMessage=document.getElementById('hostLivePauseMessage');if(pauseMessage)pauseMessage.textContent=(document.getElementById('hostLiveHostName')?.textContent||'Host')+' · Will be back soon';if(overlay)overlay.hidden=false;const pill=document.getElementById('hostLiveStatusPill');if(pill)pill.textContent='● LIVE';const status=document.getElementById('hostLiveStatusText');if(status)status.textContent='Will be back soon';updateHostLiveControlLabels();hostLivePauseTimer=setTimeout(()=>resumeHostLivePause(true),120000);}catch(e){hostLivePausedUntil=0;hostLiveCameraEnabled=true;hostLiveMicEnabled=true;say('Could not pause Live: '+e.message);updateHostLiveControlLabels();}}
function toggleHostLiveGames(){const panel=document.getElementById('hostLiveGamesPanel');if(panel)panel.hidden=!panel.hidden;}
async function refreshHostLiveData(){if(current!=='hostlive'||!hostActiveLiveId)return;const c=window.mastiSupabase;try{const {data,error}=await c.rpc('live_get_host_state',{p_live_room_id:hostActiveLiveId});if(error)throw error;const state=data||{},viewers=state.viewers||[],messages=state.messages||[],count=Number(state.viewer_count||0);const viewerCount=document.getElementById('hostLiveViewerCount');if(viewerCount)viewerCount.textContent=count+' '+(count===1?'viewer':'viewers');const rankEl=document.getElementById('hostLiveHourlyRank');if(rankEl){const {data:rankData,error:rankError}=await c.rpc('host_get_hourly_rank');if(rankError)throw rankError;const rank=Array.isArray(rankData)?rankData[0]:rankData;rankEl.textContent='📶 Hourly Rank · '+(rank&&Number(rank.hourly_rank)>0?'#'+Number(rank.hourly_rank):'—');}const list=document.getElementById('hostLiveViewerList');if(list)list.innerHTML=count?viewers.map(v=>'<div class="host-viewer-row"><span>👤</span><b>'+escapeLiveText(v.display_name||'Viewer')+'</b><small>Watching</small></div>').join(''):'<p class="owner-muted">No viewers yet. Share your live to invite people.</p>';const chat=document.getElementById('hostLiveChatList');if(chat){chat.innerHTML=messages.map(x=>'<div class="live-chat-line '+(x.message_type==='ai_welcome'?'ai':'')+(x.royal_frame?' royal-message-frame':'')+(x.royal_entry?' royal-entry-trigger':'')+'">'+(x.royal_entry?'<strong class="royal-entry-banner">♛ ROYAL ENTRY · LEVEL '+Number(x.level||7)+'</strong>':'')+'<b>'+escapeLiveText(x.display_name||'Viewer')+(x.royal_frame?'<em class="royal-level-tag">♛ LV '+Number(x.level||7)+'</em>':'')+'</b><span>'+escapeLiveText(x.message)+'</span></div>').join('');chat.scrollTop=chat.scrollHeight;}}catch(e){const list=document.getElementById('hostLiveViewerList');if(list)list.textContent='Viewer list unavailable: '+e.message;}}
async function sendHostLiveChat(){const input=document.getElementById('hostLiveChatInput'),message=input?.value.trim();if(!message||!hostActiveLiveId)return;try{const c=window.mastiSupabase;const {error}=await c.rpc('live_send_chat',{p_live_room_id:hostActiveLiveId,p_message:message,p_message_type:'text'});if(error)throw error;input.value='';await refreshHostLiveData();}catch(e){say('Message not sent: '+e.message);}}

/* Live Ocean Battle — host-authoritative shared game over Supabase private Broadcast. */
let liveGameChannel=null,liveGameRole=null,liveGameRoomId=null,liveGameState=null,liveGameFrame=0,liveGameLastFrame=0,liveGameLastSync=0,liveGameUser=null,liveGameLastShotAt=0,liveGameViewerMinimized=false;
const LIVE_GAME_W=540,LIVE_GAME_H=960;
function liveGameTopic(roomId){return 'live-game:'+String(roomId||'');}
async function liveGameConnect(roomId,role){
 const c=window.mastiSupabase;if(!c)throw new Error('Supabase is not ready for Live games.');
 if(liveGameChannel){await c.removeChannel(liveGameChannel);liveGameChannel=null;}liveGameRole=null;liveGameRoomId=null;
 const {data:{session},error:sessionError}=await c.auth.getSession();if(sessionError||!session?.access_token)throw new Error('Please sign in again to join the Live game.');
 c.realtime.setAuth(session.access_token);
 const {data:{user},error:userError}=await c.auth.getUser();if(userError||!user)throw new Error('Could not verify your account.');
 const {data:profile}=await c.from('profiles').select('display_name').eq('id',user.id).maybeSingle();
 liveGameUser={id:user.id,name:profile?.display_name||user.user_metadata?.full_name||user.email?.split('@')[0]||'Player'};
 const channel=c.channel(liveGameTopic(roomId),{config:{private:true,broadcast:{ack:false,self:false}}});
 channel.on('broadcast',{event:'game_state'},message=>{
  const state=message?.payload||message;
  if(role!=='viewer'||!state)return;
  const wasActive=!!liveGameState?.active;liveGameState=state;if(state.active&&!wasActive)liveGameViewerMinimized=false;
  const overlay=document.getElementById('viewerLiveGameOverlay');
  if(overlay)overlay.hidden=!state.active||liveGameViewerMinimized;const reopen=document.getElementById('viewerLiveGameReopen');if(reopen)reopen.hidden=!state.active;
  liveGameDraw(document.getElementById('viewerLiveGameCanvas'),state);
  liveGameUpdateHud(state,'viewer');
 });
 channel.on('broadcast',{event:'game_shoot'},message=>{
  if(role!=='host'||!liveGameState?.active||liveGameState.paused)return;
  const shot=message?.payload||message;
  if(!shot||!Number.isFinite(Number(shot.x))||!Number.isFinite(Number(shot.y)))return;
  const x=Math.max(0,Math.min(1,Number(shot.x)))*LIVE_GAME_W;
  const y=Math.max(0,Math.min(1,Number(shot.y)))*LIVE_GAME_H;
  liveGameAddShot(x,y,shot.user_id||'viewer',String(shot.display_name||'Viewer').slice(0,32));
 });
 await new Promise((resolve,reject)=>{
  let settled=false;
  channel.subscribe(status=>{
   if(status==='SUBSCRIBED'&&!settled){settled=true;resolve();}
   else if(['CHANNEL_ERROR','TIMED_OUT','CLOSED'].includes(status)&&!settled){settled=true;reject(new Error('Live game connection failed: '+status));}
  });
  setTimeout(()=>{if(!settled){settled=true;reject(new Error('Live game connection timed out.'));}},12000);
 });
 liveGameChannel=channel;liveGameRoomId=roomId;liveGameRole=role;
 return liveGameUser;
}
async function liveGameSend(event,payload){
 if(!liveGameChannel)throw new Error('Live game channel is not connected.');
 const result=await liveGameChannel.send({type:'broadcast',event,payload});
 if(result&&result!=='ok'&&result.status&&result.status!=='ok')throw new Error('Could not send game update.');
}
function liveGameAddShot(x,y,userId,userName){
 if(!liveGameState?.active||liveGameState.paused)return;
 const sx=x<LIVE_GAME_W/2?54:LIVE_GAME_W-54,sy=LIVE_GAME_H/2,dx=x-sx,dy=y-sy,len=Math.max(1,Math.hypot(dx,dy)),speed=13;
 liveGameState.shots.push({x:sx,y:sy,vx:dx/len*speed,vy:dy/len*speed,life:100,owner_id:userId,owner_name:userName});
 if(liveGameState.shots.length>90)liveGameState.shots.splice(0,liveGameState.shots.length-90);
}
function liveGameDraw(canvas,state){
 if(!canvas||!state)return;const ctx=canvas.getContext('2d');if(!ctx)return;
 const W=LIVE_GAME_W,H=LIVE_GAME_H;if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}
 const ts=performance.now();drawOceanArenaBackground(ctx,W,H,ts);
 (state.targets||[]).forEach(f=>drawArcadeFish(ctx,f,ts));
 (state.shots||[]).forEach(p=>{ctx.save();ctx.shadowColor='#fff1a0';ctx.shadowBlur=14;ctx.strokeStyle='#fff0a2';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*2.2,p.y-p.vy*2.2);ctx.stroke();ctx.restore();});
 (state.bursts||[]).forEach(b=>drawArcadeBurst(ctx,b,ts));
 [[54,'left'],[W-54,'right']].forEach(([x])=>drawArcadeCannon(ctx,x,H/2,state.aim?.x??W/2,state.aim?.y??H/2,ts));
 if(state.paused||!state.active){ctx.fillStyle='rgba(1,8,22,.62)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#ffe8a3';ctx.textAlign='center';ctx.font='bold 46px Georgia';ctx.fillText(state.paused?'GAME PAUSED':'GAME ENDED',W/2,H/2);}
}
function liveGameUpdateHud(state,role){
 const players=Object.values(state.players||{}).sort((a,b)=>Number(b.score||0)-Number(a.score||0)).slice(0,3);
 const board=players.length?players.map((p,i)=>(i+1)+'. '+String(p.name||'Player')+' '+Number(p.score||0)).join('   ·   '):'Be the first to score!';
 const score=role==='host'?document.getElementById('hostLiveGameScore'):document.getElementById('viewerLiveGameScore');
 if(score)score.textContent=board;
 const status=role==='host'?document.getElementById('hostLiveGameStatus'):document.getElementById('viewerLiveGameStatus');
 if(status)status.textContent=state.paused?'Host paused the game':state.active?'Tap anywhere in the arena to fire · '+Number(state.level||1)+' level':'The host ended the game';
 const pause=document.getElementById('hostLiveGamePause');if(pause)pause.textContent=state.paused?'▶ Resume':'Ⅱ Pause';
}
function liveGameHostLoop(){
 if(liveGameFrame)cancelAnimationFrame(liveGameFrame);liveGameLastFrame=0;liveGameLastSync=0;
 const tick=ts=>{
  if(liveGameRole!=='host'||!liveGameState?.active){liveGameFrame=0;return;}
  liveGameFrame=requestAnimationFrame(tick);
  const dt=Math.min(2,(ts-liveGameLastFrame)/16.67||1);liveGameLastFrame=ts;
  if(!liveGameState.paused){
   liveGameState.spawn=(liveGameState.spawn||0)+dt;
   if(liveGameState.spawn>Math.max(20,52-(liveGameState.level||1)*1.1)){
    const lv=Number(liveGameState.level||1),boss=lv>=3&&lv%3===0&&Number(liveGameState.boss_level||0)!==lv;
    if(boss){
     liveGameState.targets.push({x:LIVE_GAME_W+125,y:LIVE_GAME_H*.5,vx:-.72,vy:0,r:61,hp:22+lv*2,max_hp:22+lv*2,value:1200,boss:true,phase:Math.random()*6.28,kind:3,colors:['#d6a1ff','#713bd0'],amp:18,seed:Math.random()*8});
     liveGameState.boss_level=lv;
    }else{
     const count=2+Math.min(3,Math.floor(lv/2)),fromLeft=Math.random()>.5,dir=fromLeft?1:-1;
     const palettes=[['#ffb347','#f36b32'],['#56d6df','#177da8'],['#ff83bd','#b83b8a'],['#b8e66b','#559b3d'],['#b79bff','#6b54c8'],['#ffd96a','#d98b25']];
     for(let i=0;i<count;i++){
      const big=Math.random()>.82,r=big?39:20+Math.random()*13;
      liveGameState.targets.push({x:fromLeft?-r*2:LIVE_GAME_W+r*2,y:115+Math.random()*(LIVE_GAME_H-230),vx:dir*(1.35+Math.random()*1.7+lv*.05),vy:(Math.random()-.5)*.5,r,hp:big?3:1,max_hp:big?3:1,value:big?100:10+Math.floor(Math.random()*35),boss:false,phase:Math.random()*6.28,kind:Math.floor(Math.random()*4),colors:palettes[Math.floor(Math.random()*palettes.length)],amp:12+Math.random()*25,seed:Math.random()*8});
     }
    }
    liveGameState.spawn=0;
   }
   liveGameState.targets.forEach(f=>{f.x+=f.vx*dt;f.y+=(f.vy||0)*dt+Math.sin(ts*.0018+(f.phase||f.y))*Math.min(1.1,(f.amp||18)*.035)*dt;if(f.y<f.r+18||f.y>LIVE_GAME_H-f.r-18)f.vy=-(f.vy||0);});
   liveGameState.bursts=(liveGameState.bursts||[]).map(b=>({...b,life:b.life-dt})).filter(b=>b.life>0);
   liveGameState.shots.forEach(p=>{
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;
    if(p.dead)return;
    for(const f of liveGameState.targets){
     if(Math.hypot(f.x-p.x,f.y-p.y)<f.r+8){p.dead=true;f.hp--;liveGameState.bursts.push({x:p.x,y:p.y,life:13,maxLife:13,radius:9,spin:Math.random()});if(f.hp<=0){liveGameState.bursts.push({x:f.x,y:f.y,life:35,maxLife:35,radius:f.r*.7,text:'+'+f.value,spin:0});const who=liveGameState.players[p.owner_id]||(liveGameState.players[p.owner_id]={name:p.owner_name||'Player',score:0});who.score=Number(who.score||0)+f.value;liveGameState.total_score=Number(liveGameState.total_score||0)+f.value;liveGameState.targets=liveGameState.targets.filter(x=>x!==f);}break;}
    }
   });
   liveGameState.targets=liveGameState.targets.filter(f=>f.x>-100&&f.x<LIVE_GAME_W+100&&f.hp>0);
   liveGameState.shots=liveGameState.shots.filter(p=>!p.dead&&p.life>0&&p.x>-30&&p.x<LIVE_GAME_W+30&&p.y>-30&&p.y<LIVE_GAME_H+30);
   liveGameState.level=1+Math.floor(Number(liveGameState.total_score||0)/500);
  }
  liveGameDraw(document.getElementById('hostLiveGameCanvas'),liveGameState);liveGameUpdateHud(liveGameState,'host');
  if(ts-liveGameLastSync>140){liveGameLastSync=ts;liveGameSend('game_state',liveGameState).catch(e=>console.warn('Live game sync failed',e));}
 };
 liveGameFrame=requestAnimationFrame(tick);
}
async function startHostLiveOceanBattle(){
 if(!hostActiveLiveId)return say('Start your Live broadcast first.');
 try{
  if(liveGameRole!=='host'||liveGameRoomId!==hostActiveLiveId)await liveGameConnect(hostActiveLiveId,'host');
  liveGameState={active:true,paused:false,score:0,total_score:0,level:1,spawn:0,boss_level:0,targets:[],shots:[],bursts:[],players:{},started_at:new Date().toISOString()};
  const overlay=document.getElementById('hostLiveGameOverlay');if(overlay)overlay.hidden=false;const showGame=document.getElementById('hostLiveShowOceanBattle');if(showGame)showGame.hidden=false;const hostCanvas=document.getElementById('hostLiveGameCanvas');if(hostCanvas)hostCanvas.onpointerdown=e=>{e.preventDefault();const r=hostCanvas.getBoundingClientRect();const x=Math.max(0,Math.min(LIVE_GAME_W,(e.clientX-r.left)/r.width*LIVE_GAME_W)),y=Math.max(0,Math.min(LIVE_GAME_H,(e.clientY-r.top)/r.height*LIVE_GAME_H));liveGameAddShot(x,y,liveGameUser?.id||'host',liveGameUser?.name||'Host');playOceanSound('fire');};
  await liveGameSend('game_state',liveGameState);liveGameHostLoop();toggleHostLiveGames();
  say('Ocean Battle is now live for your viewers!');
 }catch(e){say('Could not start multiplayer game: '+e.message);}
}
async function toggleHostLiveGamePause(){
 if(liveGameRole!=='host'||!liveGameState?.active)return;
 liveGameState.paused=!liveGameState.paused;liveGameDraw(document.getElementById('hostLiveGameCanvas'),liveGameState);liveGameUpdateHud(liveGameState,'host');
 try{await liveGameSend('game_state',liveGameState);}catch(e){say(e.message);}
}
async function endHostLiveOceanBattle(){
 if(liveGameRole!=='host'||!liveGameState)return;
 liveGameState.active=false;liveGameState.paused=false;
 try{await liveGameSend('game_state',liveGameState);}catch(e){}
 if(liveGameFrame)cancelAnimationFrame(liveGameFrame);liveGameFrame=0;
 const overlay=document.getElementById('hostLiveGameOverlay');if(overlay)overlay.hidden=true;const showGame=document.getElementById('hostLiveShowOceanBattle');if(showGame)showGame.hidden=true;
 liveGameState=null;
}
async function liveGameViewerShoot(event){
 if(liveGameRole!=='viewer'||!liveGameChannel||!liveGameState?.active||liveGameState.paused)return;
 const canvas=document.getElementById('viewerLiveGameCanvas');if(!canvas)return;
 const r=canvas.getBoundingClientRect(),x=Math.max(0,Math.min(1,(event.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(event.clientY-r.top)/r.height));
 try{const now=Date.now();if(now-liveGameLastShotAt<110)return;liveGameLastShotAt=now;await liveGameSend('game_shoot',{x,y,user_id:liveGameUser?.id||'viewer',display_name:liveGameUser?.name||'Viewer'});}catch(e){say('Your shot did not reach the game. '+e.message);}
}
function attachViewerLiveGameControls(){
 const canvas=document.getElementById('viewerLiveGameCanvas');if(canvas)canvas.onpointerdown=e=>{e.preventDefault();liveGameViewerShoot(e);};const minimize=document.getElementById('viewerLiveGameMinimize');if(minimize)minimize.onclick=()=>{liveGameViewerMinimized=true;const overlay=document.getElementById('viewerLiveGameOverlay');if(overlay)overlay.hidden=true;};const reopen=document.getElementById('viewerLiveGameReopen');if(reopen)reopen.onclick=()=>{liveGameViewerMinimized=false;const overlay=document.getElementById('viewerLiveGameOverlay');if(overlay&&liveGameState?.active)overlay.hidden=false;};
}
async function liveGameDisconnect(){
 const c=window.mastiSupabase;
 if(liveGameFrame)cancelAnimationFrame(liveGameFrame);liveGameFrame=0;
 if(liveGameChannel&&c){const old=liveGameChannel;liveGameChannel=null;await c.removeChannel(old);}
 liveGameRole=null;liveGameRoomId=null;liveGameState=null;liveGameUser=null;
 const viewer=document.getElementById('viewerLiveGameOverlay'),host=document.getElementById('hostLiveGameOverlay');
 if(viewer)viewer.hidden=true;if(host)host.hidden=true;liveGameViewerMinimized=false;
}

/* Framing: prefer the phone camera's native 4:3 photo sensor mode (portrait devices may
   report the rotated equivalent 3:4). Avoid forcing a narrow video aspect preset, which can
   make Android select a cropped selfie stream. Never apply digital zoom. */
async function mastiOpenFramedCamera(LK){
 const sizes=[[1280,960],[960,720],[640,480]];let lastError=null,track=null;
 for(const [w,h] of sizes){
  try{track=await LK.createLocalVideoTrack({facingMode:'user',resolution:{width:w,height:h,frameRate:24}});break;}catch(e){lastError=e;}
 }
 if(!track){try{track=await LK.createLocalVideoTrack({facingMode:'user'});}catch(e){throw lastError||e;}}
 await applyAdaptiveSelfieCamera(track);
 try{
  const media=track.mediaStreamTrack,s=media?.getSettings?.()||{},caps=media?.getCapabilities?.()||{};
  console.info('Native 4:3 selfie capture:',s.width+'x'+s.height,'zoom:',s.zoom,'zoomRange:',JSON.stringify(caps.zoom||null));
 }catch(e){}
 return track;
}
async function applyAdaptiveSelfieCamera(track){const media=track?.mediaStreamTrack;if(!media)return;try{const caps=media.getCapabilities?.()||{},advanced={};window.__mastiCameraCaps={zoom:caps.zoom||null,width:caps.width||null,height:caps.height||null,aspectRatio:caps.aspectRatio||null,facingMode:caps.facingMode||null};if(caps.zoom&&Number.isFinite(caps.zoom.min)){try{await media.applyConstraints({advanced:[{zoom:caps.zoom.min}]});}catch(zoomError){console.warn('Minimum zoom not applied:',zoomError);}}if(caps.focusMode?.includes?.('continuous'))advanced.focusMode='continuous';if(caps.exposureMode?.includes?.('continuous'))advanced.exposureMode='continuous';if(caps.whiteBalanceMode?.includes?.('continuous'))advanced.whiteBalanceMode='continuous';if(Object.keys(advanced).length)await media.applyConstraints({advanced:[advanced]});}catch(e){console.warn('Adaptive front-camera controls unavailable:',e);}try{const settings=media.getSettings?.();if(settings?.width&&settings?.height)console.info('Front camera active:',settings.width+'x'+settings.height);}catch(e){}}
async function loadHostLiveRoom(){if(!hostActiveLiveId||!hostPublicRoom){say('No active Live broadcast found.');render('hoststudio');return;}const video=document.getElementById('hostLiveVideo');if(video){video.muted=true;video.autoplay=true;video.playsInline=true;video.setAttribute('playsinline','');video.style.display='block';video.style.width='100%';video.style.height='100%';video.style.objectFit='cover';let pubs=Array.from(hostPublicRoom.localParticipant.videoTrackPublications.values());let track=pubs.find(p=>p.track)?.track;if(!track){const LK=await getLiveKit();track=await mastiOpenFramedCamera(LK);await hostPublicRoom.localParticipant.publishTrack(track,{source:LK.Track.Source.Camera});}if(track){if(track.mediaStreamTrack){track.mediaStreamTrack.enabled=true;await applyAdaptiveSelfieCamera(track);}track.attach(video);await video.play().catch(()=>{});}}const earlyMic=document.getElementById('hostLiveMicToggle'),earlyCam=document.getElementById('hostLiveCameraToggle'),earlyPause=document.getElementById('hostLivePauseButton'),earlyGames=document.getElementById('hostLiveGamesButton'),earlyGift=document.getElementById('hostLiveGiftButton'),earlyChat=document.getElementById('hostLiveChatFocus'),earlySend=document.getElementById('hostLiveChatSend'),earlyFilters=document.getElementById('hostLiveFiltersButton'),earlyPanel=document.getElementById('hostLiveFiltersPanel'),earlyClose=document.getElementById('hostLiveFiltersClose');if(earlyMic)earlyMic.onclick=setHostLiveMic;if(earlyCam)earlyCam.onclick=setHostLiveCamera;if(earlyPause)earlyPause.onclick=toggleHostLivePause;if(earlyGames)earlyGames.onclick=toggleHostLiveGames;if(earlyGift)earlyGift.onclick=()=>document.getElementById('hostGiftEvents')?.scrollIntoView({behavior:'smooth',block:'center'});if(earlyChat)earlyChat.onclick=()=>document.getElementById('hostLiveChatInput')?.focus();if(earlySend)earlySend.onclick=sendHostLiveChat;if(earlyFilters&&earlyPanel)earlyFilters.onclick=()=>{earlyPanel.hidden=!earlyPanel.hidden;};if(earlyClose&&earlyPanel)earlyClose.onclick=()=>{earlyPanel.hidden=true;};document.querySelectorAll('[data-host-filter]').forEach(option=>option.onclick=()=>{const effects={none:'none',beauty:'brightness(1.10) contrast(.92) saturate(1.08)',bright:'brightness(1.22) contrast(1.06) saturate(1.16)',glam:'brightness(1.12) contrast(1.12) saturate(1.3)',warm:'sepia(.2) saturate(1.22) brightness(1.08)',cool:'saturate(.9) hue-rotate(18deg) brightness(1.06)',rosy:'saturate(1.3) hue-rotate(-14deg) brightness(1.1)',vintage:'sepia(.42) contrast(.9) saturate(.78)',mono:'grayscale(1) contrast(1.12)',soft:'brightness(1.12) contrast(.9) saturate(1.12)',cinema:'contrast(1.2) saturate(.82) brightness(.94)',sunset:'sepia(.28) hue-rotate(-12deg) saturate(1.5) brightness(1.05)',mint:'hue-rotate(42deg) saturate(.9) brightness(1.08)',dream:'saturate(1.35) brightness(1.12) contrast(.88)',dramatic:'contrast(1.35) saturate(1.1) brightness(.9)',neon:'saturate(1.8) hue-rotate(24deg) contrast(1.15)'};setHostLiveEffectFilter(option.dataset.hostFilter);document.querySelectorAll('[data-host-filter]').forEach(x=>x.classList.toggle('selected',x===option));document.querySelectorAll('[data-host-sticker]').forEach(sticker=>sticker.onclick=()=>{const layer=document.getElementById('hostLiveStickerOverlay');if(layer)layer.textContent=sticker.dataset.hostSticker==='none'?'':sticker.dataset.hostSticker;setHostLiveEffectSticker(sticker.dataset.hostSticker);document.querySelectorAll('[data-host-sticker]').forEach(x=>x.classList.toggle('selected',x===sticker));});});const earlyInput=document.getElementById('hostLiveChatInput');if(earlyInput)earlyInput.addEventListener('keydown',e=>{if(e.key==='Enter')sendHostLiveChat();});const c=window.mastiSupabase,u=await getCurrentUser();try{await liveGameConnect(hostActiveLiveId,'host');}catch(gameConnectError){say('Live game is unavailable: '+gameConnectError.message);}const {data:p}=await c.from('profiles').select('display_name').eq('id',u.id).maybeSingle();const name=document.getElementById('hostLiveHostName');if(name)name.textContent=p?.display_name||'Your Live';const controlsToggle=document.getElementById('hostLiveControlsToggle'),controlsPanel=document.getElementById('hostLiveControlsPanel'),controlsClose=document.getElementById('hostLiveControlsClose');if(controlsToggle&&controlsPanel)controlsToggle.onclick=()=>{controlsPanel.hidden=!controlsPanel.hidden;controlsToggle.setAttribute('aria-expanded',String(!controlsPanel.hidden));};if(controlsClose&&controlsPanel&&controlsToggle)controlsClose.onclick=()=>{controlsPanel.hidden=true;controlsToggle.setAttribute('aria-expanded','false');};const hourlyRankButton=document.getElementById('hostLiveHourlyRank');if(hourlyRankButton)hourlyRankButton.onclick=()=>render('ranking');const end=document.getElementById('hostLiveEndButton');if(end)end.onclick=async()=>{if(!confirm('End your public Live?'))return;try{await endHostLiveOceanBattle();await liveGameDisconnect();clearTimeout(hostLivePauseTimer);clearInterval(hostLivePauseCountdownTimer);hostLivePausedUntil=0;await callLiveApi({action:'stop_live',live_room_id:hostActiveLiveId});if(hostPublicRoom){await hostPublicRoom.disconnect();hostPublicRoom=null;}hostActiveLiveId=null;clearInterval(hostPollTimer);clearInterval(hostLiveRefreshTimer);hostPollTimer=null;hostLiveRefreshTimer=null;render('hoststudio');say('Your Live has ended.');}catch(e){say('Could not end Live: '+e.message);}};const mic=document.getElementById('hostLiveMicToggle');if(mic)mic.onclick=setHostLiveMic;const camera=document.getElementById('hostLiveCameraToggle');if(camera)camera.onclick=setHostLiveCamera;const filtersButton=document.getElementById('hostLiveFiltersButton'),filtersPanel=document.getElementById('hostLiveFiltersPanel'),filtersClose=document.getElementById('hostLiveFiltersClose'),hostVideo=document.getElementById('hostLiveVideo');if(filtersButton&&filtersPanel)filtersButton.onclick=()=>{filtersPanel.hidden=!filtersPanel.hidden;};if(filtersClose&&filtersPanel)filtersClose.onclick=()=>{filtersPanel.hidden=true;};document.querySelectorAll('[data-host-filter]').forEach(option=>option.onclick=()=>{const effects={none:'none',beauty:'brightness(1.10) contrast(.92) saturate(1.08)',bright:'brightness(1.22) contrast(1.06) saturate(1.16)',glam:'brightness(1.12) contrast(1.12) saturate(1.3)',warm:'sepia(.2) saturate(1.22) brightness(1.08)',cool:'saturate(.9) hue-rotate(18deg) brightness(1.06)',rosy:'saturate(1.3) hue-rotate(-14deg) brightness(1.1)',vintage:'sepia(.42) contrast(.9) saturate(.78)',mono:'grayscale(1) contrast(1.12)',soft:'brightness(1.12) contrast(.9) saturate(1.12)',cinema:'contrast(1.2) saturate(.82) brightness(.94)',sunset:'sepia(.28) hue-rotate(-12deg) saturate(1.5) brightness(1.05)',mint:'hue-rotate(42deg) saturate(.9) brightness(1.08)',dream:'saturate(1.35) brightness(1.12) contrast(.88)',dramatic:'contrast(1.35) saturate(1.1) brightness(.9)',neon:'saturate(1.8) hue-rotate(24deg) contrast(1.15)'};setHostLiveEffectFilter(option.dataset.hostFilter);document.querySelectorAll('[data-host-filter]').forEach(x=>x.classList.toggle('selected',x===option));document.querySelectorAll('[data-host-sticker]').forEach(sticker=>sticker.onclick=()=>{const layer=document.getElementById('hostLiveStickerOverlay');if(layer)layer.textContent=sticker.dataset.hostSticker==='none'?'':sticker.dataset.hostSticker;document.querySelectorAll('[data-host-sticker]').forEach(x=>x.classList.toggle('selected',x===sticker));});});const pause=document.getElementById('hostLivePauseButton');if(pause)pause.onclick=toggleHostLivePause;const games=document.getElementById('hostLiveGamesButton');if(games)games.onclick=toggleHostLiveGames;const gamesClose=document.getElementById('hostLiveGamesClose');if(gamesClose)gamesClose.onclick=toggleHostLiveGames;const startGame=document.getElementById('hostLiveStartOceanBattle');if(startGame){startGame.disabled=true;startGame.textContent='🎮 Games · Coming Soon';startGame.onclick=()=>say('Games are coming soon. We are preparing a better experience!');}const gamePause=document.getElementById('hostLiveGamePause');if(gamePause)gamePause.onclick=toggleHostLiveGamePause;const gameEnd=document.getElementById('hostLiveGameEnd');if(gameEnd)gameEnd.onclick=endHostLiveOceanBattle;const gameMinimize=document.getElementById('hostLiveGameMinimize');if(gameMinimize)gameMinimize.onclick=()=>{const overlay=document.getElementById('hostLiveGameOverlay');if(overlay)overlay.hidden=true;};const showGame=document.getElementById('hostLiveShowOceanBattle');if(showGame)showGame.onclick=()=>{const overlay=document.getElementById('hostLiveGameOverlay');if(overlay&&liveGameState?.active)overlay.hidden=false;};const gift=document.getElementById('hostLiveGiftButton');if(gift)gift.onclick=()=>{const target=document.getElementById('hostGiftEventsList')||document.getElementById('hostLiveGiftEvents')||document.getElementById('hostLiveViewerList');target?.scrollIntoView({behavior:'smooth',block:'center'});if(!target)say('Recent gifts are shown in the Host Studio after the Live ends.');};const chatFocus=document.getElementById('hostLiveChatFocus');if(chatFocus)chatFocus.onclick=()=>document.getElementById('hostLiveChatInput')?.focus();const openGame=document.querySelector('[data-host-open-game]');if(openGame)openGame.onclick=()=>{previous='hostlive';render('game');};hostLiveMicEnabled=true;hostLiveCameraEnabled=true;updateHostLiveControlLabels();const send=document.getElementById('hostLiveChatSend');if(send)send.onclick=sendHostLiveChat;const input=document.getElementById('hostLiveChatInput');if(input)input.addEventListener('keydown',e=>{if(e.key==='Enter')sendHostLiveChat();});clearInterval(hostLiveRefreshTimer);hostLiveRefreshTimer=setInterval(refreshHostLiveData,2500);await refreshHostLiveData();await loadHostGiftEvents();}
let viewerLiveSoundEnabled=true,viewerLiveMicEnabled=false,viewerPrivateSoundEnabled=true,viewerPrivateMicEnabled=true;
function bindViewerLiveMediaControls(){
 const sound=document.getElementById('viewerLiveSoundToggle'),mic=document.getElementById('viewerLiveMicToggle');
 if(sound)sound.onclick=()=>{viewerLiveSoundEnabled=!viewerLiveSoundEnabled;document.querySelectorAll('audio').forEach(a=>a.muted=!viewerLiveSoundEnabled);sound.textContent=viewerLiveSoundEnabled?'🔊 Sound On':'🔇 Sound Off';};
 if(mic)mic.onclick=async()=>{try{if(!viewerPublicRoom)throw new Error('Live room is not connected yet.');if(!viewerLiveMicEnabled){await viewerPublicRoom.localParticipant.setMicrophoneEnabled(true);viewerLiveMicEnabled=true;}else{await viewerPublicRoom.localParticipant.setMicrophoneEnabled(false);viewerLiveMicEnabled=false;}mic.textContent=viewerLiveMicEnabled?'🎙 Mic On':'🎙 Mic Off';}catch(e){say('Microphone unavailable: '+(e.message||'permission denied'));}};
}
function bindViewerPrivateControls(room){
 const sound=document.getElementById('viewerPrivateSoundToggle'),mic=document.getElementById('viewerPrivateMicToggle'),gift=document.getElementById('viewerPrivateGiftButton');
 if(sound){sound.textContent=viewerPrivateSoundEnabled?'🔊 Sound On':'🔇 Sound Off';sound.onclick=()=>{viewerPrivateSoundEnabled=!viewerPrivateSoundEnabled;document.querySelectorAll('audio').forEach(a=>{if(a.closest('#viewerPrivateCallPanel')||a.dataset.mastiCallAudio==='1')a.muted=!viewerPrivateSoundEnabled});sound.textContent=viewerPrivateSoundEnabled?'🔊 Sound On':'🔇 Sound Off';};}
 if(mic){mic.textContent=viewerPrivateMicEnabled?'🎙 Mic On':'🎙 Mic Off';mic.onclick=async()=>{try{viewerPrivateMicEnabled=!viewerPrivateMicEnabled;await room.localParticipant.setMicrophoneEnabled(viewerPrivateMicEnabled);mic.textContent=viewerPrivateMicEnabled?'🎙 Mic On':'🎙 Mic Off';}catch(e){viewerPrivateMicEnabled=!viewerPrivateMicEnabled;say('Microphone unavailable: '+(e.message||'permission denied'));}};}
 if(gift)gift.onclick=()=>{if(!selectedPublicLive){say('Host gift is available while connected to Live.');return;}previous='watchlive';render('giftgallery');};
}
async function joinSelectedPublicLive(){
 const msg=document.getElementById('viewerLiveMessage'),video=document.getElementById('viewerLiveVideo');if(!selectedPublicLive||!msg||!video)return;
 try{msg.textContent='Connecting to public Live…';const data=await callLiveApi({action:'join_live',live_room_id:selectedPublicLive.id});const LK=await getLiveKit();const room=new LK.Room({adaptiveStream:true,dynacast:true});
 room.on('trackSubscribed',track=>{if(track.kind==='video'){track.attach(video);video.autoplay=true;video.playsInline=true;video.play?.().catch(()=>{});}else if(track.kind==='audio'){const audio=track.attach();audio.autoplay=true;audio.muted=!viewerLiveSoundEnabled;audio.play?.().catch(()=>{});}});room.on('trackUnsubscribed',track=>track.detach());const showHostBackSoon=()=>{const overlay=document.getElementById('viewerLivePauseOverlay'),label=document.getElementById('viewerLivePauseMessage');if(label)label.textContent=(selectedPublicLive.host?.display_name||'Host')+' · Will be back soon';if(overlay)overlay.hidden=false;};const hideHostBackSoon=()=>{const overlay=document.getElementById('viewerLivePauseOverlay');if(overlay)overlay.hidden=true;};room.on('trackMuted',(publication)=>{if(publication.kind==='video'||publication.track?.kind==='video')showHostBackSoon();});room.on('trackUnmuted',(publication)=>{if(publication.kind==='video'||publication.track?.kind==='video')hideHostBackSoon();});await room.connect(data.livekit_url,data.participant_token);viewerPublicRoom=room;bindViewerLiveMediaControls();viewerLiveMicEnabled=false;const liveMic=document.getElementById('viewerLiveMicToggle');if(liveMic)liveMic.textContent='🎙 Mic Off';
 const c=window.mastiSupabase;const {data:hostProfile}=await c.from('profiles').select('avatar_frame').eq('id',selectedPublicLive.host_user_id).maybeSingle();const liveAvatar=document.getElementById('viewerLiveHostAvatar');if(liveAvatar){liveAvatar.classList.remove('frame-vip','frame-svip');const frame=String(hostProfile?.avatar_frame||selectedPublicLive.host?.avatar_frame||'').toLowerCase();if(frame==='vip'||frame==='svip')liveAvatar.classList.add('frame-'+frame);}const {error:presenceError}=await c.rpc('live_join_room_presence',{p_live_room_id:selectedPublicLive.id});if(presenceError)throw presenceError;try{await liveGameConnect(selectedPublicLive.id,'viewer');attachViewerLiveGameControls();}catch(gameJoinError){console.warn('Live game channel unavailable',gameJoinError);msg.textContent='Live connected. Multiplayer game channel is temporarily unavailable.';}
 const welcome=await callLiveApi({action:'ai_live_welcome',live_room_id:selectedPublicLive.id});if(!welcome.persisted)throw new Error('AI welcome could not be saved.');
 await refreshViewerLiveChat();clearInterval(liveChatTimer);liveChatTimer=setInterval(refreshViewerLiveChat,2500);clearInterval(livePresenceTimer);livePresenceTimer=setInterval(async()=>{try{await c.rpc('live_heartbeat',{p_live_room_id:selectedPublicLive.id});}catch(e){}},15000);
 msg.textContent='Watching '+(selectedPublicLive.host?.display_name||'host')+'. You can chat and send gifts.';
 }catch(e){msg.textContent='Could not join Live: '+e.message;}
}
async function requestViewerPrivateCall(){
 const msg=document.getElementById('viewerLiveMessage');const button=document.getElementById('requestPrivateCallButton');
 if(!selectedPublicLive||!msg)return;
 if(button){button.disabled=true;button.textContent='Sending…';}
 try{const data=await callLiveApi({action:'request_call',host_user_id:selectedPublicLive.host_user_id,live_room_id:selectedPublicLive.id});viewerCallId=data.session_id;msg.textContent='Private call request sent. Waiting for host approval…';
  viewerPollTimer=setInterval(async()=>{try{const st=await callLiveApi({action:'call_status',session_id:viewerCallId});
   if(st.status==='accepted'){clearInterval(viewerPollTimer);viewerPollTimer=null;if(viewerPublicRoom){await viewerPublicRoom.disconnect();viewerPublicRoom=null;}
    const join=await callLiveApi({action:'join_private',session_id:viewerCallId});const LK=await getLiveKit();const room=new LK.Room({adaptiveStream:true,dynacast:true});
    const remote=document.getElementById('viewerPrivateRemoteVideo');room.on('trackSubscribed',track=>{if(track.kind==='video'&&remote){track.attach(remote);remote.autoplay=true;remote.playsInline=true;remote.style.width='100%';remote.style.height='100%';remote.style.objectFit='cover';remote.style.objectPosition='center center';remote.play?.().catch(()=>{});}else if(track.kind==='audio'){const audio=track.attach();audio.autoplay=true;audio.dataset.mastiCallAudio='1';audio.muted=!viewerPrivateSoundEnabled;audio.play?.().catch(()=>{});}});room.on('trackUnsubscribed',track=>track.detach());
    await room.connect(join.livekit_url,join.participant_token);viewerPrivateRoom=room;bindViewerPrivateControls(room);
    // Publish the caller's camera and microphone as well: private calls are two-way.
    try{
     const panel=document.getElementById('viewerPrivateCallPanel');
     let local=document.getElementById('viewerPrivateLocalVideo');
     await requestWebMediaPermissions({audio:true,video:true});
     const framedLK=await getLiveKit();const framedCam=await mastiOpenFramedCamera(framedLK);await room.localParticipant.publishTrack(framedCam,{source:framedLK.Track.Source.Camera});await room.localParticipant.setMicrophoneEnabled(true);const cameraBtn=document.getElementById('viewerPrivateCameraToggle'),flipBtn=document.getElementById('viewerPrivateSwitchCamera');if(cameraBtn)cameraBtn.onclick=async()=>{try{const enabled=!viewerPrivateRoom.localParticipant.isCameraEnabled;await viewerPrivateRoom.localParticipant.setCameraEnabled(enabled);cameraBtn.innerHTML=enabled?'📷<small>Camera</small>':'🚫<small>Camera off</small>';}catch(e){say('Camera control failed: '+e.message);}};if(flipBtn)flipBtn.onclick=async()=>{try{const pub=[...viewerPrivateRoom.localParticipant.videoTrackPublications.values()].find(x=>x.track);if(pub?.track?.switchCamera)await pub.track.switchCamera();}catch(e){say('Camera switch is not supported on this device.');}};
     for(const publication of room.localParticipant.videoTrackPublications.values()){if(publication.track&&local){publication.track.attach(local);local.play?.().catch(()=>{});}}
    }catch(mediaError){console.warn('Caller camera/microphone could not start:',mediaError);msg.textContent='Connected. Allow camera and microphone permissions to enable two-way video.';}
    clearInterval(viewerCallWatchTimer);viewerCallWatchTimer=setInterval(async()=>{if(viewerCallId!==join.session_id)return;try{const state=await callLiveApi({action:'call_status',session_id:join.session_id});if(state.status==='ended'||state.status==='rejected'||state.status==='expired'){clearInterval(viewerCallWatchTimer);viewerCallWatchTimer=null;viewerCallId=null;if(viewerPrivateRoom){await viewerPrivateRoom.disconnect();viewerPrivateRoom=null;}viewerPrivateMicEnabled=true;viewerPrivateSoundEnabled=true;const panel=document.getElementById('viewerPrivateCallPanel');if(panel)panel.hidden=true;msg.textContent='Private call ended. '+Number(state.billed_gems||0).toLocaleString('en-IN')+' Gems charged for '+Number(state.billed_minutes||0)+' minute(s).';if(button){button.disabled=false;button.textContent='Request Private Call';}}}catch(watchError){console.warn('Caller billing heartbeat failed',watchError);}},4000);
    const panel=document.getElementById('viewerPrivateCallPanel');if(panel){panel.hidden=false;const peer=document.getElementById('viewerPrivatePeerName');if(peer)peer.textContent=selectedPublicLive?.host?.display_name||'Host';const status=document.getElementById('viewerPrivateCallStatus');if(status)status.textContent='Connected';}msg.textContent='Private call connected. Only you and the host are in this room.';
   }else if(['rejected','ended'].includes(st.status)){clearInterval(viewerPollTimer);viewerPollTimer=null;msg.textContent=st.status==='rejected'?'Host declined the call.':'Call ended.';if(button){button.disabled=false;button.textContent='Request Private Call';}}
  }catch(e){clearInterval(viewerPollTimer);viewerPollTimer=null;msg.textContent='Call status error: '+e.message;if(button){button.disabled=false;button.textContent='Request Private Call';}}},2500);
 }catch(e){msg.textContent='Could not request call: '+e.message;if(button){button.disabled=false;button.textContent='Request Private Call';}}
}
async function endViewerPrivateCall(){
 if(!viewerCallId)return;const id=viewerCallId;viewerCallId=null;clearInterval(viewerCallWatchTimer);viewerCallWatchTimer=null;
 try{if(viewerPrivateRoom){await viewerPrivateRoom.disconnect();viewerPrivateRoom=null;}const billing=await callLiveApi({action:'end_call',session_id:id});
  const panel=document.getElementById('viewerPrivateCallPanel');if(panel)panel.hidden=true;
  const join=await callLiveApi({action:'join_live',live_room_id:selectedPublicLive.id});const LK=await getLiveKit();const room=new LK.Room({adaptiveStream:true,dynacast:true});
  const video=document.getElementById('viewerLiveVideo');room.on('trackSubscribed',track=>{if(track.kind==='video')track.attach(video);});await room.connect(join.livekit_url,join.participant_token);viewerPublicRoom=room;viewerLiveMicEnabled=false;bindViewerLiveMediaControls();
  const msg=document.getElementById('viewerLiveMessage');if(msg)msg.textContent='Private call ended. '+Number(billing.billed_gems||0).toLocaleString('en-IN')+' Gems charged for '+Number(billing.billed_minutes||0)+' billable minute(s). Public Live resumed.';
 }catch(e){const msg=document.getElementById('viewerLiveMessage');if(msg)msg.textContent='Call ended: '+e.message;}
}
async function leaveViewerLive(){await liveGameDisconnect();if(viewerPollTimer){clearInterval(viewerPollTimer);viewerPollTimer=null;}clearInterval(viewerCallWatchTimer);viewerCallWatchTimer=null;clearInterval(liveChatTimer);liveChatTimer=null;clearInterval(livePresenceTimer);livePresenceTimer=null;if(selectedPublicLive){try{const c=window.mastiSupabase,u=await getCurrentUser();await c.rpc('live_leave_room_presence',{p_live_room_id:selectedPublicLive.id});}catch(e){}}if(viewerPrivateRoom){await viewerPrivateRoom.disconnect();viewerPrivateRoom=null;}if(viewerPublicRoom){await viewerPublicRoom.disconnect();viewerPublicRoom=null;}viewerCallId=null;selectedPublicLive=null;}
async function loadBeansCenter(){
 const node=screen.querySelector('.page-card');if(!node)return;
 node.innerHTML='<h2>🫘 Beans Center</h2><p>Loading your host Beans balance and earnings history…</p>';
 try{
  const client=window.mastiSupabase;if(!client)throw new Error('Please log in again.');
  const {data:{user},error:userError}=await client.auth.getUser();
  if(userError||!user)throw new Error('Please log in again.');
  const {data:host,error:hostError}=await client.from('host_applications').select('gender,application_status,verification_status,display_name').eq('user_id',user.id).maybeSingle();
  if(hostError)throw hostError;
  if(!host||String(host.application_status||'').trim().toLowerCase()!=='approved'||String(host.verification_status||'').trim().toLowerCase()!=='verified'){
   node.innerHTML='<h2>🫘 Beans Center</h2><div class="wallet-card beans"><b>Available Beans</b><strong>0</strong><span class="emoji">🫘</span></div><p>Beans are credited from verified host calls and gifts. They become available after female host approval and identity verification.</p><p class="owner-muted">Your host application status: '+escapeHostText(host?.application_status||'not applied')+' · Verification: '+escapeHostText(host?.verification_status||'not submitted')+'. No host earnings are available on this account yet.</p>';
   return;
  }
  const [{data:available,error:availableError},{data:calls,error:callError},{data:gifts,error:giftError},{data:party,error:partyError},{data:withdrawals,error:withdrawError}]=await Promise.all([
   client.rpc('host_available_earning_gems',{p_host_user_id:user.id}),
   client.from('host_earnings_ledger').select('id,host_gems,gross_gems,created_at').eq('host_user_id',user.id).order('created_at',{ascending:false}).limit(100),
   client.from('host_gift_earnings_ledger').select('id,host_gems,gross_gems,created_at').eq('host_user_id',user.id).order('created_at',{ascending:false}).limit(100),
   client.from('party_room_gift_earnings_ledger').select('id,host_gems,gross_gems,created_at').eq('host_user_id',user.id).order('created_at',{ascending:false}).limit(100),
   client.from('host_withdrawal_requests').select('id,requested_gems,status,requested_at,paid_amount_inr,payment_reference').eq('host_user_id',user.id).order('requested_at',{ascending:false}).limit(30)
  ]);
  if(availableError)throw availableError;if(callError)throw callError;if(giftError)throw giftError;if(partyError)throw partyError;if(withdrawError)throw withdrawError;
  const rows=[...(calls||[]).map(x=>({...x,kind:'Private video call'})),...(gifts||[]).map(x=>({...x,kind:'Public Live gift'})),...(party||[]).map(x=>({...x,kind:'Party Room gift'}))].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  const total=rows.reduce((n,x)=>n+Number(x.host_gems||0),0),balance=Number(available||0),fmt=n=>Number(n||0).toLocaleString('en-IN');
  node.innerHTML='<h2>🫘 Beans Center</h2><p>Host Beans earned from verified calls and gifts. 1 host Gem credited in the earnings ledger is shown as 1 Bean.</p><div class="wallet-grid"><div class="wallet-card beans"><b>Available Beans</b><strong>'+fmt(balance)+'</strong><span class="emoji">🫘</span></div><div class="wallet-card gems"><b>Total earned</b><strong>'+fmt(total)+'</strong><span class="emoji">💎</span></div></div><p class="owner-muted">Available Beans exclude pending, approved and paid withdrawal requests. Final INR payout is confirmed by the owner; Beans are not a bank balance.</p><h3>Beans history</h3>'+(rows.length?rows.slice(0,50).map(x=>'<article class="gem-history-row"><div class="gem-history-main"><b>+'+fmt(x.host_gems)+' Beans · '+x.kind+'</b><small>'+new Date(x.created_at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})+'</small></div><span class="gem-history-status paid">Earned</span></article>').join(''):'<p class="owner-muted">No host Beans earned yet. Beans appear after a verified call or gift is settled.</p>')+'<h3>Withdrawal history</h3>'+((withdrawals||[]).length?withdrawals.map(x=>'<article class="gem-history-row"><div class="gem-history-main"><b>'+fmt(x.requested_gems)+' Beans · '+escapeHostText(x.status)+'</b><small>'+new Date(x.requested_at).toLocaleString('en-IN')+(x.paid_amount_inr?' · Paid ₹'+Number(x.paid_amount_inr).toFixed(2):'')+(x.payment_reference?' · Ref '+escapeHostText(x.payment_reference):'')+'</small></div></article>').join(''):'<p class="owner-muted">No withdrawal requests yet.</p>')+'<button class="pill-btn" type="button" data-action="earning">Open full earnings & withdrawal details</button>';
 }catch(e){node.innerHTML='<h2>🫘 Beans Center</h2><p class="owner-warning">Could not load Beans: '+escapeHostText(e.message||'Please try again.')+'</p>';}
}
async function loadHostEarningsAccess(){
 const node=screen.querySelector('.page-card');if(!node)return;
 node.innerHTML='<h2>💰 Beans & Earnings</h2><p>Loading call and gift earnings…</p>';
 try{
  const client=window.mastiSupabase;if(!client)throw new Error('Please log in again.');
  const {data:{user},error}=await client.auth.getUser();if(error||!user)throw new Error('Please log in again.');
  const {data:ownerProfile}=await client.from('profiles').select('is_owner').eq('id',user.id).maybeSingle();const isOwner=['admin','owner'].includes(user.app_metadata?.role)||!!ownerProfile?.is_owner,format=n=>Number(n||0).toLocaleString('en-IN');
  let callsQuery=client.from('host_earnings_ledger').select('id,gross_gems,host_gems,platform_gems,rate_gems_per_minute,duration_seconds,created_at');
  let giftsQuery=client.from('host_gift_earnings_ledger').select('id,gross_gems,host_gems,platform_gems,created_at');
  let partyQuery=client.from('party_room_gift_earnings_ledger').select('id,gross_gems,host_gems,platform_gems,created_at');
  let profileGiftQuery=client.from('host_profile_gift_earnings_ledger').select('id,gross_gems,host_gems,platform_gems,created_at');
  if(!isOwner){callsQuery=callsQuery.eq('host_user_id',user.id);giftsQuery=giftsQuery.eq('host_user_id',user.id);partyQuery=partyQuery.eq('host_user_id',user.id);profileGiftQuery=profileGiftQuery.eq('host_user_id',user.id);}
  const [{data:calls,error:callError},{data:gifts,error:giftError},{data:partyGifts,error:partyGiftError},{data:profileGifts,error:profileGiftError}]=await Promise.all([
   callsQuery.order('created_at',{ascending:false}).limit(200),
   giftsQuery.order('created_at',{ascending:false}).limit(200),
   partyQuery.order('created_at',{ascending:false}).limit(200),
   profileGiftQuery.order('created_at',{ascending:false}).limit(200)
  ]);
  if(callError)throw callError;if(giftError)throw giftError;if(partyGiftError)throw partyGiftError;if(profileGiftError)throw profileGiftError;
  const callRows=(calls||[]).map(x=>({...x,kind:'Private video call'}));
  const giftRows=(gifts||[]).map(x=>({...x,kind:'Live gift'}));
  const partyGiftRows=(partyGifts||[]).map(x=>({...x,kind:'Party room gift'}));
  const profileGiftRows=(profileGifts||[]).map(x=>({...x,kind:'1-to-1 profile gift'}));
  const all=[...callRows,...giftRows,...partyGiftRows,...profileGiftRows].sort((x,y)=>new Date(y.created_at)-new Date(x.created_at));
  if(isOwner){
   const commission=all.reduce((n,x)=>n+Number(x.platform_gems||0),0),gross=all.reduce((n,x)=>n+Number(x.gross_gems||0),0);
   node.innerHTML='<h2>👑 Owner · Platform Earnings</h2><p>Platform commission · owner earnings from settled private calls, public Live gifts and Party room gifts</p><div class="wallet-grid"><div class="wallet-card gems"><b>Platform commission</b><strong>'+format(commission)+' Gems</strong></div><div class="wallet-card beans"><b>Total user spend</b><strong>'+format(gross)+' Gems</strong></div></div><h3>Recent commission ledger</h3>'+(all.length?all.slice(0,40).map(x=>'<article class="gem-history-row"><div class="gem-history-main"><b>+'+format(x.platform_gems)+' Platform Gems · '+x.kind+'</b><small>'+('rate_gems_per_minute' in x?Math.ceil(Number(x.duration_seconds||0)/60)+' min · '+format(x.rate_gems_per_minute)+' Gems/min · ':'')+new Date(x.created_at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})+'</small></div><span class="gem-history-status paid">Settled</span></article>').join(''):'<p class="owner-muted">No commission records yet. Records appear after verified gifts or settled calls.</p>')+'<p class="owner-muted">This is an in-app Gems ledger, not a bank balance. INR payouts are not enabled.</p>';
   return;
  }
  if(user.user_metadata?.gender!=='female')throw new Error('My Earnings is available only to the owner and approved female hosts.');
  const {data:host,error:hostError}=await client.from('host_applications').select('gender,application_status,verification_status').eq('user_id',user.id).maybeSingle();if(hostError)throw hostError;
  if(!host||host.gender!=='female'||host.application_status!=='approved'||host.verification_status!=='verified'){node.innerHTML='<h2>🔒 My Earnings</h2><p>Only female hosts approved and identity-verified by the admin can access My Earnings.</p><p class="owner-muted">Your earnings option will appear after admin approval and verification.</p>';return;}
  const total=all.reduce((n,x)=>n+Number(x.host_gems||0),0),gross=all.reduce((n,x)=>n+Number(x.gross_gems||0),0);
  const [{data:available,error:availableError},{data:payout,error:payoutError},{data:requests,error:requestsError}]=await Promise.all([client.rpc('host_available_earning_gems',{p_host_user_id:user.id}),client.from('host_payout_profiles').select('holder_name,upi_id,payout_method,bank_account_holder,bank_account_last4,bank_ifsc').eq('user_id',user.id).maybeSingle(),client.from('host_withdrawal_requests').select('id,requested_gems,status,admin_note,requested_at,paid_amount_inr,payment_reference').eq('host_user_id',user.id).order('requested_at',{ascending:false}).limit(30)]);if(availableError)throw availableError;if(payoutError)throw payoutError;if(requestsError)throw requestsError;const availableGems=Number(available||0);node.innerHTML='<h2>💰 My Earnings</h2><p>Your earnings from private calls, public Live gifts and Party room gifts</p><div class="host-welcome-note" role="status"><b>🌸 Welcome to Masti Masala Pro</b><p>Aapka Masti Masala Pro Host family mein dil se swagat hai! Aapki izzat, safety aur comfort hamare liye sabse important hain. Aap apni marzi aur apni pace se respectfully aur happily earning karein. Agar kabhi bhi koi problem, harassment, payment concern ya suggestion ho, toh apne Main Admin ko directly message karke batayein. Hum aapki baat dhyan se sunenge aur support karenge. Thank you for joining us. We respect you and appreciate your time, talent aur mehnat. 🌸</p></div><div class="wallet-grid"><div class="wallet-card beans"><b>Total host earnings</b><strong>'+format(total)+' Gems</strong></div><div class="wallet-card gems"><b>Available to request</b><strong>'+format(availableGems)+' Gems</strong></div></div><h3>Withdrawal details</h3><form id="hostPayoutProfileForm"><label>Payout method<select id="hostPayoutMethod"><option value="upi" '+((payout?.payout_method||'upi')==='upi'?'selected':'')+'>UPI</option><option value="bank" '+(payout?.payout_method==='bank'?'selected':'')+'>Bank transfer</option></select></label><label>Account holder name<input id="hostPayoutHolder" required maxlength="80" value="'+escapeHostText(payout?.holder_name||payout?.bank_account_holder||'')+'"></label><div id="hostPayoutUpiFields" '+(payout?.payout_method==='bank'?'hidden':'')+'><label>UPI ID<input id="hostPayoutUpi" maxlength="120" placeholder="name@bank" value="'+escapeHostText(payout?.upi_id||'')+'"></label></div><div id="hostPayoutBankFields" '+(payout?.payout_method==='bank'?'':'hidden')+'><label>Bank account last 4 digits<input id="hostPayoutLast4" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="1234" value="'+escapeHostText(payout?.bank_account_last4||'')+'"></label><label>IFSC code<input id="hostPayoutIfsc" maxlength="11" pattern="[A-Za-z]{4}0[A-Za-z0-9]{6}" placeholder="ABCD0123456" value="'+escapeHostText(payout?.bank_ifsc||'')+'"></label><small class="owner-muted">For security, this form stores only the last four account digits. Full account details must be securely added through the payout provider before bank transfers can be made.</small></div><button class="pill-btn" type="submit">Save payout details</button><small class="owner-muted">Never enter your UPI PIN, OTP, card PIN or net-banking password.</small></form><form id="hostWithdrawalForm"><label>Request withdrawal (Beans)<input id="hostWithdrawalGems" type="number" min="1" max="'+availableGems+'" step="1" required placeholder="Enter Beans amount"></label><button class="pill-btn" type="submit" '+(availableGems<1?'disabled':'')+'>Submit withdrawal request</button></form><p id="hostWithdrawalMessage" class="owner-muted" aria-live="polite">Cash conversion and final INR amount are confirmed by the owner during payout approval.</p><h3>Withdrawal history</h3>'+((requests||[]).length?requests.map(x=>'<article class="gem-history-row"><div class="gem-history-main"><b>'+format(x.requested_gems)+' Beans · '+escapeHostText(x.status)+'</b><small>'+new Date(x.requested_at).toLocaleString('en-IN')+(x.paid_amount_inr?' · Paid ₹'+Number(x.paid_amount_inr).toFixed(2):'')+(x.admin_note?' · '+escapeHostText(x.admin_note):'')+'</small></div><span class="gem-history-status '+(x.status==='paid'?'paid':'')+'">'+escapeHostText(x.status)+'</span></article>').join(''):'<p class="owner-muted">No withdrawal requests yet.</p>')+'<h3>Recent earnings</h3>'+(all.length?all.slice(0,40).map(x=>'<article class="gem-history-row"><div class="gem-history-main"><b>+'+format(x.host_gems)+' Beans · '+x.kind+'</b><small>'+('rate_gems_per_minute' in x?Math.ceil(Number(x.duration_seconds||0)/60)+' min · '+format(x.rate_gems_per_minute)+' Gems/min · ':'')+new Date(x.created_at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})+'</small></div><span class="gem-history-status paid">Settled</span></article>').join(''):'<p class="owner-muted">No call, Live gift or Party room gift earnings yet.</p>');const payoutMethod=document.getElementById('hostPayoutMethod'),upiFields=document.getElementById('hostPayoutUpiFields'),bankFields=document.getElementById('hostPayoutBankFields');payoutMethod?.addEventListener('change',()=>{const bank=payoutMethod.value==='bank';upiFields.hidden=bank;bankFields.hidden=!bank;document.getElementById('hostPayoutUpi').required=!bank;document.getElementById('hostPayoutLast4').required=bank;document.getElementById('hostPayoutIfsc').required=bank;});const pf=document.getElementById('hostPayoutProfileForm');pf?.addEventListener('submit',async ev=>{ev.preventDefault();const b=pf.querySelector('button'),method=payoutMethod.value,holder=document.getElementById('hostPayoutHolder').value.trim(),upi=document.getElementById('hostPayoutUpi').value.trim(),last4=document.getElementById('hostPayoutLast4').value.trim(),ifsc=document.getElementById('hostPayoutIfsc').value.trim().toUpperCase();if(holder.length<2||(method==='upi'&&(!upi.includes('@')||upi.length<3))||(method==='bank'&&(!/^[0-9]{4}$/.test(last4)||! /^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)))){document.getElementById('hostWithdrawalMessage').textContent='Please check the payout details and try again.';return;}b.disabled=true;try{const profile={user_id:user.id,holder_name:holder,upi_id:method==='upi'?upi:null,payout_method:method,bank_account_holder:method==='bank'?holder:null,bank_account_last4:method==='bank'?last4:null,bank_ifsc:method==='bank'?ifsc:null};const {error}=await client.from('host_payout_profiles').upsert(profile,{onConflict:'user_id'});if(error)throw error;document.getElementById('hostWithdrawalMessage').textContent='Payout details saved. Bank transfers remain pending provider verification.';}catch(err){document.getElementById('hostWithdrawalMessage').textContent=err.message;}finally{b.disabled=false;}});payoutMethod?.dispatchEvent(new Event('change'));const wf=document.getElementById('hostWithdrawalForm');wf?.addEventListener('submit',async ev=>{ev.preventDefault();const b=wf.querySelector('button'),amount=Number(document.getElementById('hostWithdrawalGems').value);b.disabled=true;try{const {data,error}=await client.rpc('request_host_withdrawal',{p_requested_gems:amount});if(error)throw error;document.getElementById('hostWithdrawalMessage').textContent='Withdrawal request submitted. Reference: '+data;await loadHostEarningsAccess();}catch(err){document.getElementById('hostWithdrawalMessage').textContent=err.message;b.disabled=false;}});
 }catch(e){node.innerHTML='<h2>🔒 Earnings</h2><p>'+escapeHostText(e.message||'Access unavailable.')+'</p>';}
}
async function loadAdminWithdrawals(){const summary=document.getElementById('ownerSettlementSummary'),node=document.getElementById('adminWithdrawalRequests');if(!summary||!node)return;const c=window.mastiSupabase;try{const [{data:totals,error:te},{data:rows,error:re}]=await Promise.all([c.rpc('owner_settlement_summary'),c.rpc('owner_list_withdrawal_requests',{p_status:null})]);if(te)throw te;if(re)throw re;summary.innerHTML=(totals||[]).map(x=>'<div class="owner-metric"><span>'+escapeHostText(x.metric.replaceAll('_',' '))+'</span><b>'+Number(x.total_gems||0).toLocaleString('en-IN')+' Gems'+(x.total_inr?' · ₹'+Number(x.total_inr).toFixed(2):'')+'</b></div>').join('');node.innerHTML=(rows||[]).length?(rows||[]).map(x=>'<article class="admin-application"><b>'+escapeHostText(x.host_name)+'</b><p>'+Number(x.requested_gems).toLocaleString('en-IN')+' Gems · '+escapeHostText(x.status)+'</p><p>Payee: '+escapeHostText(x.payout_holder_name)+' · UPI: '+escapeHostText(x.payout_upi_id)+'</p><small>'+new Date(x.requested_at).toLocaleString('en-IN')+'</small><p>'+escapeHostText(x.admin_note||'')+'</p>'+(x.status==='pending'?'<button class="pill-btn" data-withdraw-review="'+x.id+'" data-decision="approved">Approve</button> <button class="pill-btn owner-danger" data-withdraw-review="'+x.id+'" data-decision="rejected">Reject</button>':'')+(x.status==='approved'?'<button class="pill-btn" data-withdraw-review="'+x.id+'" data-decision="paid">Mark Paid</button>':'')+(x.status==='paid'?'<p>Paid ₹'+Number(x.paid_amount_inr||0).toFixed(2)+' · Ref '+escapeHostText(x.payment_reference||'')+'</p>':'')+'</article>').join(''):'<p class="owner-muted">No withdrawal requests yet.</p>';node.onclick=async ev=>{const b=ev.target.closest('[data-withdraw-review]');if(!b)return;const id=b.dataset.withdrawReview,decision=b.dataset.decision;let amount=null,reference=null,note=window.prompt('Optional admin note:')||null;if(decision==='paid'){amount=Number(window.prompt('Actual INR amount paid?','0'));reference=window.prompt('UPI/bank transaction reference?');if(!amount||!reference)return;}b.disabled=true;try{const {error}=await c.rpc('owner_review_withdrawal',{p_request_id:id,p_decision:decision,p_admin_note:note,p_paid_amount_inr:amount,p_payment_reference:reference});if(error)throw error;say('Withdrawal updated: '+decision);await loadAdminWithdrawals();}catch(err){say(err.message);b.disabled=false;}};}catch(e){summary.textContent='Settlement data unavailable: '+e.message;node.textContent='Withdrawal requests unavailable: '+e.message;}}
async function loadChallenges(){
 const node=document.getElementById('challengeList');if(!node)return;
 node.innerHTML='<p class="owner-muted">Loading challenges…</p>';
 try{
  const {data,error}=await window.mastiSupabase.rpc('get_my_challenge_status');if(error)throw error;
  const rows=Array.isArray(data)?data:[];
  if(!rows.length){node.innerHTML='<p class="owner-muted">No challenges are available right now.</p>';return;}
  node.innerHTML=rows.map(r=>{
   const progress=Number(r.progress||0),target=Number(r.target||0),done=progress>=target,claimed=!!r.claimed,pct=target?Math.min(100,Math.round(progress/target*100)):0;
   return '<article class="challenge-card"><div class="challenge-card-top"><span class="challenge-period">'+escapeUi(r.period)+'</span><b>💎 '+Number(r.reward_gems).toLocaleString('en-IN')+' Gems</b></div><h3>'+escapeUi(r.title)+'</h3><p>'+escapeUi(r.description)+'</p><div class="challenge-progress-track"><span style="width:'+pct+'%"></span></div><div class="challenge-progress-meta"><small>'+progress+' / '+target+' completed</small><small>'+pct+'%</small></div><button class="pill-btn challenge-claim" data-claim-challenge="'+escapeUi(r.challenge_key)+'" '+(!done||claimed?'disabled':'')+'>'+(claimed?'Reward claimed':done?'Claim '+r.reward_gems+' Gems':'In progress')+'</button></article>';
  }).join('');
 }catch(e){node.innerHTML='<p class="owner-muted">Challenges unavailable: '+escapeUi(e.message||'Please try again later.')+'</p>';}
}
async function claimChallengeReward(key){
 const button=[...document.querySelectorAll('[data-claim-challenge]')].find(x=>x.dataset.claimChallenge===key);if(!button||button.disabled)return;
 button.disabled=true;button.textContent='Claiming…';
 try{
  const {data,error}=await window.mastiSupabase.rpc('claim_my_challenge_reward',{p_challenge_key:key});if(error)throw error;
  const row=Array.isArray(data)?data[0]:data;if(!row)throw new Error('No reward confirmation returned.');
  say(row.claimed?'Challenge reward credited!':'This challenge reward was already claimed.');
  await loadChallenges();
 }catch(e){button.disabled=false;button.textContent='Claim reward';say(e.message||'Could not claim reward.');}
}
async function loadDailyTreasure(){
 const result=document.getElementById('dailyTreasureResult'),button=document.getElementById('openDailyTreasure');if(!result||!button)return;
 try{const {data,error}=await window.mastiSupabase.rpc('get_my_daily_treasure_status');if(error)throw error;const row=Array.isArray(data)?data[0]:data;if(row?.opened_today){result.textContent='🎉 You collected '+Number(row.last_reward_gems||0).toLocaleString('en-IN')+' Gems today!';button.disabled=true;button.textContent='Come back tomorrow';}else{result.textContent='Your treasure chest is ready!';button.disabled=false;button.textContent='Open free treasure';}}
 catch(e){result.textContent='Treasure unavailable: '+(e.message||'Please try again.');button.disabled=true;}
}
async function openDailyTreasure(){
 const button=document.getElementById('openDailyTreasure'),chest=document.getElementById('dailyTreasureChest'),result=document.getElementById('dailyTreasureResult');if(!button||button.disabled)return;
 button.disabled=true;button.textContent='Opening…';chest?.classList.add('spinning');
 try{const {data,error}=await window.mastiSupabase.rpc('open_daily_treasure');if(error)throw error;const row=Array.isArray(data)?data[0]:data;if(!row)throw new Error('No treasure confirmation returned.');if(chest){chest.classList.remove('spinning');chest.textContent='🎁';}result.textContent=(row.opened?'🎉 Treasure opened! You won ':'You already opened today’s treasure. You won ')+Number(row.reward_gems||0).toLocaleString('en-IN')+' Gems!';say(row.opened?'Treasure reward credited!':'Today’s treasure was already claimed.');await refreshProfileCard();await loadDailyTreasure();}
 catch(e){chest?.classList.remove('spinning');button.disabled=false;button.textContent='Open free treasure';result.textContent=e.message||'Could not open treasure.';say(e.message||'Treasure failed.');}
}
async function loadLuckySpin(){
 const node=document.getElementById('luckySpinPanel');if(!node)return;
 node.innerHTML='<p class="owner-muted">Checking today’s spin…</p>';
 try{
  const {data,error}=await window.mastiSupabase.rpc('get_my_lucky_spin_status');if(error)throw error;
  const row=Array.isArray(data)?data[0]:data;if(!row)throw new Error('Spin status unavailable.');
  const prizes=[20,30,50,75,100,200];node.innerHTML='<div class="lucky-wheel-wrap"><div class="lucky-wheel-pointer">▼</div><div class="lucky-wheel" id="luckySpinWheel" style="--wheel-rotation:0deg"><span class="wheel-label l1">20</span><span class="wheel-label l2">30</span><span class="wheel-label l3">50</span><span class="wheel-label l4">75</span><span class="wheel-label l5">100</span><span class="wheel-label l6">200</span><div class="lucky-wheel-hub">MM</div></div></div><div class="lucky-spin-result" id="luckySpinResult">'+(row.spun_today?'Today you won '+Number(row.last_reward_gems||0).toLocaleString('en-IN')+' Gems!':'Your daily gift is ready!')+'</div><button class="pill-btn lucky-spin-button" id="luckySpinButton" type="button" '+(row.spun_today?'disabled':'')+'>'+(row.spun_today?'Come back tomorrow':'SPIN THE WHEEL')+'</button><p class="owner-muted">'+(row.spun_today?'One free spin per UTC day.':'One free spin · No payment or Gem deduction.')+'</p>';
 }catch(e){node.innerHTML='<p class="owner-muted">Lucky Spin unavailable: '+escapeUi(e.message||'Please try again later.')+'</p>';}
}
async function spinLuckyGift(){
 const button=document.getElementById('luckySpinButton'),wheel=document.getElementById('luckySpinWheel'),result=document.getElementById('luckySpinResult');if(!button||button.disabled||!wheel)return;
 button.disabled=true;button.textContent='Spinning…';button.classList.add('is-spinning');
 try{
  const {data,error}=await window.mastiSupabase.rpc('spin_daily_lucky_gift');if(error)throw error;
  const row=Array.isArray(data)?data[0]:data;if(!row)throw new Error('No spin confirmation returned.');
  const reward=Number(row.reward_gems||0),prizes=[20,30,50,75,100,200],starts=[0,144,252,306,342,356.4],spans=[144,108,54,36,14.4,3.6],index=prizes.indexOf(reward);
  if(index<0)throw new Error('The server returned an unknown reward. Please contact support.');
  const midpoint=starts[index]+spans[index]/2,rotation=360*7+(360-midpoint);
  wheel.style.setProperty('--wheel-rotation',rotation+'deg');wheel.classList.add('is-rotating');
  await new Promise(resolve=>{let settled=false;const done=()=>{if(settled)return;settled=true;wheel.removeEventListener('transitionend',done);resolve();};wheel.addEventListener('transitionend',done,{once:true});setTimeout(done,6500);});
  if(result)result.textContent=(row.spun?'🎉 You won ':'Today’s spin was already used. You won ')+reward.toLocaleString('en-IN')+' Gems!';
  button.textContent='Come back tomorrow';button.classList.remove('is-spinning');say(row.spun?'Lucky Spin reward credited!':'Today’s spin was already used.');
  await refreshProfileCard();
 }catch(e){button.disabled=false;button.textContent='SPIN THE WHEEL';button.classList.remove('is-spinning');if(result)result.textContent=e.message||'Spin failed. Please try again.';say(e.message||'Spin failed.');}
}

async function loadMastiRankings(){
 const node=document.getElementById('mastiRankingContent');if(!node)return;
 node.innerHTML='<p class="owner-muted">Loading leaderboard…</p>';
 try{
  const {data,error}=await window.mastiSupabase.rpc('get_masti_rankings',{p_live_room_id:selectedPublicLive?.id||hostActiveLiveId||null});
  if(error)throw error;
  const hosts=Array.isArray(data?.host_rankings)?data.host_rankings:[];
  const fans=Array.isArray(data?.fans_rankings)?data.fans_rankings:[];
  const renderRows=(rows,type)=>rows.map((x,i)=>'<div class="masti-rank-row '+(i<3?'masti-rank-top':'')+'"><span class="masti-rank-position">'+(i===0?'🥇':i===1?'🥈':i===2?'🥉':(i+1)+'.')+'</span><span class="masti-rank-person"><b>'+escapeLiveText(x.display_name||x.name||'Masti User')+'</b><small>'+(type==='host'?'Host':'Fan')+'</small></span><b class="masti-rank-score">'+Number(type==='host'?(x.gift_gems||x.total_gems||0):(x.gems_sent||x.gems_spent||x.total_gems||0)).toLocaleString('en-IN')+' Gems</b></div>').join('')||'<p class="owner-muted">No ranking activity yet.</p>';
  node.innerHTML='<section class="masti-rank-section"><h3>🏆 Host Ranking</h3><p class="owner-muted">Gift Gems first · Live duration as tie-breaker</p><div class="masti-rank-list">'+renderRows(hosts,'host')+'</div></section><section class="masti-rank-section"><h3>💎 Fans Ranking</h3><p class="owner-muted">Ranked by Gems spent on gifts</p><div class="masti-rank-list">'+renderRows(fans,'fan')+'</div></section><p class="owner-muted">Daily reset: 4:00 AM IST</p>';
 }catch(e){node.innerHTML='<p class="owner-muted">Could not load leaderboard: '+escapeLiveText(e.message||'Please try again.')+'</p>';}
}
function detail(key){if(key==='ranking'){return '<style>.masti-ranking-page .masti-rank-top{border:1px solid #d4af55;background:linear-gradient(110deg,rgba(212,175,85,.22),rgba(40,30,12,.4));box-shadow:0 0 16px rgba(212,175,85,.13);border-radius:14px;margin:9px 0;padding:13px}.masti-ranking-page .masti-rank-top:first-child{border-width:2px}.masti-rank-row{display:flex;align-items:center;gap:12px;padding:12px 8px;border-bottom:1px solid rgba(180,160,120,.16)}.masti-rank-position{min-width:28px;font-size:20px}.masti-rank-person{display:flex;flex:1;flex-direction:column;gap:3px}.masti-rank-person small{opacity:.65}.masti-rank-score{font-size:12px;white-space:nowrap}.masti-rank-section{margin:18px 0}</style><div class="page-card masti-ranking-page"><h2>🏆 Masti Leaderboard</h2><p>All hosts and fans · Top 3 get a special podium frame</p><div id="mastiRankingContent"><p class="owner-muted">Loading leaderboard…</p></div></div>';}if(key==='deleteaccount'){return '<div class="page-card"><h2>Delete account request</h2><p>Submit a request for the support team to review. This request does not instantly erase your account or payment records.</p><label for="deleteReason">Reason (optional)</label><textarea id="deleteReason" maxlength="1000" rows="3" placeholder="Tell us why you want to delete your account"></textarea><button class="pill-btn owner-danger" id="requestAccountDeletion" type="button">Submit deletion request</button><p id="deleteRequestStatus" class="owner-muted" aria-live="polite">Loading request status…</p><button class="pill-btn" id="cancelDeletionRequest" type="button" hidden>Cancel pending request</button><p class="owner-muted">For a request outside the app, use our <a href="delete-account.html" target="_blank" rel="noopener">external account deletion page</a>. Requests are verified and reviewed for legal, payment-dispute and safety-record retention.</p><p class="owner-muted">Want to keep your account? <a href="data-deletion.html" target="_blank" rel="noopener">Request deletion of selected data</a> instead.</p></div>';}if(key==='datadeletionrequest'){return '<div class="page-card"><h2>Request data deletion</h2><p>Choose the personal data categories you want us to review for deletion while keeping your account active. Your request will be reviewed; it does not instantly erase data.</p><fieldset style="border:1px solid #6e552b;border-radius:12px;padding:14px;margin:14px 0"><legend>Select data categories</legend><label><input type="checkbox" data-data-delete-category value="profile"> Profile details</label><label><input type="checkbox" data-data-delete-category value="photos"> Profile photos</label><label><input type="checkbox" data-data-delete-category value="videos"> Uploaded videos</label><label><input type="checkbox" data-data-delete-category value="messages"> Messages and chat content</label><label><input type="checkbox" data-data-delete-category value="app_activity"> App activity</label><label><input type="checkbox" data-data-delete-category value="device_ids"> Device identifiers</label><label><input type="checkbox" data-data-delete-category value="other"> Other personal data</label></fieldset><label for="dataDeletionReason">Additional details (optional)</label><textarea id="dataDeletionReason" maxlength="1000" rows="3" placeholder="Tell us which data you want reviewed"></textarea><button class="pill-btn" id="submitDataDeletionRequest" type="button">Submit data deletion request</button><p id="dataDeletionRequestStatus" class="owner-muted" aria-live="polite">Loading your request status…</p><button class="pill-btn" id="cancelDataDeletionRequest" type="button" hidden>Cancel pending request</button><p class="owner-muted">Financial, payment, fraud-prevention and legal records may be retained where required. <a href="data-deletion.html" target="_blank" rel="noopener">External data deletion instructions</a> · <a href="privacy-policy.html" target="_blank" rel="noopener">Privacy policy</a>.</p></div>';}if(key==='treasure'){return '<div class="page-card"><div style="text-align:center;padding:18px 8px"><div id="dailyTreasureChest" style="font-size:76px;filter:drop-shadow(0 8px 18px #b8860b55)">🧰</div><h2 style="color:#d5a63b">Daily Treasure</h2><p>Open one free treasure chest every UTC day and collect Gems.</p><div id="dailyTreasureResult" style="font-size:18px;font-weight:700;margin:18px 0">Checking your treasure…</div><button class="pill-btn" id="openDailyTreasure" type="button" style="min-width:190px">Open free treasure</button><p class="owner-muted" style="margin-top:16px">Free · No Gems deducted · One claim per UTC day</p></div><div class="page-card"><h3>Treasure reward odds</h3><p>20 Gems · 49%</p><p>30 Gems · 30%</p><p>50 Gems · 15%</p><p>100 Gems · 5%</p><p>200 Gems · 1%</p></div></div>';}if(key==='rewardhistory'){return '<div class="page-card reward-history-page"><h2>💎 Reward History</h2><p>Your confirmed reward claims from Sign-In, achievements, Lucky Spin and Treasure.</p><div id="rewardHistoryList">Loading reward history…</div></div>';}if(key==='reportuser'){return '<section class="page-card report-form-page"><div class="report-form-heading"><span class="report-form-kicker">COMMUNITY SAFETY</span><h2>Report member</h2><p>Tell our moderation team what happened. Reports are confidential and reviewed by the safety team.</p></div><div class="report-form-fields"><div class="report-field"><label for="reportCategory">Reason for report</label><select id="reportCategory"><option value="harassment">Harassment or bullying</option><option value="spam">Spam</option><option value="impersonation">Impersonation</option><option value="inappropriate_content">Inappropriate content</option><option value="underage_safety">Underage safety concern</option><option value="scam">Scam or fraud</option><option value="other">Other</option></select></div><div class="report-field"><div class="report-label-row"><label for="reportMessage">Describe what happened</label><span>10–1000 characters</span></div><textarea id="reportMessage" rows="7" minlength="10" maxlength="1000" placeholder="Please include what happened, when it happened, and any relevant details…"></textarea><small class="report-helper">Do not include passwords, payment details, or other private information.</small></div><button class="pill-btn owner-danger report-submit-button" id="submitUserReport" type="button">Submit report</button><p id="reportStatus" class="owner-muted" aria-live="polite"></p></div></section>';}if(key==='blocklist'){return '<div class="page-card"><h2>🚫 Blocklist</h2><p>Members you block cannot be contacted through supported app interactions.</p><div id="blocklistRows">Loading your blocklist…</div></div>';}if(key==='callhistory'){return '<div class="page-card reference-list-page"><h2>Call History</h2><p>Your recent video call activity.</p><div id="callHistoryList">Loading call history…</div></div>'; }if(key==='likes'||key==='likeme'){return '<div class="page-card reference-list-page"><h2>'+(key==='likes'?'I Like':'Like Me')+'</h2><div id="likeDirectory">Loading members…</div></div>'; }if(key==='giftgallery'){return '<div class="gift-gallery-page"><div class="gift-gallery-head"><div><span class="live-room-kicker">LIVE INTERACTION</span><h2>Send a Gift</h2><p>Choose a gift for '+escapeLiveText(selectedPublicLive?.host?.display_name||'the creator')+'</p></div><div class="gift-balance"><b>💎</b><span id="giftBalanceValue">Loading balance…</span><button data-action="gems">Recharge</button></div></div><div class="gift-category-tabs" role="tablist" aria-label="Gift categories"><button class="active" type="button" data-gift-category="popular">Popular</button><button type="button" data-gift-category="luxury">Luxury</button><button type="button" data-gift-category="special">Special</button></div><div id="giftCatalogGrid" class="gift-gallery-grid">Loading gifts…</div><section class="page-card"><h3>🎁 Free gifts in your bag</h3><p class="owner-muted">Use a level-up reward here without spending Gems.</p><div id="freeGiftInventory">Loading…</div></section><div class="gift-send-bar"><div><small>Selected gift</small><b id="giftSelectedLabel">Choose a gift</b></div><button class="pill-btn" id="sendLiveGiftButton" type="button" disabled>Send Gift</button></div><p id="giftSendStatus" class="gift-notice" aria-live="polite">Select a gift. Gems are charged only after the server confirms delivery.</p></div>'; }if(key==='creatorprofile'){const p=activeCreator||{};const name=escapeLiveText(p.display_name||'Creator');const photo=p.avatar_url&&window.mastiSupabase?window.mastiSupabase.storage.from('avatars').getPublicUrl(p.avatar_url).data.publicUrl:'';const live=p.liveRoom;return '<div class="creator-reference-page"><div class="creator-reference-hero">'+(photo?'<img class="frame-'+escapeLiveText(p.avatar_frame||'none')+'" src="'+escapeLiveText(photo)+'" alt="'+name+'">':'<div class="creator-reference-hero-fallback frame-'+escapeLiveText(p.avatar_frame||'none')+'">✦</div>')+'<button class="creator-back" data-action="back">‹</button><button class="creator-profile-more" type="button" id="creatorProfileMore" aria-label="More profile actions" aria-expanded="false">•••</button><div class="creator-profile-action-menu" id="creatorProfileActionMenu" hidden><button type="button" data-creator-menu-action="report">⚑ Report member</button><button type="button" data-creator-menu-action="block">⊘ Block member</button><button type="button" data-creator-menu-action="cancel">Cancel</button></div></div><div class="creator-reference-info"><div class="creator-reference-title">'+(photo?'<img class="frame-'+escapeLiveText(p.avatar_frame||'none')+'" src="'+escapeLiveText(photo)+'" alt="">':'<span class="frame-'+escapeLiveText(p.avatar_frame||'none')+'">'+escapeLiveText((p.display_name||'M').trim().charAt(0).toUpperCase())+'</span>')+'<div><b>'+name+'</b><small>'+escapeLiveText(p.region||'Masti Masala member')+' · Lv '+Number(p.level||1)+'</small></div><button class="pill-btn" data-follow-user="'+p.id+'" data-followed="no">Follow</button></div><section class="creator-friend-slots" id="creatorFriendSlots"><b>Close Friends · Soulmate / Bestie / Couple</b><p>Loading relationship slots…</p></section><div class="creator-intro"><b>Introduction</b><p>'+escapeLiveText(p.bio||'Hey guys, lets connect on Masti Masala Pro.')+'</p></div><section class="creator-gift-highlights" id="creatorGiftHighlights"><b>🎁 Gifts & Top Idols</b><p>Loading gift highlights…</p></section><section class="profile-public-gallery"><b>Photos</b><div id="creatorPublicGallery" class="profile-photo-gallery-grid"></div></section><div class="creator-languages"><b>Speaking language</b><span>Hindi</span><span>English</span></div><div class="creator-profile-bottom"><button class="pill-btn" data-block-user="'+p.id+'">Block</button><button class="pill-btn owner-danger" data-report-user="'+p.id+'">Report</button><button class="creator-chat" data-open-chat="'+p.id+'" data-member-name="'+name+'">●</button>'+(live?'<button class="creator-call" data-watch-live="'+live.id+'" data-host-id="'+p.id+'" data-host-name="'+name+'">▣ Video Call · '+Number(live.host?.call_rate_gems_per_minute||1800).toLocaleString('en-IN')+' Gems/min</button>':'<button class="creator-call" disabled>Creator is offline</button>')+'</div></div></div>'; }if(key==='search'){return '<div class="search-reference-page"><section class="search-reference-card"><h2><span>🔎</span> Search people</h2><p>Find creators and members by display name or region.</p><form id="searchPeopleForm" class="search-reference-form"><input id="globalPeopleSearch" type="search" maxlength="60" placeholder="Search people…" autocomplete="off"><button type="submit">Search</button></form><div id="globalPeopleResults" class="search-reference-results" aria-live="polite">Loading members…</div></section></div>'; }if(key==='chat'){return '<div class="reference-direct-chat"><header class="direct-chat-header"><div class="direct-chat-heading"><span class="wa-chat-presence">● PRIVATE CHAT</span><h2 id="chatHeading">'+escapeLiveText(activeChatName)+'</h2><small>tap here for contact info</small></div><div class="direct-chat-status" aria-label="Chat options">⋮</div></header><div id="chatMessages" class="chat-messages direct-chat-history" aria-live="polite">Loading messages…</div><div id="chatEmojiTray" class="chat-quick-tray" hidden><button type="button" data-chat-emoji="❤️">❤️</button><button type="button" data-chat-emoji="😍">😍</button><button type="button" data-chat-emoji="😂">😂</button><button type="button" data-chat-emoji="🥰">🥰</button><button type="button" data-chat-emoji="😘">😘</button><button type="button" data-chat-emoji="🔥">🔥</button><button type="button" data-chat-emoji="👏">👏</button><button type="button" data-chat-emoji="🥳">🥳</button><button type="button" data-chat-emoji="💖">💖</button><button type="button" data-chat-emoji="🤗">🤗</button><button type="button" data-chat-emoji="🙏">🙏</button><button type="button" data-chat-emoji="✨">✨</button></div><div id="chatStickerTray" class="chat-sticker-tray" hidden><div class="chat-sticker-heading">Send a sticker</div><button type="button" data-chat-sticker="💗">💗<small>Love</small></button><button type="button" data-chat-sticker="😘">😘<small>Kiss</small></button><button type="button" data-chat-sticker="🧸">🧸<small>Hug</small></button><button type="button" data-chat-sticker="🌹">🌹<small>Rose</small></button><button type="button" data-chat-sticker="👑">👑<small>Queen</small></button><button type="button" data-chat-sticker="🎉">🎉<small>Party</small></button><button type="button" data-chat-sticker="🦋">🦋<small>Lovely</small></button><button type="button" data-chat-sticker="💎">💎<small>Shine</small></button></div><form id="chatSendForm" class="chat-send-form direct-chat-compose"><div class="chat-compose-main"><button type="button" id="chatVoiceButton" class="chat-voice-button" aria-label="Record voice message">🎙</button><input id="chatMessageInput" maxlength="2000" placeholder="Send message" autocomplete="off"><button type="submit" class="chat-send-button" aria-label="Send message">➤</button></div><div class="chat-action-row"><button type="button" id="chatEmojiButton" class="chat-action-button" aria-label="Choose emoji">😊</button><button type="button" id="chatStickerButton" class="chat-action-button" aria-label="Send sticker">✨</button><button type="button" id="chatCameraButton" class="chat-action-button" aria-label="Take photo">📷</button><button type="button" id="chatVideoCameraButton" class="chat-action-button" aria-label="Record video">🎥</button><input id="chatVideoCameraInput" type="file" accept="video/*" capture="environment" hidden><button type="button" id="chatAttachButton" class="chat-action-button" aria-label="Photo and video from gallery">▧</button><input id="chatAttachmentInput" type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime,audio/webm,audio/mp4,audio/ogg,audio/aac,audio/mpeg" hidden><input id="chatCameraInput" type="file" accept="image/*" capture="environment" hidden><button type="button" id="chatRechargeButton" class="chat-action-button" aria-label="Recharge gems">💎</button><button type="button" id="chatVideoCallButton" class="chat-action-button" aria-label="Start video call">▣</button><button type="button" id="chatGiftButton" class="chat-action-button" aria-label="Send gift">🎁</button><span id="chatVoiceStatus" aria-live="polite"></span></div></form><div id="chatGiftOverlay" class="chat-feature-overlay" hidden><section class="chat-feature-sheet"><button type="button" class="chat-feature-close" data-close-chat-feature>×</button><h3>Send a Gift</h3><p id="chatGiftBalance">Loading your Gems…</p><div id="chatGiftGrid" class="chat-gift-grid"></div><button type="button" id="chatSendGiftButton" disabled>Send Gift</button><small id="chatGiftStatus"></small></section></div><div id="chatCallOverlay" class="chat-feature-overlay" hidden><section class="chat-call-sheet"><button type="button" class="chat-feature-close" data-close-chat-feature>×</button><h3>Private Video Call</h3><div class="chat-call-video-stage"><video id="chatCallRemoteVideo" autoplay playsinline></video><video id="chatCallLocalVideo" autoplay playsinline muted></video></div><div class="viewer-call-controls chat-call-controls"><button type="button" class="pill-btn" id="chatCallSoundToggle">🔊 Sound On</button><button type="button" class="pill-btn" id="chatCallMicToggle">🎙 Mic On</button><button type="button" class="pill-btn" id="chatCallCameraToggle">📷 Camera On</button><button type="button" class="pill-btn" id="chatCallFlipCamera">🔄 Flip</button><button type="button" class="pill-btn" id="chatCallGiftButton">🎁 Gift Host</button></div><p id="chatCallStatus">Connecting…</p><div class="private-call-timer" id="callerPrivateCallTimer" aria-live="off">00:00</div><button type="button" id="chatEndCallButton" class="chat-call-end" hidden>End Call</button></section></div></div>'; }if(key==='level'){return '<div class="page-card level-page"><div class="level-hero"><div class="level-emblem">✦</div><div class="level-kicker">MASTI MASALA RANK</div><h2>Your Level</h2><div id="levelProgressSummary">Loading your level…</div></div><section class="level-benefits"><h3>Level Benefits</h3><div class="level-benefit-grid"><div><span>✧</span><b>Profile Visibility</b><small>Higher rank showcase</small></div><div><span>🎁</span><b>Exclusive Gifts</b><small>Unlocks as levels grow</small></div><div><span>♛</span><b>Level Badge</b><small>Show your progress</small></div><div><span>✦</span><b>Bean Rewards</b><small>Reward system preview</small></div></div></section><div id="levelThresholdList" class="level-thresholds"></div><p class="owner-muted">Points come from eligible Gems activity. Calls 100% · Normal gifts 100% · Lucky gifts 1% · Super lucky gifts 0.5% · Games 2%. Free gifts do not count.</p></div>'; }if(key==='gems'){return '<div class="gem-center-page"><section class="gem-center-intro"><h2>💎 Gems Center</h2><p>Recharge directly using PhonePe or any UPI app. Google Play Billing and Razorpay are not used.</p><div class="payment-method-note"><b>Direct UPI payment</b><p>UPI ID: <strong>mastimasalapro001@axl</strong></p><small>Choose a package, complete payment in your UPI app, then submit your transaction reference. Gems are credited only after the owner verifies the actual payment. Never share your UPI PIN or OTP.</small></div><div id="gemPackageMessage" class="gem-balance-line" aria-live="polite">Loading packages…</div><div id="gemPackageList" class="gem-package-grid"></div></section><section class="gem-history"><h3>Payment history</h3><div id="gemPaymentHistory" aria-live="polite">Loading your transactions…</div></section><p class="owner-muted">Manual verification · INR · UPI payments only.</p></div>'; }if(key==='admin'){return '<div class="page-card admin-panel"><div class="owner-heading"><span>👑</span><div><h2>Owner Dashboard</h2><p>Masti Masala Pro · Super Admin</p></div></div><div id="adminPanelMessage" aria-live="polite">Checking owner access…</div><div class="owner-stats" id="ownerStats"><div><small>Total users</small><b>—</b></div><div><small>Host applications</small><b>—</b></div><div><small>Approved hosts</small><b>—</b></div><div><small>Pending review</small><b>—</b></div></div><nav class="owner-tabs"><button data-admin-tab="overview" class="active">Overview</button><button data-admin-tab="hosts">Hosts</button><button data-admin-tab="users">Users</button><button data-admin-tab="finance">Finance</button><button data-admin-tab="revenue">Revenue & Split</button><button data-admin-tab="upi">UPI Payments</button><button data-admin-tab="feedback">Feedback</button><button data-admin-tab="reports">Reports</button><button data-admin-tab="deletions">Deletion requests</button><button data-admin-tab="datarequests">Data requests</button><button data-admin-tab="content">Content</button><button data-admin-tab="notifications">Notifications</button><button data-admin-tab="roles">Roles & Permissions</button></nav><section data-admin-section="overview"><h3>Platform overview</h3><p class="owner-muted">Live figures from the current database. Gem ledger totals include private video calls, public Live gifts and Party Room gifts; these are Gems, not cash revenue.</p><div id="ownerOverview"></div></section><section data-admin-section="hosts" hidden><h3>Host management</h3><div id="adminApplicationList"></div></section><section data-admin-section="users" hidden><h3>User directory</h3><div id="ownerUsers"></div></section><section data-admin-section="finance" hidden><h3>Gems & commission</h3><div id="ownerFinance"></div></section><section data-admin-section="revenue" hidden><h3>Revenue & commission split</h3><div id="ownerRevenuePanel">Open this tab to load the secure revenue summary.</div></section><section data-admin-section="upi" hidden><h3>Pending direct UPI Gem payments</h3><p class="owner-muted">Verify the incoming payment in your UPI/bank account before confirming. Approval credits Gems once only.</p><div id="adminManualUpiPayments">Open this tab to load requests.</div></section><section data-admin-section="feedback" hidden><h3>User feedback inbox</h3><p class="owner-muted">Latest 200 messages. Update status as the support team reviews them.</p><div id="adminFeedbackList">Loading feedback…</div></section><section data-admin-section="reports" hidden><h3>Safety reports</h3><div id="adminReportsList">Loading reports…</div></section><section data-admin-section="deletions" hidden><h3>Account deletion requests</h3><div id="adminDeletionList">Loading requests…</div></section><section data-admin-section="datarequests" hidden><h3>Selected data deletion requests</h3><p class="owner-muted">Review user requests to delete selected personal data while retaining their accounts. Mark completed only after the selected data has actually been processed.</p><div id="adminDataDeletionList">Loading requests…</div></section><section data-admin-section="content" hidden><h3>Content Management</h3><p class="owner-muted">Create offers, important announcements and app update notices. Publishing sends an in-app notification to registered users.</p><form id="ownerContentForm" class="owner-content-form"><label>Content type<select id="ownerContentType"><option value="offer">Offer</option><option value="announcement">Announcement</option><option value="app_update">App Update</option></select></label><label>Title<input id="ownerContentTitle" maxlength="120" minlength="3" required placeholder="Enter title"></label><label>Message<textarea id="ownerContentBody" maxlength="2000" minlength="3" required rows="4" placeholder="Write the message for users"></textarea></label><button class="pill-btn" type="submit" id="ownerContentSave">Save Draft</button><span id="ownerContentMessage" class="owner-muted" aria-live="polite"></span></form><div id="ownerContentList">Open this tab to load content.</div></section><section data-admin-section="notifications" hidden><h3>Notification Center</h3><p class="owner-muted">Send an in-app broadcast to all registered members. This does not send SMS, WhatsApp or push notifications.</p><form id="ownerBroadcastForm" class="owner-content-form"><label>Notification title<input id="ownerBroadcastTitle" maxlength="120" minlength="3" required placeholder="Important update"></label><label>Message<textarea id="ownerBroadcastBody" maxlength="2000" minlength="3" rows="4" required placeholder="Write a short message for all users"></textarea></label><button type="submit" class="pill-btn" id="ownerBroadcastSend">Send In-App Notification</button><span id="ownerBroadcastMessage" class="owner-muted" aria-live="polite"></span></form></section><section data-admin-section="roles" hidden><h3>Roles & Permissions</h3><p class="owner-muted">Single-owner control model. No agency or delegated admin accounts are enabled.</p><div class="owner-role-card"><b>👑 Super Owner</b><p>Full control: users, hosts, payments, offers, announcements, reports, withdrawals and platform settings.</p><small>Only the verified owner account can open this dashboard. Staff/admin role creation is disabled.</small></div><div class="owner-role-card"><b>👤 Members & Hosts</b><p>Can use member or approved-host features only. No access to owner dashboard, user records, payment approvals or platform settings.</p></div><p class="owner-muted">Security: owner-only actions are checked again by Supabase; hiding a tab is not used as an access-control boundary.</p></section></div>';}if(key==='discover'){return '<div class="page-card"><h2>Live Now</h2><p>Watch public hosts and request a private video call.</p><div id="publicLiveList"><p>Loading live rooms…</p></div><button class="pill-btn" data-action="back">Back</button></div>'; }if(key==='partyrooms'){return '<div class="party-discovery-page"><header class="party-discovery-hero"><span>✦ MASTI MASALA EXCLUSIVE ✦</span><h2>Party <em>Rooms</em></h2><p>Meet new people, share gifts and enjoy the vibe together.</p><div class="party-hero-pills"><b>🎙 Live voice</b><b>🎁 Gifts</b><b>💬 Room chat</b></div></header><div class="party-discovery-title"><div><b>Popular Rooms</b><small>Join a room and meet everyone</small></div><button type="button" id="partyRoomsRefresh">Refresh ↻</button></div><div id="partyRoomsList" class="party-discovery-list">Loading party rooms…</div><section class="party-create-panel"><div class="party-create-art">🎧</div><div><small>YOUR ROOM · YOUR RULES</small><h3>Create a Party Room</h3><p>Invite friends, chat and host your own room.</p></div><form id="createPartyRoomForm"><label for="partyRoomTitle">Room name</label><input id="partyRoomTitle" maxlength="60" minlength="3" placeholder="e.g. Late Night Masti" required><label for="partyRoomLimit">Maximum seats</label><select id="partyRoomLimit"><option value="4">4 seats</option><option value="6">6 seats</option><option value="8" selected>8 seats</option></select><button type="submit">＋ Create Room</button></form></section></div>'; }if(key==='partyroomlive'){return '<div class="party-reference-room party-room-luxury"><div class="party-room-backdrop"></div><header class="party-room-top"><button data-action="back" aria-label="Back">‹</button><div class="party-room-title-block"><b>'+escapeLiveText(activePartyRoom?.title||'Party Room')+'</b><small id="partyRoomStatus">Joining room…</small></div><span class="party-room-live">● LIVE</span><button type="button" id="partyRoomMenuButton" class="party-room-menu-button" aria-label="Room menu">•••</button></header><div class="party-room-menu-scrim" id="partyRoomMenuScrim" hidden><section class="party-room-menu-sheet"><div class="party-menu-heading"><div><b>'+escapeLiveText(activePartyRoom?.title||'Party Room')+'</b><small>Room functions</small></div><button type="button" id="partyRoomMenuClose" aria-label="Close menu">×</button></div><div class="party-menu-actions"><button type="button" id="partyMenuInvite">♙<small>Invite Friends</small></button><button type="button" id="partyMenuSounds">♫<small>Gift Sounds</small></button><button type="button" id="partyMenuReport">⚑<small>Report Room</small></button><button type="button" id="partyMenuExit">⇥<small>Exit</small></button></div><p id="partyMenuStatus" aria-live="polite"></p></section></div><div class="party-room-hostline"><span>🎙</span><div><b>Party Room</b><small id="partyRoomOccupancy">Waiting for members</small></div><button type="button" id="partyRoomShareButton">↗ Share</button></div><section class="party-seat-grid" id="partyRoomPeople"><div class="party-seat"><span>＋</span><small>Seat 1</small></div><div class="party-seat"><span>＋</span><small>Seat 2</small></div><div class="party-seat"><span>＋</span><small>Seat 3</small></div><div class="party-seat"><span>＋</span><small>Seat 4</small></div><div class="party-seat"><span>＋</span><small>Seat 5</small></div><div class="party-seat"><span>＋</span><small>Seat 6</small></div><div class="party-seat"><span>＋</span><small>Seat 7</small></div><div class="party-seat"><span>＋</span><small>Seat 8</small></div></section><section class="party-room-chat-preview"><b>Room chat</b><div id="partyRoomChatMessages" class="party-room-chat-messages" aria-live="polite"><p>Be kind and respectful to everyone in the room.</p></div><form id="partyRoomChatForm" class="party-room-chat-form"><input id="partyRoomChatInput" maxlength="300" placeholder="Message everyone in the room…" autocomplete="off"><button type="submit">Send</button></form></section><div class="party-room-giftbar" aria-label="Send a party gift"><button type="button" data-party-gift="rose">🌹<small>100</small></button><button type="button" data-party-gift="heart">💖<small>500</small></button><button type="button" data-party-gift="teddy">🧸<small>2,500</small></button><button type="button" data-party-gift="bouquet">💐<small>5,000</small></button></div><p id="partyGiftStatus" class="owner-muted" aria-live="polite">Send a gift to support the room creator.</p><section class="party-music-panel"><b>🎵 Play a song for everyone</b><p>Choose an audio file saved on your phone. Use music you own or have permission to stream.</p><input id="partyMusicFile" type="file" accept="audio/*" hidden><button type="button" id="partyMusicChooseButton">＋ Add song from phone</button><button type="button" id="partyMusicStopButton" hidden>Stop song</button><small id="partyMusicStatus" aria-live="polite">No song playing.</small></section><div class="party-room-controls"><label class="party-seat-picker">🪑<small>My seat</small><select id="partySeatSelect" aria-label="Choose your seat"><option value="0">Seat 1</option><option value="1">Seat 2</option><option value="2">Seat 3</option><option value="3">Seat 4</option><option value="4">Seat 5</option><option value="5">Seat 6</option><option value="6">Seat 7</option><option value="7">Seat 8</option></select></label><button id="partyMusicQuickButton" type="button">🎵<small>Play song</small></button><button id="partyMicToggle" type="button" aria-pressed="false">🎙<small>Unmute mic</small></button><button type="button" data-party-chat-focus>💬<small>Chat</small></button><button type="button" data-party-gift-scroll>🎁<small>Gift</small></button><button id="leavePartyRoomButton" class="leave-party-control" type="button">↗<small>Leave</small></button></div><div id="partyRoomAudio" hidden></div></div>'; }if(key==='hostlive'){return '<div class="host-live-page"><div class="host-live-stage host-live-stage-full"><video id="hostLiveVideo" autoplay playsinline muted></video><div class="host-live-topline"><div class="host-live-status-stack"><span class="live-pill" id="hostLiveStatusPill">● LIVE</span><button type="button" id="hostLiveHourlyRank" class="host-live-hourly-rank" aria-label="Open hourly host ranking">📶 Hourly Rank · —</button></div><div class="host-live-end-stack"><button id="hostLiveEndButton" type="button">End</button><div id="hostLiveViewerCount" class="host-live-viewer-count">0 viewers</div></div></div><div class="host-live-hostlabel"><b id="hostLiveHostName">Your Live</b><small id="hostLiveStatusText">Public broadcast · viewers can chat and send gifts</small></div><div id="hostLivePauseOverlay" class="host-live-pause-overlay" hidden><b id="hostLivePauseMessage">Your Name · Will be back soon</b></div><div id="hostLiveChatList" class="host-live-chat-list"></div><div id="hostLiveFiltersPanel" class="host-live-filters-panel" hidden><div class="host-live-filters-heading"><div><b>✨ Live Studio Effects</b><small>Color looks & fun overlays</small></div><button type="button" id="hostLiveFiltersClose" aria-label="Close filters">×</button></div><div class="host-live-filter-category">BEAUTY & LIGHT</div><div class="host-live-filter-options"><button type="button" data-host-filter="none" class="selected">Original</button><button type="button" data-host-filter="beauty">✨ Beauty</button><button type="button" data-host-filter="bright">☀️ Bright</button><button type="button" data-host-filter="glam">💎 Glam</button><button type="button" data-host-filter="rosy">🌸 Rosy</button><button type="button" data-host-filter="warm">🌅 Warm</button><button type="button" data-host-filter="cool">❄️ Cool</button><button type="button" data-host-filter="soft">☁️ Soft Glow</button></div><div class="host-live-filter-category">MOOD & COLOR</div><div class="host-live-filter-options"><button type="button" data-host-filter="vintage">🎞️ Vintage</button><button type="button" data-host-filter="mono">B&amp;W</button><button type="button" data-host-filter="cinema">🎬 Cinema</button><button type="button" data-host-filter="sunset">🌇 Sunset</button><button type="button" data-host-filter="mint">🍃 Mint</button><button type="button" data-host-filter="dream">🦄 Dream</button><button type="button" data-host-filter="dramatic">⚡ Drama</button><button type="button" data-host-filter="neon">💜 Neon</button></div><div class="host-live-filter-category">FUN FACE OVERLAYS</div><div class="host-live-filter-options host-live-sticker-options"><button type="button" data-host-sticker="none" class="selected">No sticker</button><button type="button" data-host-sticker="👑">👑 Crown</button><button type="button" data-host-sticker="🐱">🐱 Cat</button><button type="button" data-host-sticker="🐰">🐰 Bunny</button><button type="button" data-host-sticker="😎">😎 Cool</button><button type="button" data-host-sticker="💖">💖 Hearts</button><button type="button" data-host-sticker="✨">✨ Sparkles</button><button type="button" data-host-sticker="🦋">🦋 Butterfly</button></div><div id="hostLiveStickerOverlay" class="host-live-sticker-overlay" aria-hidden="true"></div><small class="host-live-effects-note">Color effects and stickers are applied to the video track sent to viewers. Face tracking is not included yet.</small></div><button type="button" id="hostLiveControlsToggle" class="host-live-controls-toggle" aria-label="Open Live controls" aria-expanded="false">☷</button><section id="hostLiveControlsPanel" class="host-live-controls-panel" hidden><div class="host-live-controls-heading"><b>LIVE CONTROLS</b><button type="button" id="hostLiveControlsClose" aria-label="Close Live controls">×</button></div><div class="host-live-bottom"><button type="button" id="hostLiveFiltersButton">✨ Filters</button><button type="button" id="hostLiveMicToggle">🎙 Mic On</button><button type="button" id="hostLiveCameraToggle">📷 Camera On</button><button type="button" id="hostLivePauseButton">Ⅱ Pause</button><button type="button" id="hostLiveGiftButton">🎁 Gifts</button><button type="button" id="hostLiveChatFocus">💬 Chat</button></div></section><div id="hostLiveChatComposer" class="host-live-chat-composer"><input id="hostLiveChatInput" maxlength="300" placeholder="Say something to viewers…"><button id="hostLiveChatSend" type="button">Send</button></div><div id="hostLiveGameOverlay" class="live-game-overlay host-live-game-overlay" hidden><div class="live-game-toolbar"><b>🐠 OCEAN BATTLE · LIVE MULTIPLAYER</b><span id="hostLiveGameScore">0 points</span><button id="hostLiveGamePause" type="button">Ⅱ Pause</button><button id="hostLiveGameMinimize" type="button">Minimize</button><button id="hostLiveGameEnd" type="button">End Game</button></div><canvas id="hostLiveGameCanvas" aria-label="Host Ocean Battle game"></canvas><small id="hostLiveGameStatus">Viewers can tap the arena to fire</small></div><div id="hostLiveGamesPanel" class="host-live-games-panel" hidden><b>Live game shortcuts</b><button type="button" id="hostLiveStartOceanBattle" disabled>🎮 Games · Coming Soon</button><button type="button" id="hostLiveShowOceanBattle" hidden disabled>🎮 Games · Coming Soon</button><button type="button" data-host-open-game="game">🎮 Open Game Centre</button><button type="button" id="hostLiveGamesClose">Close</button></div></div><section class="host-live-viewers-panel"><h3>People watching</h3><div id="hostLiveViewerList">Loading viewers…</div></section><section class="incoming-call-panel"><h3>Recent Gifts</h3><div id="hostGiftEvents">Gift activity will appear when viewers send gifts.</div></section><section id="incomingCallPanel" class="incoming-call-panel" hidden><h3>Private call request</h3><div id="incomingCallList"></div></section><section id="privateCallPanel" class="whatsapp-call-screen host-whatsapp-call" hidden><div class="wa-call-top"><button type="button" class="wa-call-back" id="hostPrivateBack">‹</button><div><b id="hostPrivatePeerName">Private video call</b><small id="privateCallStatus">Connecting securely…</small></div><span class="wa-call-duration" id="hostPrivateCallTimer">00:00</span></div><div class="wa-call-remote"><video id="privateRemoteVideo" autoplay playsinline></video><div class="wa-call-peer-fallback">Connecting video…</div></div><video id="privateLocalVideo" class="wa-call-self" autoplay playsinline muted></video><div class="wa-call-controls"><button type="button" id="hostPrivateMicToggle">🎙<small>Mute</small></button><button type="button" id="hostPrivateCameraToggle">📷<small>Camera</small></button><button type="button" id="hostPrivateSwitchCamera">🔄<small>Flip</small></button><button type="button" id="endPrivateCall" class="wa-call-end">☎<small>End</small></button></div></section><p id="hostLiveMessage" aria-live="polite">You are LIVE.</p></div>'; }if(key==='fisharena'){return '<div class="fish-arena-shell"><div class="fish-arena-top"><button id="fishArenaExit" type="button">✕ Exit</button><div><b>OCEAN BATTLE</b><small>DEEP SEA ARCADE</small></div><button id="fishArenaPause" type="button">Ⅱ Pause</button></div><div class="fish-arena-hud"><span>🏆 <b id="fishArenaScore">0</b></span><span id="fishArenaLives">❤️❤️❤️</span><span id="fishArenaLevel">LV 1</span><span>🪙 <b id="fishArenaCoins">0</b></span><button id="fishArenaPowerBtn" type="button"><span id="fishArenaPower">Cannon ×1</span> ＋</button></div><div class="fish-arena-wave-row"><b id="fishArenaWave">WAVE 1</b><div id="fishArenaBoss" hidden><span>👑 BOSS</span><i><b></b></i></div></div><div class="fish-arena-canvas-wrap"><canvas id="fishArenaCanvas" aria-label="Tap to aim and fire at moving fish"></canvas><div id="fishArenaGameOver" class="fish-arena-gameover" hidden><div><small>OCEAN BATTLE</small><h2>GAME OVER</h2><p>Final Score</p><strong id="fishArenaFinalScore">0</strong><button id="fishArenaRestart" type="button">PLAY AGAIN</button></div></div></div><div class="fish-arena-help">TAP TO AIM & FIRE · DEFEAT THE BOSS · COLLECT FUN COINS</div></div>';}if(key==='watchlive'){const host=selectedPublicLive?.host||{};const hostName=escapeLiveText(host.display_name||'Live Creator');const rate=Number(host.call_rate_gems_per_minute||1800);return '<div class="video-reference-live"><div class="video-reference-stage"><video id="viewerLiveVideo" autoplay playsinline></video><div id="viewerLiveGameOverlay" class="live-game-overlay viewer-live-game-overlay" hidden><div class="live-game-toolbar"><b>🐠 OCEAN BATTLE</b><span id="viewerLiveGameScore">Waiting for host…</span><button id="viewerLiveGameMinimize" type="button">Minimize</button></div><canvas id="viewerLiveGameCanvas" aria-label="Tap to shoot in the live multiplayer game"></canvas><small id="viewerLiveGameStatus">The host will start a game soon · Fun points only, no Gems</small></div><div id="viewerLivePauseOverlay" class="viewer-live-pause-overlay" hidden><b id="viewerLivePauseMessage">Will be back soon</b></div><div class="video-live-shade"></div><div class="video-live-top"><button class="video-live-back" data-action="back">‹</button><div class="video-live-host-avatar" id="viewerLiveHostAvatar">'+(host.avatar_url?'<img src="'+escapeLiveText(window.mastiSupabase.storage.from('avatars').getPublicUrl(host.avatar_url).data.publicUrl)+'" alt="">':'✦')+'</div><div class="video-live-host-copy"><b>'+hostName+'</b><small>Lv '+Number(host.level||1)+' · '+escapeLiveText(host.region||'Masti Masala')+'</small></div><div class="video-live-viewers">● <span id="viewerLiveCount">LIVE</span></div><button class="video-live-close" data-action="back">×</button></div><button type="button" class="video-live-rank" data-open-ranking><span>🏆 Host & Fans Ranking</span><span>Tap to view leaderboard</span></button><div class="video-live-safety">Welcome to Live Room! Pornographic, vulgar, violent and under-age content is forbidden. Please follow community rules.</div><div class="video-live-comments" id="liveCommentOverlay"><div class="video-live-comment"><b>System</b><span>Welcome to the live room</span></div><div class="video-live-comment"><b>'+hostName+'</b><span>Thanks for joining!</span></div></div><div class="video-live-side-actions"><button data-action="giftgallery">🎁<small>Gifts</small></button><button data-follow-user="'+selectedPublicLive.host_user_id+'" data-followed="no">💗<small>Follow</small></button><button data-action="discover">👥<small>More Live</small></button><button data-report-user="'+selectedPublicLive.host_user_id+'" class="video-live-report-button" type="button" aria-label="Report host">🚩<small>Report</small></button><button id="viewerLiveGameReopen" hidden>🎮<small>Game</small></button></div><div class="viewer-live-user-controls" style="position:absolute;left:12px;bottom:86px;z-index:12;display:flex;gap:8px"><button type="button" id="viewerLiveSoundToggle" class="pill-btn">🔊 Sound On</button><button type="button" id="viewerLiveMicToggle" class="pill-btn">🎙 Mic Off</button></div><div class="video-live-bottom"><button class="video-live-chat-open" data-action="chat">💬 Message</button><div class="video-live-price">💎 '+rate.toLocaleString('en-IN')+' / min</div><button class="video-live-gift-button" data-action="giftgallery">🎁</button><button class="video-live-call-button" id="requestPrivateCallButton">Video Call</button></div><div class="video-live-chat-compose"><input id="viewerLiveChatInput" maxlength="300" placeholder="Say something…"><button id="viewerLiveChatSend" type="button">Send</button></div><p id="viewerLiveMessage" class="video-live-status" aria-live="polite">Connecting to live room…</p><section id="viewerPrivateCallPanel" class="whatsapp-call-screen viewer-whatsapp-call" hidden><div class="wa-call-top"><button type="button" class="wa-call-back" id="viewerPrivateBack">‹</button><div><b id="viewerPrivatePeerName">Private video call</b><small id="viewerPrivateCallStatus">Connecting securely…</small></div><span class="wa-call-duration" id="callerPrivateCallTimer">00:00</span></div><div class="wa-call-remote"><video id="viewerPrivateRemoteVideo" autoplay playsinline></video><div class="wa-call-peer-fallback">Connecting video…</div></div><video id="viewerPrivateLocalVideo" class="wa-call-self" autoplay playsinline muted></video><div class="wa-call-controls"><button type="button" id="viewerPrivateMicToggle">🎙<small>Mute</small></button><button type="button" id="viewerPrivateCameraToggle">📷<small>Camera</small></button><button type="button" id="viewerPrivateSwitchCamera">🔄<small>Flip</small></button><button type="button" id="viewerPrivateSoundToggle">🔊<small>Speaker</small></button><button type="button" id="viewerPrivateGiftButton">🎁<small>Gift</small></button><button type="button" id="endViewerPrivateCall" class="wa-call-end">☎<small>End</small></button></div></section></div></div>'; }if(key==='hoststudio'){return '<div class="host-dashboard"><header class="host-dashboard-head"><div><span class="host-kicker">MASTI MASALA PRO · CREATOR STUDIO</span><h2>Host Live Dashboard</h2><p id="hostStudioStatus">Checking host approval…</p></div><span class="host-live-pill">● HOST</span></header><section class="host-dashboard-stats"><article><span>👀</span><b id="hostDashboardViewers">0</b><small>Live viewers</small></article><article><span>🎁</span><b id="hostDashboardGifts">—</b><small>Gifts received</small></article><article><span>🫘</span><b id="hostDashboardEarnings">—</b><small>Host Beans</small></article></section><section class="host-dashboard-preview"><div class="host-dashboard-preview-title"><b>Camera preview</b><small>Check your camera before going live</small></div><div id="hostLiveStage" class="host-live-stage"><video id="hostLiveVideo" autoplay playsinline muted></video><div id="hostLiveOverlay">Your camera preview will appear here</div></div><div class="host-dashboard-actions"><button id="goLiveButton" class="pill-btn" type="button" disabled>▶ Start Live</button><button id="stopLiveButton" class="pill-btn owner-danger" type="button" hidden>End Public Live</button></div><p id="hostLiveMessage" aria-live="polite">Live permission is checked securely. Camera and microphone permission will be requested when you start.</p></section><section class="host-dashboard-tools"><div><span>💬</span><b>Live Chat</b><small>Viewer messages appear in your live room</small></div><div><span>🎁</span><b>Gifts & Beans</b><small>Track gifts and earnings</small></div><div><span>🛡️</span><b>Safety Controls</b><small>Report or block inappropriate users</small></div></section><section id="incomingCallPanel" class="incoming-call-panel" hidden><h3>Private call request</h3><div id="incomingCallList"></div></section><section id="hostGiftFeed" class="incoming-call-panel"><h3>Recent Gifts</h3><div id="hostGiftEvents">Gift activity will appear when viewers send gifts.</div></section><section id="privateCallPanel" class="incoming-call-panel" hidden><h3>Private video call</h3><div id="privateCallStatus">Connecting…</div><div class="private-call-video"><video id="privateRemoteVideo" autoplay playsinline></video><video id="privateLocalVideo" autoplay playsinline muted></video></div><button id="endPrivateCall" class="pill-btn owner-danger" type="button">End private call</button></section><section id="hostRateControls" class="owner-rate-editor"><p>Loading your starter call rate…</p></section></div>'; }if(key==='hostapply'){return '<div class="page-card host-apply-card"><div class="host-application-intro"><div class="host-apply-icon">✦</div><span class="host-apply-kicker">MASTI MASALA PRO · CREATOR PROGRAM</span><h2>Become a Host</h2><p>Build your creator profile, connect with viewers and host live sessions. Complete the application below to begin verification.</p></div><section class="host-application-process" aria-label="Application process"><div class="host-process-step"><b>01</b><span><strong>Submit your details</strong><small>Share your name and contact information.</small></span></div><div class="host-process-step"><b>02</b><span><strong>Age &amp; identity check</strong><small>Complete the required verification.</small></span></div><div class="host-process-step"><b>03</b><span><strong>Review &amp; approval</strong><small>Our admin team reviews your application.</small></span></div></section><form id="hostApplicationForm" class="profile-form host-application-form"><div class="host-form-heading"><h3>Your application details</h3><p>Use accurate details so the team can contact you.</p></div><div class="host-form-grid"><div class="host-form-field"><label for="hostDisplayName">Host display name</label><input id="hostDisplayName" maxlength="40" required autocomplete="nickname" placeholder="Name viewers will see"></div><div class="host-form-field"><label for="hostContactEmail">Email address</label><input id="hostContactEmail" type="email" maxlength="254" required autocomplete="email" placeholder="you@example.com"></div><div class="host-form-field host-phone-field"><label for="hostContactPhone">Phone number</label><input id="hostContactPhone" type="tel" maxlength="20" required autocomplete="tel" pattern="[+]?[0-9 ()-]{10,20}" placeholder="+91 98765 43210"></div></div><div class="host-confirmations"><label class="host-check"><input id="hostAgeConfirm" type="checkbox" required><span>I confirm that I am 18 years or older.</span></label><label class="host-check"><input id="hostRulesConfirm" type="checkbox" required><span>I agree to follow the community, safety and hosting rules.</span></label></div><button class="pill-btn host-submit" type="submit">Submit Host Application <span aria-hidden="true">→</span></button><p class="host-privacy">Your application stays pending until age and identity verification are completed and an administrator approves it. Never share your identity documents, OTP or passwords in chat.</p></form><div id="hostApplicationStatus" class="host-application-status" aria-live="polite"></div><p class="host-eligibility-note"><span>✦</span> Host applications are currently available to female accounts only. All applicants must be 18+ and pass verification.</p></div>'; }if(key==='edit'){return `<div class="profile-editor-page">
 <section class="profile-editor-intro"><span class="profile-editor-kicker">YOUR ACCOUNT</span><h2>Edit Profile</h2><p>Make your profile personal. Add a little detail so people can recognize and connect with you.</p><div class="profile-id-chip">Masti Masala ID <b id="profileNumericId">Loading…</b></div></section>
 <form id="profileForm" class="profile-form profile-editor-form">
  <section class="profile-editor-section"><div class="profile-section-heading"><span class="profile-section-icon">✦</span><div><h3>Basic information</h3><p>How your profile appears to other members.</p></div></div>
   <div class="profile-editor-field"><label for="profileName">Display name</label><input id="profileName" maxlength="40" required placeholder="Your display name"><small>Choose a name people can easily recognize.</small></div>
   <div class="profile-editor-field"><label for="profileBio">Introduction / Bio</label><textarea id="profileBio" maxlength="300" rows="5" placeholder="Tell people a little about yourself, your interests and what you enjoy…"></textarea><div class="profile-bio-foot"><small>Your introduction appears on your public profile.</small><small><span id="profileBioCount">0</span>/300</small></div></div>
  </section>
  <section class="profile-editor-section"><div class="profile-section-heading"><span class="profile-section-icon">♛</span><div><h3>Profile appearance</h3><p>Give your profile a distinctive look.</p></div></div>
   <div class="profile-editor-field"><label for="profileFrame">Avatar frame</label><select id="profileFrame"><option value="none">Classic</option><option value="gold">Golden</option><option value="diamond">Diamond</option><option value="royal">Royal</option><option value="neon">Neon</option><option value="floral">Floral</option><option value="vip">VIP</option><option value="svip">SVIP</option></select><div class="profile-frame-preview" id="profileFramePreview">✦ Avatar frame preview</div></div>
  </section>
  <section class="profile-editor-section"><div class="profile-section-heading"><span class="profile-section-icon">◎</span><div><h3>About you</h3><p>Help members discover you by location and language.</p></div></div>
   <div class="profile-editor-field"><label for="profileRegion">Region</label><input id="profileRegion" maxlength="60" placeholder="City or region"></div>
   <div class="profile-editor-field"><label for="profileLanguages">Speaking languages</label><input id="profileLanguages" maxlength="120" placeholder="Hindi, English, Bengali"><small>Separate languages with commas. You can add up to 8 languages.</small></div>
  </section>
  <section class="profile-editor-section"><div class="profile-section-heading"><span class="profile-section-icon">▣</span><div><h3>Profile photos & videos</h3><p>Choose a clear photo and share more moments in your gallery.</p></div></div>
   <div class="profile-editor-field"><label for="profilePhoto">Main profile photo</label><label class="profile-upload-zone" for="profilePhoto"><span class="profile-upload-symbol">↑</span><b>Choose profile photo</b><small>JPG, PNG or WebP · Up to 50 MB</small></label><input id="profilePhoto" class="profile-file-input" type="file" accept="image/png,image/jpeg,image/webp"><div id="profilePhotoPreview" class="profile-photo-preview profile-photo-preview-large">Your profile photo preview will appear here</div></div>
   <div class="profile-editor-field"><label for="profileGalleryInput">Profile gallery</label><label class="profile-upload-zone profile-gallery-upload" for="profileGalleryInput"><span class="profile-upload-symbol">＋</span><b>Add photos or videos</b><small>JPG, PNG, WebP, MP4, WebM or MOV · Up to 50 MB each</small></label><input id="profileGalleryInput" class="profile-file-input" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime" multiple><div class="profile-gallery-limit">Up to 8 media files total, including your main profile photo. You can remove gallery items below.</div><div id="profileGalleryGrid" class="profile-photo-gallery-grid"></div></div>
  </section>
  <div class="profile-editor-save"><p id="profileSaveMessage" aria-live="polite"></p><button class="pill-btn" type="submit">Save Profile <span>→</span></button></div>
 </form>
</div>`; }const labels={callhistory:'Call History',likes:'I Like',likeme:'Like Me',svip:'SVIP · Exclusive Event',bag:'My Bag',gems:'Gems Center',beans:'Beans Center',payment:'Payment details',level:'My Level',signin:'Sign-In',reward:'Reward',earning:'My Earning',settings:'Settings',feedback:'Feedback',update:'Update',edit:'Edit Profile',exchange:'Exchange beans',monthly:'Monthly Card',support:'Official Support',discover:'Discover creators'};const label=labels[key]||key;const views={
beans:`<div class="page-card"><h2>🫘 Beans Center</h2><p>Loading your host Beans balance and earnings history…</p></div>`,
earning:`<div class="page-card"><h2>💰 My Earnings</h2><p>Your host earnings and withdrawal records.</p><p class="owner-muted">Real call earnings are not enabled until private-call billing is tested and secured.</p></div>`,
bag:`<div class="reference-bag-page"><h2>My Bag</h2><p class="owner-muted">Your level-up free gifts and received gifts</p><section class="page-card"><h3>🎁 Free gifts earned</h3><p class="owner-muted">Send these gifts later during any eligible host's LIVE. No Gems will be charged.</p><div id="freeGiftBagInventory">Loading your free gifts…</div></section><div class="reference-bag-tabs"><button class="selected" type="button" data-bag-tab="gifts">Gifts</button><button type="button" data-bag-tab="frames">Frames</button><button type="button" data-bag-tab="props">Props</button><button type="button" data-bag-tab="badges">Badges</button></div><div id="myBagContent" class="reference-bag-content">Loading your received gifts…</div></div>`,
svip:`<div class="membership-page svip-page reference-membership"><div class="svip-event-banner"><span>✦ EXCLUSIVE EVENT ✦</span><b>SVIP</b><strong>SVIP Exclusive Event</strong><small>Exclusive privileges for premium members</small></div><div class="svip-member-strip"><div class="svip-emblem">♛</div><div><b>SVIP Membership</b><small>30-day elite membership</small></div><span class="svip-status">₹499 / 30 DAYS</span></div><div id="membershipCurrentStatus" class="membership-current-status">Checking your membership…</div><section class="svip-benefit-panel"><h3>Daily SVIP Privileges</h3><div class="svip-benefit-grid"><div><i>♛</i><b>SVIP Badge</b></div><div><i>🎁</i><b>Exclusive Gifts</b></div><div><i>✨</i><b>Profile Effects</b></div><div><i>💎</i><b>Premium Identity</b></div><div><i>💰</i><b>25,800 Bonus Gems</b></div></div></section><section class="svip-level-panel"><h3>SVIP Privilege Levels</h3><p>Exclusive premium member identity</p><div class="svip-level-row"><span class="svip-level-icon">♛</span><div><b>SVIP 1</b><small>Entry premium membership</small></div><span class="svip-level-tag">LEVEL 1</span></div><div class="svip-level-row"><span class="svip-level-icon">👑</span><div><b>SVIP 2</b><small>Higher-tier member privileges</small></div><span class="svip-level-tag">LEVEL 2</span></div><div class="svip-level-row"><span class="svip-level-icon">💠</span><div><b>SVIP 3</b><small>Top-tier member privileges</small></div><span class="svip-level-tag">LEVEL 3</span></div></section><button class="pill-btn membership-buy" type="button" data-buy-membership="svip_30d">Activate SVIP · ₹499 / 30 days</button><p id="membershipPageMessage" class="owner-muted">Server-verified payment required. Membership activates only after captured payment confirmation.</p></div>`,

payment:`<div class="page-card"><h2>💳 Payment Details</h2><p>Gem purchases use direct UPI payment to mastimasalapro001@axl. Google Play Billing and Razorpay are not used.</p><p class="owner-muted">Submit your UPI transaction reference after payment. Gems are credited only after the owner verifies the actual transaction. Never share your UPI PIN or OTP.</p><button class="pill-btn" data-action="gems">Open Gems Center</button></div>`,
signin:`<div class="page-card daily-reward-page"><h2>📅 Daily Sign-In</h2><p>Check in once every UTC day and build your 7-day streak.</p><div id="dailyRewardPanel">Loading secure sign-in status…</div><p class="owner-muted">This page is only for daily attendance and its 7-day Gem streak. Rewards are credited securely once per UTC day.</p></div>`,
reward:`<div class="page-card reward-center-page reward-center-v2"><h2>🎁 Reward Center</h2><p class="reward-center-intro">Track your progress and collect special rewards.</p><div class="reward-center-grid"><button class="reward-center-tile" type="button" data-action="level"><span class="reward-tile-icon">🏆</span><span class="reward-tile-copy"><b>Level Rewards</b><small>Unlock bonuses as your level increases</small></span><span class="reward-tile-arrow">›</span></button><button class="reward-center-tile" type="button" data-action="challenge"><span class="reward-tile-icon">🎯</span><span class="reward-tile-copy"><b>Achievement Rewards</b><small>Milestones and activity rewards</small></span><span class="reward-tile-arrow">›</span></button><button class="reward-center-tile reward-event-coming" type="button" disabled aria-disabled="true"><span class="reward-tile-icon">✨</span><span class="reward-tile-copy"><b>Event Rewards</b><small class="reward-event-teaser">Something Big Is Coming Soon</small><em>Get ready for exciting events, exclusive rewards and special surprises.</em></span><span class="reward-event-badge">COMING SOON</span></button><button class="reward-center-tile" type="button" data-action="spin"><span class="reward-tile-icon">🎡</span><span class="reward-tile-copy"><b>Lucky Spin</b><small>One free spin each day</small></span><span class="reward-tile-arrow">›</span></button><button class="reward-center-tile" type="button" data-action="treasure"><span class="reward-tile-icon">🎁</span><span class="reward-tile-copy"><b>Special Gifts</b><small>Promotional and celebration rewards</small></span><span class="reward-tile-arrow">›</span></button><button class="reward-center-tile" type="button" data-action="rewardhistory"><span class="reward-tile-icon">💎</span><span class="reward-tile-copy"><b>Reward History</b><small>View rewards you have claimed</small></span><span class="reward-tile-arrow">›</span></button></div><button class="pill-btn reward-center-signin" type="button" data-action="signin">📅 Open Daily Sign-In</button><p class="reward-center-note">Daily Sign-In stays separate. Achievement, Level, Lucky Spin and Treasure rewards use secure account-based eligibility and claim checks. Event rewards will appear when a real event is active.</p></div>`,
settings:`<div class="reference-settings-page"><h2>Settings</h2><button class="reference-setting-row" data-action="language"><span>App language</span><b>English　›</b></button><button class="reference-setting-row" data-action="changeicon"><span>Change icon</span><b>›</b></button><button class="reference-setting-row" data-action="blocklist"><span>Blocklist</span><b>›</b></button><div class="reference-setting-row"><span>Notification Sound</span><button class="setting-switch" data-setting-toggle="sound" aria-pressed="true"><i></i></button></div><div class="reference-setting-row"><span>Notification Vibration</span><button class="setting-switch" data-setting-toggle="vibration" aria-pressed="true"><i></i></button></div><button class="reference-setting-row" id="enablePushNotifications" type="button"><span>Home Screen Notifications</span><b>Enable　›</b></button><button class="reference-setting-row" data-action="about"><span>About Us</span><b>›</b></button><button class="reference-setting-row" data-action="deleteaccount"><span>Delete account</span><b>›</b></button><button class="reference-setting-row" data-action="datadeletionrequest"><span>Request data deletion</span><b>›</b></button><button class="reference-setting-row" data-action="privacy"><span>Privacy Policy</span><b>›</b></button><a class="reference-setting-row" href="./child-safety-standards.html" target="_blank" rel="noopener"><span>Child Safety Standards</span><b>›</b></a><a class="reference-setting-row" href="./community-guidelines.html" target="_blank" rel="noopener"><span>Community Guidelines</span><b>›</b></a><a class="reference-setting-row" href="./terms-and-conditions.html" target="_blank" rel="noopener"><span>Terms &amp; Conditions</span><b>›</b></a><a class="reference-setting-row" href="https://github.com/adityarajsingh2304-alt/masti-masala-pro-fresh/releases/latest/download/app-release.apk" target="_blank" rel="noopener"><span>App Update / Download Latest Version</span><b>Update　›</b></a><button class="reference-setting-row" data-action="cache"><span>Clean Cache</span><b>›</b></button><button class="reference-setting-wide" data-action="switchaccounts">Switch Accounts</button><button class="reference-setting-wide danger" data-action="signout">Log out</button></div>`,
feedback:`<div class="page-card"><h2>✉️ Feedback & Support</h2><p>Send a message to the Masti Masala Pro team.</p><label for="feedbackCategory">Category</label><select id="feedbackCategory" onchange="document.getElementById('paymentIssueFields').hidden=this.value!=='payment'"><option value="general">General</option><option value="bug">Report a bug</option><option value="payment">Payment issue</option><option value="safety">Safety concern</option><option value="feature">Feature request</option></select><div id="paymentIssueFields" hidden><h3>Payment details</h3><label for="paymentScreenshot">Payment screenshot (JPG, PNG or WEBP · Max 5 MB)</label><input id="paymentScreenshot" type="file" accept="image/jpeg,image/png,image/webp"><label for="paymentUtr">UTR / Transaction ID</label><input id="paymentUtr" type="text" maxlength="100" placeholder="Enter UTR or transaction ID"><label for="paymentDate">Payment date</label><input id="paymentDate" type="date"><label for="paymentTime">Payment time</label><input id="paymentTime" type="time"></div><label for="feedbackText">Your message</label><textarea id="feedbackText" rows="4" maxlength="2000" placeholder="Describe your feedback (5–2000 characters)"></textarea><button id="submitFeedbackButton" class="pill-btn" type="button">Submit Complaint</button><p id="feedbackStatus" class="owner-muted" aria-live="polite">Your submission is private to your account and the support team.</p></div>`,
update:`<div class="page-card masti-update-page"><h2>⇧ Masti Masala Pro Update</h2><p>Check and install the latest official Android version without uninstalling your current app.</p><div id="mastiUpdateStatus" class="owner-muted" aria-live="polite">Latest APK is available from the official release page.</div><div class="masti-update-actions"><a class="pill-btn" href="https://github.com/adityarajsingh2304-alt/masti-masala-pro-fresh/releases/latest/download/app-release.apk" target="_blank" rel="noopener">⬇ Download latest APK</a><a class="pill-btn secondary" href="https://github.com/adityarajsingh2304-alt/masti-masala-pro-fresh/releases/latest" target="_blank" rel="noopener">View release details</a><button class="pill-btn" type="button" data-action="reload">Refresh app</button></div><small class="owner-muted">Android may ask you to allow installation from this source. Install the downloaded update over the existing app; do not uninstall it.</small></div>`,
exchange:`<div class="page-card"><h2>🫘 Exchange Beans</h2><p>Convert eligible host beans after payout and exchange rules are enabled.</p><p class="owner-muted">Exchange is currently disabled; no balance will be changed.</p></div>`,
monthly:`<div class="membership-page monthly-page reference-membership"><div class="monthly-reference-heading"><span>MONTHLY MEMBERSHIP</span><h2>Monthly Card</h2><p>30 days of premium member benefits</p></div><div id="membershipCurrentStatus" class="membership-current-status">Checking your membership…</div><div class="monthly-plan-card monthly-luxury"><div class="monthly-plan-art">👑</div><div class="monthly-plan-copy"><small>PREMIUM PLAN · 30 DAYS</small><h3>VIP Monthly Card</h3><p>Premium member identity and profile benefits</p><div class="monthly-plan-perks"><span>✦ VIP profile badge</span><span>🎁 Monthly gift benefits</span><span>💎 15,800 Bonus Gems</span><span>🌟 Premium profile highlight</span></div></div><button type="button" data-buy-membership="vip_30d">Join VIP · ₹199</button></div><div class="monthly-plan-card monthly-super"><div class="monthly-plan-art">💎</div><div class="monthly-plan-copy"><small>ELITE PLAN · 30 DAYS</small><h3>SVIP Monthly Card</h3><p>Enhanced premium identity and exclusive privileges</p><div class="monthly-plan-perks"><span>♛ SVIP profile badge</span><span>🎁 Exclusive gifts</span><span>✨ Profile effects</span><span>💎 25,800 Bonus Gems</span><span>💠 Premium identity</span></div></div><button type="button" data-buy-membership="svip_30d">Join SVIP · ₹499</button></div><p id="membershipPageMessage" class="owner-muted">Payments are verified by the server before membership activation. Valid for 30 days.</p><button class="pill-btn secondary" data-action="gems" type="button">Open Gems Recharge</button></div>`,

language:`<div class="page-card"><h2>App language</h2><p>Choose the language for app labels.</p><div class="game-grid"><button class="game-tile" data-set-language="English">English</button><button class="game-tile" data-set-language="Hindi">हिन्दी</button><button class="game-tile" data-set-language="Bengali">বাংলা</button><button class="game-tile" data-set-language="Urdu">اردو</button></div></div>`,changeicon:`<div class="page-card app-icon-page"><div class="app-icon-page-head"><span class="app-icon-kicker">YOUR APP IDENTITY</span><h2>Choose App Icon</h2><p>Select an icon for the Masti Masala Pro shortcut on your Android home screen.</p></div><div class="app-icon-choices"><button type="button" class="app-icon-choice" data-icon-choice="gold"><img src="brand-logo.svg" alt="Gold icon"><b>Official Gold</b><small>Original Masti look</small></button><button type="button" class="app-icon-choice" data-icon-choice="purple"><img src="brand-logo.svg" class="icon-purple-preview" alt="Purple icon"><b>Purple</b><small>Purple edition</small></button><button type="button" class="app-icon-choice" data-icon-choice="classic"><img src="brand-logo.svg" class="icon-classic-preview" alt="Classic icon"><b>Classic</b><small>Monochrome edition</small></button><button type="button" class="app-icon-choice app-icon-choice-featured" data-icon-choice="gold"><span class="app-icon-new">NEW</span><img src="mastimasala-classic-logo.svg" alt="Classic Masti Masala Pro crown logo"><b>Classic Crown</b><small>Original circular Masti Masala logo</small></button></div><p id="appIconStatus" class="app-icon-info" role="status">Choose an icon. Android may refresh the home-screen shortcut after a moment.</p></div>`,blocklist:`<div class="page-card"><h2>Blocklist</h2><p class="owner-muted">No blocked members are shown. Block management will be enabled when the blocklist service is connected.</p></div>`,about:`<div class="page-card"><h2>About Masti Masala Pro</h2><p>Connect, chat and share good vibes.</p><p class="owner-muted">Masti Masala Pro · Web version 84</p></div>`,deleteaccount:`<div class="page-card"><h2>Delete account</h2><p>You can submit an in-app deletion request below. This creates a request for review; it does not instantly erase your account. For a request from outside the app, use the <a href="delete-account.html" target="_blank" rel="noopener">web account deletion page</a>.</p><p>We will verify account ownership and review legal, payment-dispute and safety-record retention requirements before processing deletion.</p><button class="pill-btn" type="button" data-action="deleteaccountrequest">Open deletion request</button><p class="owner-muted">Need help? <a href="mailto:mastimasalapro001@gmail.com">mastimasalapro001@gmail.com</a></p></div>`,privacy:`<div class="page-card"><h2>Privacy Policy</h2><p>Read the <a href="privacy-policy.html" target="_blank" rel="noopener">Masti Masala Pro Privacy Policy</a> for details about account data, profiles, messages, live video, camera/microphone access, payment records, safety reports and deletion requests.</p><p>Questions or privacy requests: <a href="mailto:mastimasalapro001@gmail.com">mastimasalapro001@gmail.com</a>.</p></div>`,cache:`<div class="page-card"><h2>Clean Cache</h2><p>Reload the app to refresh cached interface assets.</p><button class="pill-btn" data-action="reload">Refresh app</button></div>`,switchaccounts:`<div class="page-card"><h2>Switch Accounts</h2><p>Sign out of the current account, then log in with another account.</p><button class="pill-btn" data-action="signout">Continue to account login</button></div>`,support:`<main class="official-support-page"><section class="official-support-hero"><div class="official-support-icon">✉</div><p class="official-support-eyebrow">MASTI MASALA PRO · HELP CENTRE</p><h2>Official Support</h2><p>We are here to assist you with your account, app experience, payments and safety concerns.</p></section><section class="official-support-card"><h3>How can we help?</h3><p>For assistance, please contact our official support address. Include your Masti ID and a brief description of the issue so our team can help you efficiently.</p><div class="official-support-email"><span>OFFICIAL SUPPORT EMAIL</span><a href="mailto:mastimasalapro001@gmail.com">mastimasalapro001@gmail.com</a></div><div class="official-support-actions"><a class="pill-btn official-support-mail" href="mailto:mastimasalapro001@gmail.com?subject=Masti%20Masala%20Pro%20Support">Email Support</a><button class="pill-btn official-support-feedback" type="button" data-action="feedback">Submit In-App Feedback</button></div></section><p class="official-support-note">Please do not share your password, OTP or payment PIN with anyone. Masti Masala Pro support will never ask you for these details.</p></main>`,
lucky:`<div class="lucky-arcade">
 <div class="lucky-mode-switch"><button type="button" class="lucky-mode-btn active" data-lucky-mode="dash">🎯 Gift Dash</button><button type="button" class="lucky-mode-btn" data-lucky-mode="catcher">🧺 Gift Catcher</button></div>
 <div id="luckyDashMode">
 <section class="lucky-hero"><div class="lucky-hero-orbit orbit-one"></div><div class="lucky-hero-orbit orbit-two"></div>
  <div class="lucky-hero-top"><span class="lucky-live-dot"></span> DAILY ARCADE <span class="lucky-free-pill">FREE TO PLAY</span></div>
  <div class="lucky-hero-art"><span class="lucky-spark spark-a">✦</span><span class="lucky-spark spark-b">✧</span><span class="lucky-big-gift">🎁</span><span class="lucky-gift-platform"></span></div>
  <h2>Lucky Gift <em>Dash</em></h2><p>Catch the glowing gifts before the timer runs out. How many can you collect?</p>
  <div class="lucky-hero-bottom"><span>⚡ 30 SECOND CHALLENGE</span><span>🏆 BEAT YOUR BEST</span></div>
 </section>
 <section class="lucky-score-panel"><div class="lucky-score-main"><small>YOUR SCORE</small><b id="luckyGameScore">0</b><span>GIFTS CAUGHT</span></div>
  <div class="lucky-score-side"><div class="lucky-stat"><span>⏱</span><div><small>TIME LEFT</small><b id="luckyGameTime">30s</b></div></div><div class="lucky-stat"><span>🏆</span><div><small>PERSONAL BEST</small><b id="luckyGameBest">0</b></div></div></div>
 </section>
 <div class="lucky-timer-track"><div id="luckyTimerFill" class="lucky-timer-fill"></div></div>
 <section class="lucky-play-area"><div class="lucky-play-label"><b>🎯 CATCH THE GIFT</b><span>Tap the glowing tile!</span></div>
  <div id="luckyGameBoard" class="lucky-game-board"><div class="lucky-game-ready"><span>🎁</span><b>Ready to play?</b><small>30 seconds · 3 × 3 gift hunt</small><button type="button" class="pill-btn" id="startLuckyGame">LET'S PLAY <span>➜</span></button></div></div>
  <p id="luckyGameMessage" class="lucky-game-message" aria-live="polite">✨ Your next high score is waiting!</p>
 </div>
 <section id="luckyCatcherMode" class="lucky-catcher-mode" hidden>
  <div class="catcher-hero"><div class="catcher-tag">ARCADE MODE 02 · FREE ENTRY</div><div class="catcher-art">🧺<span>🎁</span><i>✨</i></div><h2>Gift <em>Catcher</em></h2><p>Catch falling gifts. Dodge bombs. Build your combo!</p></div>
  <div class="catcher-stats"><div><small>SCORE</small><b id="catcherScore">0</b></div><div><small>TIME</small><b id="catcherTime">45s</b></div><div><small>LIVES</small><b id="catcherLives">❤️❤️❤️</b></div><div><small>BEST</small><b id="catcherBest">0</b></div></div>
  <div class="catcher-combo" id="catcherCombo">✨ Ready? Catch gifts, avoid bombs!</div>
  <div id="catcherBoard" class="catcher-board"><div class="catcher-ready"><span>🧺</span><b>Ready to catch?</b><small>Move your basket left and right</small><button type="button" class="pill-btn" id="startGiftCatcher">START CATCHING</button></div></div>
  <div class="catcher-controls"><button type="button" data-catcher-move="-1" aria-label="Move left">◀</button><div><b>MOVE BASKET</b><small>Catch 🎁 · Avoid 💣</small></div><button type="button" data-catcher-move="1" aria-label="Move right">▶</button></div>
  <div class="catcher-howto"><span>🎁 +10 points</span><span>💣 Lose 1 life</span><span>🔥 5 combo = bonus</span></div>
 </section>
 <section class="lucky-game-shop"><div class="lucky-section-title"><div><small>MAKE IT YOURS</small><h3>✨ Style Collection</h3></div><span>💎 GEM SHOP</span></div>
  <p>Unlock exclusive looks and effects for your game.</p><div id="luckyGameShop" class="lucky-game-shop-grid">Loading collection…</div>
  <div class="lucky-wallet-strip"><span>💎</span><span id="luckyGameWallet">Checking Gem balance…</span></div>
 </section>
 <section class="lucky-game-rules"><span>🛡️</span><div><b>Fair play, always</b><p>Free entry. Gems are only used for optional cosmetic styles. No staking or cash prizes.</p></div></section>
</div>`,
spin:`<div class="page-card lucky-spin-page"><div class="lucky-spin-heading"><span>DAILY BONUS</span><h2>🎡 Lucky Spin</h2><p>One free spin every day. No recharge, no Gems required.</p></div><div id="luckySpinPanel" class="lucky-spin-panel">Checking today’s spin…</div><div class="lucky-odds"><h3>Prize odds</h3><div><span>20 Gems</span><b>40%</b></div><div><span>30 Gems</span><b>30%</b></div><div><span>50 Gems</span><b>15%</b></div><div><span>75 Gems</span><b>10%</b></div><div><span>100 Gems</span><b>4%</b></div><div><span>200 Gems</span><b>1%</b></div><small>Odds are fixed and the result is selected securely on the server.</small></div></div>`,
challenge:`<div class="page-card"><h2>🏆 Community Challenges</h2><p>Complete free community activities and claim Gems. No purchase or Gems spending is required.</p><div id="challengeList" class="challenge-list">Loading challenges…</div></div>`,
treasure:`<div class="page-card daily-treasure-page"><div style="text-align:center;padding:18px 8px"><div id="dailyTreasureChest" style="font-size:76px;filter:drop-shadow(0 8px 18px #b8860b55)">🧰</div><h2 style="color:#d5a63b">💎 Daily Treasure</h2><p>Open one free treasure chest every UTC day and collect Gems.</p><div id="dailyTreasureResult" style="font-size:18px;font-weight:700;margin:18px 0">Checking your treasure…</div><button class="pill-btn" id="openDailyTreasure" type="button" style="min-width:190px">Open free treasure</button><p class="owner-muted" style="margin-top:16px">Free · No Gems deducted · One claim per UTC day</p></div><div class="page-card"><h3>Treasure reward odds</h3><p>20 Gems · 49%</p><p>30 Gems · 30%</p><p>50 Gems · 15%</p><p>100 Gems · 5%</p><p>200 Gems · 1%</p></div></div>`,

ludo:`<div class="arcade-page ludo-page"><div class="arcade-page-hero ludo-hero"><span>👑 MULTIPLAYER CLASSIC</span><h2>🎲 Ludo Arena</h2><p>Create a private room and invite friends with a room code. Turn-based play updates live.</p></div><div id="ludoLobby" class="ludo-lobby"><label for="ludoPlayerCount">Players</label><select id="ludoPlayerCount"><option value="2">2 Players</option><option value="4">4 Players</option></select><button class="arcade-primary" id="ludoCreateRoom">＋ Create Private Room</button><div class="ludo-or">OR JOIN FRIEND</div><input id="ludoRoomCode" maxlength="6" placeholder="ENTER 6-DIGIT CODE" autocomplete="off"><button class="arcade-secondary" id="ludoJoinRoom">Join Room</button><p id="ludoStatus" class="arcade-status">Sign in to create or join a room.</p></div><div id="ludoRoomPanel" hidden></div></div>`,
runner:`<div class="arcade-page runner-page"><div class="arcade-page-hero runner-hero"><span>🏃 ENDLESS ARCADE RUN</span><h2>Gift Runner</h2><p>Dodge the barriers, collect shiny gifts and survive as long as you can.</p></div><div class="runner-stats"><div><small>SCORE</small><b id="runnerScore">0</b></div><div><small>TIME</small><b id="runnerTime">45s</b></div><div><small>LIVES</small><b id="runnerLives">❤️❤️❤️</b></div><div><small>BEST</small><b id="runnerBest">0</b></div></div><div id="runnerBoard" class="runner-board"><div class="runner-ready"><span>🏃</span><b>Ready to run?</b><small>Move between 3 lanes and collect gifts.</small><button class="arcade-primary" id="runnerStart">START RUN</button></div></div><div class="runner-controls"><button data-runner-move="-1">◀</button><button data-runner-action="jump">⬆ JUMP</button><button data-runner-action="slide">⬇ SLIDE</button><button data-runner-move="1">▶</button></div><p id="runnerMessage" class="arcade-status">Every gift is +10 points. Avoid obstacles!</p></div>`,
fruit:`<div class="arcade-page fruit-page"><div class="arcade-page-hero fruit-hero"><span>🍉 FRUIT SLICING CHALLENGE</span><h2>Fruit Ninja</h2><p>Swipe across the flying fruits. Don't hit bombs!</p></div><div class="fruit-stats"><div><small>SCORE</small><b id="fruitScore">0</b></div><div><small>TIME</small><b id="fruitTime">45s</b></div><div><small>LIVES</small><b id="fruitLives">❤️❤️❤️</b></div><div><small>BEST</small><b id="fruitBest">0</b></div></div><div id="fruitBoard" class="fruit-board"><div class="fruit-ready"><span>🍉🍊🍓</span><b>Ready to slice?</b><small>Swipe through fruits · Avoid bombs</small><button class="arcade-primary" id="fruitStart">START SLICING</button></div></div><p id="fruitMessage" class="arcade-status">Use your finger to slice across the play area.</p></div>`,
match3:`<div class="arcade-page match-page"><div class="arcade-page-hero match-hero"><span>💎 JEWEL PUZZLE</span><h2>Gem Match</h2><p>Swap neighbouring gems. Match 3 or more to score.</p></div><div class="match-stats"><div><small>LEVEL</small><b id="matchLevel">1</b></div><div><small>SCORE</small><b id="matchScore">0</b></div><div><small>MOVES</small><b id="matchMoves">20</b></div><div><small>TARGET</small><b id="matchTarget">500</b></div></div><div id="matchBoard" class="match-board"></div><div class="match-footer"><p id="matchMessage" class="arcade-status">Tap one gem, then an adjacent gem to swap.</p><button class="arcade-secondary" id="matchReset">Restart Level</button></div></div>`,
giftopen:`<div class="arcade-page giftopen-page"><div class="arcade-page-hero giftopen-hero"><span>🎁 MYSTERY COLLECTION</span><h2>Gift Opening</h2><p>Pick a mystery box. Discover surprises and build your collection.</p></div><div class="giftopen-stats"><div><small>STAR POINTS</small><b id="giftOpenPoints">0</b></div><div><small>GIFTS FOUND</small><b id="giftOpenCount">0</b></div><div><small>BEST STREAK</small><b id="giftOpenStreak">0</b></div></div><div id="giftOpenStage" class="giftopen-stage"><div class="giftopen-intro"><span>🎁</span><b>Three gifts. One surprise.</b><small>Choose one box to reveal your reward.</small></div><div class="giftopen-boxes"><button data-open-gift="0">🎁</button><button data-open-gift="1">🎁</button><button data-open-gift="2">🎁</button></div></div><p id="giftOpenMessage" class="arcade-status">Choose a mystery gift to begin.</p><div class="giftopen-collection"><h3>🏆 Your Collection</h3><div id="giftOpenCollection">No surprises collected yet.</div></div><button class="arcade-secondary" id="giftOpenAgain">OPEN NEXT SET</button></div>`,
};return views[key]||`<div class="page-card"><h2>${label}</h2><p>This section is being prepared.</p><button class="pill-btn" data-action="back">Back</button></div>`;}
document.querySelector('.bottom-nav').addEventListener('click',e=>{const b=e.target.closest('button[data-tab]');if(b)render(b.dataset.tab)});
screen.addEventListener('submit',async e=>{if(e.target.id==='profileForm'){e.preventDefault();await saveProfile();return;}if(e.target.id==='hostApplicationForm'){e.preventDefault();await submitHostApplication();}});
screen.addEventListener('change',e=>{if(e.target.id==='profilePhoto')previewProfilePhoto(e.target.files?.[0]);if(e.target.id==='profileFrame'){const p=document.getElementById('profileFramePreview');if(p)p.className='profile-frame-preview frame-'+e.target.value;}});
screen.addEventListener('click',async e=>{const watch=e.target.closest('[data-watch-live]');if(watch){selectedPublicLive={id:watch.dataset.watchLive,host_user_id:watch.dataset.hostId,host:{display_name:watch.dataset.hostName}};const row=watch.closest('.live-discovery-row');selectedPublicLive.host_user_id=watch.dataset.hostId;previous=current;render('watchlive');return;}if(e.target.closest('#requestPrivateCallButton')){await requestViewerPrivateCall();return;}if(e.target.closest('#endViewerPrivateCall')){await endViewerPrivateCall();return;}if(e.target.closest('#luckySpinButton')){await spinLuckyGift();return;}if(e.target.closest('#openDailyTreasure')){await openDailyTreasure();return;}if(e.target.closest('[data-claim-challenge]')){await claimChallengeReward(e.target.closest('[data-claim-challenge]').dataset.claimChallenge);return;}const iconChoice=e.target.closest('[data-icon-choice]');if(iconChoice){const status=document.getElementById('appIconStatus');const native=window.Capacitor?.Plugins?.LauncherIcon;if(!native){if(status)status.textContent='This feature works in the installed Android app. Please update to the new APK.';return;}iconChoice.disabled=true;if(status)status.textContent='Changing home-screen icon…';try{await native.setIcon({icon:iconChoice.dataset.iconChoice});if(status)status.textContent='App icon changed. Check your home screen.';screen.querySelectorAll('[data-icon-choice]').forEach(x=>x.classList.toggle('selected',x===iconChoice));}catch(err){if(status)status.textContent='Could not change icon: '+(err.message||'Please try again.');}finally{iconChoice.disabled=false;}return;}const b=e.target.closest('[data-action]');if(!b)return;const a=b.dataset.action;if(a==='chat'&&current==='watchlive'&&selectedPublicLive){activeChatUser=selectedPublicLive.host_user_id;activeChatName=selectedPublicLive.host?.display_name||'Creator';previous=current;render('chat');return;}if(a==='fisharena'){previous=current;render('fisharena');return;}if(a==='back'){if(current==='watchlive')await leaveViewerLive();if(current==='fisharena')stopFishArena();render(previous);return}if(a==='signout'){await window.mastiSignOut?.();return}if(a==='reload'){location.reload();return}if(a==='blocklist'){previous=current;render('blocklist');return}previous=current;render(a);});
back.addEventListener('click',()=>render(previous));document.getElementById('searchBtn').addEventListener('click',()=>{previous=current;render('search');});document.getElementById('topCoin').addEventListener('click',()=>{previous=current;render('gems')});
render('me');
/* Independent private-call inbox: works while the recipient is outside public Live. */
setInterval(()=>{if(window.mastiSupabase?.auth)pollHostIncoming();},4000);
document.addEventListener('click',async e=>{
 if(e.target.closest('[data-open-ranking]')){render('ranking');return;}
 const accept=e.target.closest('[data-accept-private]');
 if(accept){await acceptHostPrivateCall(accept.dataset.acceptPrivate);return;}
 const decline=e.target.closest('[data-decline-private]');
 if(decline){try{await callLiveApi({action:'decline_call',session_id:decline.dataset.declinePrivate});await pollHostIncoming();}catch(err){say(err.message||'Could not decline call.');}return;}
 if(e.target.closest('#endPrivateCall')){await finishHostPrivateCall();}
});


/* Ocean Battle — animated fish-shooter arcade, inspired by the supplied reference video. */
let fishArenaFrame=0,fishArenaRunning=false,fishArenaPaused=false,fishArenaScore=0,fishArenaLives=3,fishArenaLevel=1,fishArenaLast=0,fishArenaSpawn=0,fishArenaShots=[],fishArenaTargets=[],fishArenaBursts=[],fishArenaAim={x:270,y:480},fishArenaPower=1,fishArenaCoins=0;
function stopFishArena(){fishArenaRunning=false;if(fishArenaFrame)cancelAnimationFrame(fishArenaFrame);fishArenaFrame=0;}

function drawOceanArenaBackground(ctx,W,H,ts){
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#031b3b');g.addColorStop(.28,'#075078');g.addColorStop(.68,'#087c9b');g.addColorStop(1,'#031a35');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.save();
 // Moving light shafts
 for(let i=0;i<7;i++){const x=((i*111+Math.sin(ts*.00018+i)*28)%W);ctx.fillStyle='rgba(118,225,255,.035)';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+18,0);ctx.lineTo(x+82,H);ctx.lineTo(x+35,H);ctx.fill();}
 // Distant reef shelves and coral
 for(let side=0;side<2;side++){ctx.save();if(side){ctx.translate(W,0);ctx.scale(-1,1);}ctx.fillStyle='#063b56';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(18,0);ctx.lineTo(12,H*.12);ctx.lineTo(30,H*.2);ctx.lineTo(9,H*.28);ctx.lineTo(27,H*.39);ctx.lineTo(0,H*.48);ctx.fill();ctx.fillStyle='#0b5a68';ctx.beginPath();ctx.moveTo(0,H);ctx.lineTo(18,H);ctx.lineTo(10,H*.9);ctx.lineTo(31,H*.82);ctx.lineTo(11,H*.73);ctx.lineTo(0,H*.68);ctx.fill();ctx.restore();}
 // Seafloor coral silhouettes
 for(let j=0;j<9;j++){const x=j*73-12;ctx.fillStyle=j%2?'#07516a':'#0a405b';ctx.beginPath();ctx.moveTo(x,H);ctx.lineTo(x+7,H-35-(j%3)*12);ctx.lineTo(x+17,H-5);ctx.lineTo(x+26,H-56-(j%2)*18);ctx.lineTo(x+36,H);ctx.fill();}
 // Current trails
 for(let i=0;i<6;i++){const y=(i*171+(ts*.012))%(H+80)-30;ctx.strokeStyle='rgba(130,232,255,.12)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(W*.3,y-22,W*.65,y+26,W,y-8);ctx.stroke();}
 // Bubbles
 for(let i=0;i<46;i++){const x=(i*97+Math.sin(ts*.0005+i)*12)%W,y=(i*131-ts*(.018+(i%4)*.006))%(H+24);const by=(y+H+24)%(H+24)-12,r=1.5+(i%4)*1.2;ctx.strokeStyle='rgba(172,238,255,.18)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,by,r,0,Math.PI*2);ctx.stroke();ctx.fillStyle='rgba(210,249,255,.12)';ctx.beginPath();ctx.arc(x-r*.3,by-r*.3,r*.3,0,Math.PI*2);ctx.fill();}
 ctx.restore();
}
function drawArcadeFish(ctx,f,ts){
 const r=f.r||24,dir=f.vx===undefined?(f.dir||1):(f.vx>=0?1:-1),bob=Math.sin(ts*.003+(f.phase||0))*Math.min(6,r*.12),colors=f.colors||['#ffbd55','#e66b29'],kind=f.kind||0;
 ctx.save();ctx.translate(f.x,f.y+bob);ctx.scale(dir,1);
 const tail=Math.sin(ts*.014+(f.phase||0))*r*.18;
 // species-specific fins and tail
 if(kind===3||f.boss){ctx.fillStyle=colors[1];ctx.beginPath();ctx.moveTo(-r*.55,0);ctx.lineTo(-r*1.3,-r*.9-tail);ctx.lineTo(-r*1.18,r*.88+tail);ctx.closePath();ctx.fill();}
 else{ctx.fillStyle=colors[1];ctx.beginPath();ctx.moveTo(-r*.72,0);ctx.quadraticCurveTo(-r*1.2,-r*.88-tail,-r*1.5,-r*.7-tail);ctx.quadraticCurveTo(-r*1.27,0,-r*1.5,r*.7+tail);ctx.quadraticCurveTo(-r*1.02,r*.55,-r*.72,0);ctx.fill();}
 ctx.fillStyle=colors[1];ctx.beginPath();ctx.moveTo(-r*.18,-r*.42);ctx.quadraticCurveTo(r*.12,-r*1.08,r*.58,-r*.48);ctx.quadraticCurveTo(r*.2,-r*.3,-r*.18,-r*.42);ctx.fill();
 ctx.beginPath();ctx.moveTo(-r*.05,r*.45);ctx.quadraticCurveTo(r*.3,r*.94,r*.62,r*.42);ctx.fill();
 // body
 const body=ctx.createLinearGradient(0,-r*.7,0,r*.72);body.addColorStop(0,'#fff4d0');body.addColorStop(.13,colors[0]);body.addColorStop(.72,colors[0]);body.addColorStop(1,colors[1]);ctx.fillStyle=body;
 ctx.beginPath();if(kind===2){ctx.ellipse(0,0,r*.83,r*.78,0,0,Math.PI*2);}else if(f.boss){ctx.ellipse(0,0,r*1.16,r*.77,0,0,Math.PI*2);}else{ctx.ellipse(0,0,r,r*.61,0,0,Math.PI*2);}ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=Math.max(1,r*.05);ctx.stroke();
 // luminous side sheen
 ctx.fillStyle='rgba(255,255,255,.26)';ctx.beginPath();ctx.ellipse(r*.12,-r*.16,r*.57,r*.16,-.12,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.ellipse(r*.04,r*.34,r*.54,r*.12,0,0,Math.PI*2);ctx.fill();
 // stripes / spots
 if(kind===1||kind===3||f.boss){for(let k=0;k<4;k++){ctx.strokeStyle='rgba(255,244,188,.5)';ctx.lineWidth=Math.max(1,r*.07);ctx.beginPath();ctx.arc(-r*.35+k*r*.23,0,r*.3,-1.05,1.05);ctx.stroke();}}
 else{for(let k=0;k<3;k++){ctx.fillStyle='rgba(255,248,198,.65)';ctx.beginPath();ctx.arc(-r*.42+k*r*.25,r*.03+(k%2)*r*.12,r*.055,0,Math.PI*2);ctx.fill();}}
 // gill, eye, mouth
 ctx.strokeStyle='rgba(73,39,52,.38)';ctx.lineWidth=Math.max(1,r*.05);ctx.beginPath();ctx.arc(r*.35,0,r*.18,-1.05,1.05);ctx.stroke();
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(r*.67,-r*.14,Math.max(3,r*.14),0,Math.PI*2);ctx.fill();ctx.fillStyle='#14243d';ctx.beginPath();ctx.arc(r*.71,-r*.14,Math.max(1.8,r*.07),0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(r*.74,-r*.19,Math.max(1,r*.03),0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='#6e3343';ctx.lineWidth=Math.max(1,r*.045);ctx.beginPath();ctx.arc(r*.9,r*.12,r*.1,.2,1.35);ctx.stroke();
 // Boss crown + health bar
 if(f.boss){ctx.fillStyle='#ffe27a';ctx.font='900 '+Math.max(11,r*.28)+'px Arial';ctx.textAlign='center';ctx.fillText('BOSS',0,-r-22);}
 if(f.hp>1){const hp=Math.max(0,Number(f.hp)/(Number(f.max_hp||f.maxHp)||1));ctx.fillStyle='rgba(1,15,33,.85)';ctx.fillRect(-r,-r-13,r*2,6);ctx.fillStyle=f.boss?'#ffcf59':'#63f2b4';ctx.fillRect(-r,-r-13,r*2*hp,6);}
 ctx.restore();
}
function drawArcadeCannon(ctx,x,y,aimX,aimY,ts,side){
 const a=Math.atan2(aimY-y,aimX-x);ctx.save();ctx.translate(x,y);
 ctx.shadowColor='#30dfff';ctx.shadowBlur=18;ctx.fillStyle='#05223b';ctx.beginPath();ctx.arc(0,0,34,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
 ctx.fillStyle='#0c7195';ctx.beginPath();ctx.arc(0,0,27,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#a5f2ff';ctx.lineWidth=3;ctx.stroke();
 ctx.rotate(a);const metal=ctx.createLinearGradient(0,-14,0,14);metal.addColorStop(0,'#ffe4a0');metal.addColorStop(.4,'#bb873e');metal.addColorStop(1,'#71431f');ctx.fillStyle='#57351f';ctx.fillRect(-12,-15,37,30);ctx.fillStyle=metal;ctx.fillRect(2,-11,43,22);ctx.fillStyle='#fff2b5';ctx.fillRect(36,-7,13,14);ctx.fillStyle='#f8d36e';ctx.beginPath();ctx.arc(-1,0,9,0,Math.PI*2);ctx.fill();ctx.restore();
}
function drawArcadeBurst(ctx,b,ts){
 const life=Math.max(0,b.life||1),alpha=Math.min(1,life/(b.maxLife||12)),r=(b.radius||16)*(1+(1-alpha)*1.7);
 ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle='#fff5b1';ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x,b.y,r,0,Math.PI*2);ctx.stroke();
 for(let i=0;i<10;i++){const a=i*Math.PI/5+(b.spin||0),len=r*(.7+(i%3)*.2);ctx.strokeStyle=i%2?'#ff963e':'#fff0a1';ctx.lineWidth=2+(i%2);ctx.beginPath();ctx.moveTo(b.x+Math.cos(a)*r*.45,b.y+Math.sin(a)*r*.45);ctx.lineTo(b.x+Math.cos(a)*len,b.y+Math.sin(a)*len);ctx.stroke();}
 if(b.text){ctx.font='900 22px Arial';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#653817';ctx.strokeText(b.text,b.x,b.y-25-(1-alpha)*30);ctx.fillStyle='#ffe77b';ctx.fillText(b.text,b.x,b.y-25-(1-alpha)*30);}ctx.restore();
}
function playOceanSound(type){
 try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const a=window.__oceanAudio||(window.__oceanAudio=new C());if(a.state==='suspended')a.resume();const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.connect(g);g.connect(a.destination);o.type=type==='hit'?'triangle':'sine';o.frequency.setValueAtTime(type==='hit'?780:type==='boss'?110:420,t);o.frequency.exponentialRampToValueAtTime(type==='hit'?260:type==='boss'?55:170,t+.12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(type==='hit'?.07:.045,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.15);o.start(t);o.stop(t+.16);}catch{}
}

function loadFishArena(){
 stopFishArena();fishArenaRunning=true;fishArenaPaused=false;fishArenaScore=0;fishArenaLives=3;fishArenaLevel=1;fishArenaSpawn=0;fishArenaShots=[];fishArenaTargets=[];fishArenaBursts=[];fishArenaPower=1;fishArenaCoins=0;fishArenaLast=0;
 let waveClock=0,bossSpawnedLevel=0,gameOver=false,fireCooldown=0,flash=0,shake=0;
 const canvas=document.getElementById('fishArenaCanvas');if(!canvas)return;
 const ctx=canvas.getContext('2d');if(!ctx){say('This device cannot start the game canvas.');return;}
 const W=540,H=960;canvas.width=W;canvas.height=H;
 const score=document.getElementById('fishArenaScore'),lives=document.getElementById('fishArenaLives'),level=document.getElementById('fishArenaLevel'),power=document.getElementById('fishArenaPower'),coins=document.getElementById('fishArenaCoins'),wave=document.getElementById('fishArenaWave'),bossBar=document.getElementById('fishArenaBoss');
 const over=document.getElementById('fishArenaGameOver'),finalScore=document.getElementById('fishArenaFinalScore'),restart=document.getElementById('fishArenaRestart');
 const palettes=[['#ffb347','#f36b32'],['#56d6df','#177da8'],['#ff83bd','#b83b8a'],['#b8e66b','#559b3d'],['#b79bff','#6b54c8'],['#ffd96a','#d98b25'],['#ff8b65','#bd354c']];
 const spawnOne=(boss=false)=>{
  const fromLeft=Math.random()>.5,dir=fromLeft?1:-1,kind=boss?3:Math.floor(Math.random()*4),big=boss||Math.random()>.79;
  const r=boss?61:big?36+Math.random()*8:19+Math.random()*16;
  const colors=boss?['#d6a1ff','#713bd0']:palettes[Math.floor(Math.random()*palettes.length)];
  fishArenaTargets.push({x:fromLeft?-r*2:W+r*2,y:105+Math.random()*(H-210),vx:dir*(boss?.72:big?1.05+fishArenaLevel*.035:1.5+Math.random()*1.65+fishArenaLevel*.055),vy:(Math.random()-.5)*.55,r,colors,hp:boss?20+fishArenaLevel*2:big?3:1,maxHp:boss?20+fishArenaLevel*2:big?3:1,value:boss?1200:big?100:10+Math.floor(Math.random()*35),boss,phase:Math.random()*6.28,kind,dir,amp:10+Math.random()*24,seed:Math.random()*8});
 };
 const spawnWave=()=>{
  if(fishArenaLevel>=3&&fishArenaLevel%3===0&&bossSpawnedLevel!==fishArenaLevel){spawnOne(true);bossSpawnedLevel=fishArenaLevel;waveClock=0;return;}
  const count=2+Math.min(3,Math.floor(fishArenaLevel/2));
  const pattern=Math.floor(Math.random()*4);
  for(let i=0;i<count;i++){
   const fromLeft=pattern%2===0;
   const dir=fromLeft?1:-1,kind=Math.floor(Math.random()*4),big=Math.random()>.82,r=big?39:20+Math.random()*13;
   const colors=palettes[Math.floor(Math.random()*palettes.length)];
   const y=pattern===2?180+i*135:110+Math.random()*(H-220);
   fishArenaTargets.push({x:fromLeft?-r*2:W+r*2,y,vx:dir*(1.35+Math.random()*1.7+fishArenaLevel*.05),vy:(Math.random()-.5)*.5,r,colors,hp:big?3:1,maxHp:big?3:1,value:big?100:10+Math.floor(Math.random()*35),boss:false,phase:Math.random()*6.28,kind,dir,amp:12+Math.random()*25,seed:Math.random()*8});
  }
 };
 const drawCannon=(x,y,aim)=>drawArcadeCannon(ctx,x,y,aim.x,aim.y,performance.now());
 const updateHud=()=>{
  if(score)score.textContent=fishArenaScore.toLocaleString('en-IN');
  if(lives)lives.textContent='❤️'.repeat(Math.max(0,fishArenaLives))||'—';
  if(level)level.textContent='LV '+fishArenaLevel;
  if(power)power.textContent='Cannon ×'+fishArenaPower;
  if(coins)coins.textContent=fishArenaCoins.toLocaleString('en-IN');
  if(wave)wave.textContent='WAVE '+Math.max(1,Math.floor((fishArenaScore/350)+1));
  const boss=fishArenaTargets.find(f=>f.boss);
  if(bossBar){bossBar.hidden=!boss;if(boss){const pct=Math.max(0,boss.hp/boss.maxHp*100);bossBar.innerHTML='<span>👑 BOSS</span><i><b style="width:'+pct+'%"></b></i>';}}
 };
 const endGame=()=>{
  if(gameOver)return;gameOver=true;fishArenaPaused=true;
  if(over)over.hidden=false;if(finalScore)finalScore.textContent=fishArenaScore.toLocaleString('en-IN');
  if(restart)restart.onclick=()=>{loadFishArena();};
 };
 const fire=(x,y)=>{
  if(!fishArenaRunning||fishArenaPaused||gameOver||fireCooldown>0)return;
  fishArenaAim={x,y};fireCooldown=7;flash=7;playOceanSound('fire');
  const sx=x<W/2?48:W-48,sy=H/2,dx=x-sx,dy=y-sy,len=Math.max(1,Math.hypot(dx,dy)),speed=15;
  for(let k=0;k<fishArenaPower;k++)fishArenaShots.push({x:sx,y:sy,vx:dx/len*speed+(k-(fishArenaPower-1)/2)*.6,vy:dy/len*speed,life:100,dead:false});
 };
 const draw=ts=>{
  if(!fishArenaRunning)return;fishArenaFrame=requestAnimationFrame(draw);
  const dt=Math.min(2.4,(ts-fishArenaLast)/16.67||1);fishArenaLast=ts;
  if(!fishArenaPaused){
   fireCooldown=Math.max(0,fireCooldown-dt);flash=Math.max(0,flash-dt);shake=Math.max(0,shake-dt);
   waveClock+=dt;
   const gap=Math.max(17,50-fishArenaLevel*1.4);
   if(waveClock>gap){spawnWave();waveClock=0;}
   // Move schools with independent wave motion
   for(const f of fishArenaTargets){f.x+=f.vx*dt;f.y+=f.vy*dt+Math.sin(ts*.0018+f.phase)*.55*dt;if(f.y<f.r+18||f.y>H-f.r-18)f.vy*=-1;}
   // Escape costs a heart; boss leaving also costs a heart
   const escaped=fishArenaTargets.filter(f=>f.x<-f.r*2||f.x>W+f.r*2);
   if(escaped.length){fishArenaLives=Math.max(0,fishArenaLives-1);fishArenaTargets=fishArenaTargets.filter(f=>!escaped.includes(f));shake=8;playOceanSound('hit');if(fishArenaLives<=0)endGame();}
   // Bullets and collisions
   for(const p of fishArenaShots){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;if(p.dead)continue;
    for(const f of fishArenaTargets){if(f.hp<=0)continue;if(Math.hypot(f.x-p.x,f.y-p.y)<f.r+8){p.dead=true;f.hp--;fishArenaBursts.push({x:p.x,y:p.y,life:13,maxLife:13,radius:9,spin:Math.random()});playOceanSound('hit');if(f.hp<=0){fishArenaScore+=f.value;fishArenaCoins+=Math.max(1,Math.round(f.value/10));fishArenaBursts.push({x:f.x,y:f.y,life:35,maxLife:35,radius:f.r*.7,text:'+'+f.value,spin:Math.random()});if(f.boss){fishArenaScore+=500;fishArenaCoins+=50;fishArenaBursts.push({x:f.x,y:f.y,life:50,maxLife:50,radius:f.r*1.2,text:'BOSS DOWN!',spin:0});}shake=5;}break;}}
   }
   fishArenaTargets=fishArenaTargets.filter(f=>f.hp>0&&f.x>-f.r*2&&f.x<W+f.r*2);
   fishArenaShots=fishArenaShots.filter(p=>!p.dead&&p.life>0&&p.x>-35&&p.x<W+35&&p.y>-35&&p.y<H+35);
   fishArenaBursts.forEach(b=>{b.life-=dt;});fishArenaBursts=fishArenaBursts.filter(b=>b.life>0);
   const nextLevel=1+Math.floor(fishArenaScore/350);if(nextLevel>fishArenaLevel){fishArenaLevel=nextLevel;fishArenaBursts.push({x:W/2,y:H*.35,life:65,maxLife:65,radius:24,text:'LEVEL '+fishArenaLevel,spin:0});}
  }
  ctx.save();if(shake>0)ctx.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
  drawOceanArenaBackground(ctx,W,H,ts);
  fishArenaTargets.forEach(f=>drawArcadeFish(ctx,f,ts));
  fishArenaShots.forEach(p=>{ctx.save();ctx.shadowColor='#fff3a2';ctx.shadowBlur=18;ctx.strokeStyle='#fff7c2';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*2.3,p.y-p.vy*2.3);ctx.stroke();ctx.fillStyle='#ffb64d';ctx.beginPath();ctx.arc(p.x,p.y,3.5,0,Math.PI*2);ctx.fill();ctx.restore();});
  fishArenaBursts.forEach(b=>drawArcadeBurst(ctx,b,ts));
  drawCannon(48,H/2,fishArenaAim);drawCannon(W-48,H/2,fishArenaAim);
  if(flash>0){ctx.strokeStyle='rgba(255,235,157,'+(flash/7)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(fishArenaAim.x,fishArenaAim.y,22+(7-flash)*3,0,Math.PI*2);ctx.stroke();}
  ctx.restore();updateHud();
  if(fishArenaPaused&&!gameOver){ctx.fillStyle='rgba(1,9,24,.76)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#ffe8a3';ctx.textAlign='center';ctx.font='bold 38px Georgia';ctx.fillText('GAME PAUSED',W/2,H/2);}
 };
 canvas.onpointerdown=e=>{e.preventDefault();const r=canvas.getBoundingClientRect();fire(Math.max(0,Math.min(W,(e.clientX-r.left)/r.width*W)),Math.max(0,Math.min(H,(e.clientY-r.top)/r.height*H)));};
 canvas.onpointermove=e=>{if(e.buttons){const r=canvas.getBoundingClientRect();fishArenaAim={x:Math.max(0,Math.min(W,(e.clientX-r.left)/r.width*W)),y:Math.max(0,Math.min(H,(e.clientY-r.top)/r.height*H))};}};
 const pause=document.getElementById('fishArenaPause');if(pause)pause.onclick=()=>{if(gameOver)return;fishArenaPaused=!fishArenaPaused;pause.textContent=fishArenaPaused?'▶ Resume':'Ⅱ Pause';};
 const upgrade=document.getElementById('fishArenaPowerBtn');if(upgrade)upgrade.onclick=()=>{fishArenaPower=fishArenaPower%3+1;updateHud();playOceanSound('fire');};
 const exit=document.getElementById('fishArenaExit');if(exit)exit.onclick=()=>{stopFishArena();render('game');};
 if(restart)restart.onclick=()=>loadFishArena();
 if(over)over.hidden=true;
 updateHud();fishArenaFrame=requestAnimationFrame(draw);
}

/* Supabase authentication */
(function(){
 const gate=document.getElementById('authGate');
 const form=document.getElementById('authForm');
 if(!gate||!form)return;
 const message=document.getElementById('authMessage');
 function showAuthGate(show){gate.hidden=!show;gate.classList.toggle('auth-hidden',!show);gate.setAttribute('aria-hidden',String(!show));}
 const submit=document.getElementById('authSubmit');
 const loginTab=document.getElementById('loginTab');
 const signupTab=document.getElementById('signupTab');
 let mode='login';
 let client=null;
 const cfg=window.MASTI_SUPABASE_CONFIG||{};
 if(window.supabase&&cfg.url&&cfg.anonKey&&!cfg.url.includes('YOUR_')&&!cfg.anonKey.includes('YOUR_')){
   client=window.supabase.createClient(cfg.url,cfg.anonKey);window.mastiSupabase=client;client.auth.onAuthStateChange(()=>{setTimeout(()=>{if(current==='me')refreshProfileCard();},0);});
 }
 function isTrustedAdmin(user){const role=String(user?.app_metadata?.role||'').toLowerCase();return ['admin','owner','super_admin'].includes(role);}
 function getAdultEligibility(user){
   const dob=String(user?.user_metadata?.dob||'');
   if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(dob))return {ok:false,reason:'Your account does not have a verified date of birth. Please contact support for an age-eligibility review.'};
   const parsed=new Date(dob+'T00:00:00');
   if(!Number.isFinite(parsed.getTime())||parsed.toISOString().slice(0,10)!==dob)return {ok:false,reason:'Your account has an invalid date of birth. Please contact support.'};
   const now=new Date(),cutoff=new Date(now.getFullYear()-18,now.getMonth(),now.getDate());
   if(parsed>cutoff)return {ok:false,reason:'Masti Masala Pro is only available to adults aged 18 and over.'};
   if(parsed>now)return {ok:false,reason:'Date of birth cannot be in the future.'};
   return {ok:true};
 }
 async function requireAdultSession(user){
   const dob=String(user?.user_metadata?.dob||'');
   // Only server-assigned Supabase app_metadata roles bypass the legacy missing-DOB prompt.
   // If a DOB is present, admins still pass the normal 18+ eligibility check.
   if(!dob&&isTrustedAdmin(user))return true;
   if(!dob){showAuthGate(true);const agePanel=document.getElementById('loginAgeCheck');if(agePanel)agePanel.hidden=false;message.textContent='One-time age check required for this existing account.';return false;}
   const eligibility=getAdultEligibility(user);
   if(eligibility.ok)return true;
   try{await client.auth.signOut();}catch(e){console.warn('Could not clear ineligible session',e);}
   showAuthGate(true);message.textContent=eligibility.reason;
   return false;
 }
 function setMode(next){
   mode=next;loginTab.classList.toggle('selected',mode==='login');signupTab.classList.toggle('selected',mode==='signup');const roleBox=document.getElementById('signupAccountType');if(roleBox){roleBox.hidden=mode!=='signup';const dobField=document.getElementById('signupDob'),genderField=document.getElementById('signupGender'),adultTerms=document.getElementById('signupAdultTerms');if(dobField){dobField.required=mode==='signup';dobField.disabled=mode!=='signup';const cutoff=new Date();cutoff.setFullYear(cutoff.getFullYear()-18);dobField.max=cutoff.toISOString().slice(0,10);}if(genderField){genderField.required=mode==='signup';genderField.disabled=mode!=='signup';}if(adultTerms){adultTerms.required=mode==='signup';adultTerms.disabled=mode!=='signup';}}
   submit.textContent=mode==='login'?'Log In':'Create Account';
   document.getElementById('authPassword').autocomplete=mode==='login'?'current-password':'new-password';
   document.getElementById('authPassword').placeholder=mode==='recovery'?'Enter your new password':'At least 6 characters';
   document.getElementById('authPassword').required=true;
   const forgot=document.getElementById('forgotPasswordLink');
   if(forgot)forgot.hidden=mode!=='login';
   loginTab.hidden=mode==='recovery';signupTab.hidden=mode==='recovery';
   message.textContent='';
 }
 loginTab.addEventListener('click',()=>setMode('login'));
 signupTab.addEventListener('click',()=>setMode('signup'));
 const forgotLink=document.getElementById('forgotPasswordLink');
 if(forgotLink)forgotLink.addEventListener('click',async()=>{
   if(!client){message.textContent='Password recovery is unavailable: backend is not configured.';return;}
   const email=document.getElementById('authEmail').value.trim();
   if(!email){message.textContent='Enter your registered email address first.';document.getElementById('authEmail').focus();return;}
   forgotLink.disabled=true;message.textContent='Sending password reset email…';
   try{
     const redirectTo=window.location.origin+window.location.pathname+'?password-recovery=1';
     const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo});
     if(error)throw error;
     message.textContent='Password reset link sent. Check your email inbox and spam folder.';
   }catch(err){message.textContent=err.message||'Could not send password reset email.';}
   finally{forgotLink.disabled=false;}
 });
 setMode('login');
 async function checkSession(){
   if(!client){showAuthGate(true);message.textContent='Backend setup is pending. Add your Supabase project URL and anon key to enable accounts.';return;}
   if(mode==='recovery'||new URLSearchParams(window.location.search).get('password-recovery')==='1'){showAuthGate(true);return;}
   try{const {data,error}=await client.auth.getSession();if(error)throw error;if(data.session){if(!await requireAdultSession(data.session.user))return;showAuthGate(false);const {data:userData}=await client.from('profiles').select('display_name').eq('id',data.session.user.id).maybeSingle();const name=userData?.display_name||data.session.user.email?.split('@')[0]||'Member';const nameNode=document.querySelector('.user-name');if(nameNode)nameNode.textContent=name; }else showAuthGate(true);}
   catch(e){showAuthGate(true);message.textContent=e.message||'Unable to check your session.';}
 }
 const ageCheckButton=document.getElementById('confirmLoginAge');
 if(ageCheckButton)ageCheckButton.addEventListener('click',async()=>{
   const dob=document.getElementById('loginDob')?.value||'';
   const eligibility=getAdultEligibility({user_metadata:{dob}});
   if(!eligibility.ok){message.textContent=eligibility.reason;return;}
   ageCheckButton.disabled=true;message.textContent='Saving your age eligibility…';
   try{
     const {data:{user},error:userError}=await client.auth.getUser();if(userError||!user)throw new Error('Please sign in again.');
     const {data,error}=await client.auth.updateUser({data:{dob}});if(error)throw error;
     if(!await requireAdultSession(data.user))return;
     document.getElementById('loginAgeCheck').hidden=true;showAuthGate(false);message.textContent='Age eligibility confirmed.';say('Welcome back!');
   }catch(err){await client.auth.signOut();showAuthGate(true);message.textContent=err.message||'Could not confirm age. Please contact support.';}
   finally{ageCheckButton.disabled=false;}
 });
 form.addEventListener('submit',async e=>{
   e.preventDefault();if(!client){message.textContent='Supabase is not configured yet. The app owner must add the project URL and anon key.';return;}
   const email=document.getElementById('authEmail').value.trim();const password=document.getElementById('authPassword').value;const dob=document.getElementById('signupDob')?.value||'';if(mode==='signup'&&!dob){message.textContent='Please select your date of birth.';return;}if(mode==='signup'){const eligibility=getAdultEligibility({user_metadata:{dob}});if(!eligibility.ok){message.textContent=eligibility.reason;return;}}if(mode==='signup'&&!document.getElementById('signupAdultTerms')?.checked){message.textContent='Please confirm that you are 18 or older and accept the Terms and Community Guidelines.';return;}if(mode==='signup'&&!document.getElementById('signupGender')?.value){message.textContent='Please select your gender to continue.';return;}
   submit.disabled=true;message.textContent=mode==='login'?'Signing in…':mode==='recovery'?'Updating password…':'Creating your account…';
   try{
     if(mode==='recovery'){
       if(password.length<6)throw new Error('Password must be at least 6 characters.');
       const {error}=await client.auth.updateUser({password});if(error)throw error;
       message.textContent='Password updated successfully. You can now continue using your new password.';
       document.getElementById('authPassword').value='';setMode('login');
       const {error:signOutError}=await client.auth.signOut();if(signOutError)console.warn(signOutError);
       showAuthGate(true);
     }else if(mode==='signup'){
       const {data,error}=await client.auth.signUp({email,password,options:{data:{account_type:'user',dob:document.getElementById('signupDob')?.value||'',gender:document.getElementById('signupGender')?.value||''}}});if(error)throw error;
       if(data.session){showAuthGate(false);message.textContent='Account created successfully.';}else{message.textContent='Account created. Check your email to confirm your address, then log in.';setMode('login');}
     }else{
       const {data,error}=await client.auth.signInWithPassword({email,password});if(error)throw error;if(!data.user?.user_metadata?.dob&&!isTrustedAdmin(data.user)){document.getElementById('loginAgeCheck').hidden=false;message.textContent='One-time age check required for this existing account.';return;}if(!await requireAdultSession(data.user))return;showAuthGate(false);const nameNode=document.querySelector('.user-name');if(nameNode)nameNode.textContent=email.split('@')[0];say('Welcome back!');
     }
   }catch(err){message.textContent=err.message||'Authentication failed. Please try again.';}
   finally{submit.disabled=false;}
 });
 if(client){client.auth.onAuthStateChange((event,session)=>{
   if(event==='SIGNED_OUT')showAuthGate(true);
   if(event==='SIGNED_IN'&&session){requireAdultSession(session.user);}
   if(event==='PASSWORD_RECOVERY'){showAuthGate(true);setMode('recovery');message.textContent='Choose a new password for your account.';}
 });}
 if(new URLSearchParams(window.location.search).get('password-recovery')==='1'){
   showAuthGate(true);setMode('recovery');message.textContent='Open the password reset link from your email to continue.';
 }
 setMode(mode);
 checkSession();
 window.mastiSignOut=async()=>{if(client){const {error}=await client.auth.signOut();if(error)say(error.message);else say('You have signed out.');}};
})();

/* Profile editor and avatar storage */


async function loadCloseFriendProfile(profileId){
 const node=document.getElementById('creatorFriendSlots');if(!node)return;
 const c=window.mastiSupabase;
 try{
  const [{data:result,error},{data:{user}}]=await Promise.all([
   c.rpc('get_close_friend_data',{p_profile_user_id:profileId}),
   c.auth.getUser()
  ]);
  if(error)throw error;
  const pricing=Array.isArray(result?.pricing)?result.pricing:[];
  const slots=Array.isArray(result?.slots)?result.slots:[];
  const labels={soulmate:'Soulmate ❤️',bestie:'Bestie 🫂',couple:'Couple 💑'};
  const fmt=n=>Number(n||0).toLocaleString('en-IN');
  const rows=['soulmate','bestie','couple'].map(type=>{
   const price=pricing.find(x=>x.relationship_type===type)?.price_gems||0;
   const slot=slots.find(x=>x.relationship_type===type);
   if(!slot)return '<div class="close-friend-row"><div><b>'+labels[type]+'</b><small>Available · '+fmt(price)+' Gems</small></div><button type="button" data-closefriend-invite="'+type+'" data-profile-id="'+profileId+'">Invite</button></div>';
   if(slot.status==='accepted')return '<div class="close-friend-row occupied"><div><b>'+labels[type]+'</b><small>Active with '+escapeLiveText(slot.sender_name||'Member')+'</small></div><span>Active ✓</span></div>';
   if(slot.sender_user_id===user?.id)return '<div class="close-friend-row pending"><div><b>'+labels[type]+'</b><small>Invitation sent · expires '+new Date(slot.expires_at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})+'</small></div><span>Pending</span></div>';
   if(profileId===user?.id)return '<div class="close-friend-row incoming"><div><b>'+labels[type]+'</b><small>From '+escapeLiveText(slot.sender_name||'Member')+' · '+fmt(slot.price_gems||price)+' Gems</small></div><span><button type="button" data-closefriend-respond="accept" data-invitation-id="'+slot.invitation_id+'">Accept</button><button type="button" data-closefriend-respond="reject" data-invitation-id="'+slot.invitation_id+'">Reject</button></span></div>';
   return '<div class="close-friend-row pending"><div><b>'+labels[type]+'</b><small>Invitation pending</small></div><span>Pending</span></div>';
  }).join('');
  node.innerHTML='<b>Close Friends · 3 relationship slots</b>'+rows+'<small class="close-friend-note">Unaccepted invitations expire after 48 hours. Gems are refunded automatically if declined or expired.</small>';
 }catch(e){node.innerHTML='<b>Close Friends</b><p>Relationship slots are temporarily unavailable.</p>';console.warn('Close Friends:',e);}
}
async function createCloseFriendInvite(type,profileId,button){
 const c=window.mastiSupabase;if(!c)return;
 const labels={soulmate:'Soulmate',bestie:'Bestie',couple:'Couple'};
 if(!confirm('Send '+labels[type]+' invitation? Gems will be deducted and refunded if declined or not accepted within 48 hours.'))return;
 button.disabled=true;
 try{
  const {data,error}=await c.rpc('create_close_friend_invitation',{p_profile_user_id:profileId,p_relationship_type:type});
  if(error)throw error;
  say(labels[type]+' invitation sent. 48-hour timer started.');
  await loadCloseFriendProfile(profileId);await refreshProfileCard();
 }catch(e){say(e.message||'Could not send invitation.');button.disabled=false;}
}
async function respondCloseFriendInvite(id,accept,button){
 const c=window.mastiSupabase;if(!c)return;button.disabled=true;
 try{
  const {data,error}=await c.rpc('respond_close_friend_invitation',{p_invitation_id:id,p_accept:accept});
  if(error)throw error;
  say(accept?'Invitation accepted!':'Invitation declined. Gems refunded to sender.');
  if(activeCreator?.id)await loadCloseFriendProfile(activeCreator.id);
 }catch(e){say(e.message||'Could not update invitation.');button.disabled=false;}
}
async function loadPublicProfileGiftHighlights(profileId){
 const node=document.getElementById('creatorGiftHighlights');if(!node)return;
 try{
  const {data,error}=await window.mastiSupabase.rpc('get_profile_gift_highlights',{p_profile_user_id:profileId});
  if(error)throw error;
  const result=data||{},items=Array.isArray(result.top_idols)?result.top_idols:[];
  const total=Number(result.total_gems||0).toLocaleString('en-IN');
  node.innerHTML='<b>🎁 Gifts & Top Idols</b><div class="creator-gift-total">'+(result.profile_gender==='female'?'Gems received':'Gems sent')+' <strong>💎 '+total+'</strong></div><div class="creator-top-idols-title">Top Idols</div>'+(items.length?items.map((x,i)=>'<div class="creator-top-idol"><span class="creator-idol-rank">#'+(i+1)+'</span><span class="creator-idol-name">'+escapeLiveText(x.display_name||'Member')+'<small>ID '+String(x.user_number||'').padStart(6,'0')+'</small></span><strong>💎 '+Number(x.gems||0).toLocaleString('en-IN')+'</strong></div>').join(''):'<p>No gift activity yet. Be the first to send a gift!</p>');
 }catch(e){node.innerHTML='<b>🎁 Gifts & Top Idols</b><p>Gift highlights are temporarily unavailable.</p>';console.warn('Profile gift highlights:',e);}
}
async function loadProfileEditor(){const form=document.getElementById('profileForm');if(!form)return;const msg=document.getElementById('profileSaveMessage');const client=window.mastiSupabase;if(!client){msg.textContent='Supabase client is unavailable.';return;}const {data:{user}}=await client.auth.getUser();if(!user){msg.textContent='Please log in first.';return;}const {data,error}=await client.from('profiles').select('display_name,region,spoken_languages,avatar_url,user_number,bio,avatar_frame').eq('id',user.id).maybeSingle();if(error){msg.textContent=error.message;return;}document.getElementById('profileName').value=data?.display_name||user.email?.split('@')[0]||'';document.getElementById('profileRegion').value=data?.region||'';document.getElementById('profileLanguages').value=(data?.spoken_languages||[]).join(', ');document.getElementById('profileBio').value=data?.bio||'';const bioInput=document.getElementById('profileBio'),bioCount=document.getElementById('profileBioCount');if(bioInput&&bioCount)bioCount.textContent=String(bioInput.value.length);document.getElementById('profileFrame').value=data?.avatar_frame||'none';document.getElementById('profileFramePreview').className='profile-frame-preview frame-'+(data?.avatar_frame||'none');const idNode=document.getElementById('profileNumericId');if(idNode)idNode.textContent=String(data?.user_number||'').padStart(6,'0');if(data?.avatar_url){const {data:publicData}=client.storage.from('avatars').getPublicUrl(data.avatar_url);showProfilePhoto(publicData.publicUrl);}await loadProfilePhotoGallery(user.id);}
function showProfilePhoto(url){const p=document.getElementById('profilePhotoPreview');if(p)p.innerHTML='<img src="'+url+'" alt="Profile photo preview">';}
async function loadPublicProfileGallery(userId,targetId){const grid=document.getElementById(targetId);if(!grid)return;const c=window.mastiSupabase;const {data:rows,error}=await c.from('profile_photos').select('photo_path,position').eq('user_id',userId).order('position');if(error){grid.textContent='Photos unavailable.';return;}grid.innerHTML=(rows||[]).map(row=>{const url=c.storage.from('avatars').getPublicUrl(row.photo_path).data.publicUrl;const video=/\.(mp4|webm|mov)$/i.test(row.photo_path);return '<div class="profile-photo-gallery-item">'+(video?'<video src="'+escapeHostText(url)+'" controls playsinline preload="metadata"></video>':'<img src="'+escapeHostText(url)+'" alt="Member photo" loading="lazy">')+'</div>';}).join('')||'<small class="owner-muted">No additional photos yet.</small>';}
async function loadProfilePhotoGallery(userId){const grid=document.getElementById('profileGalleryGrid');if(!grid)return;const c=window.mastiSupabase;const {data:rows,error}=await c.from('profile_photos').select('id,photo_path,position').eq('user_id',userId).order('position');if(error){grid.textContent='Gallery unavailable: '+error.message;return;}grid.innerHTML=(rows||[]).map(row=>{const url=c.storage.from('avatars').getPublicUrl(row.photo_path).data.publicUrl;const video=/\.(mp4|webm|mov)$/i.test(row.photo_path);return '<div class="profile-photo-gallery-item">'+(video?'<video src="'+escapeHostText(url)+'" controls playsinline preload="metadata"></video>':'<img src="'+escapeHostText(url)+'" alt="Profile gallery photo '+row.position+'">')+'<button type="button" data-delete-profile-photo="'+row.id+'" aria-label="Delete media">×</button></div>';}).join('')||'<small class="owner-muted">No additional photos uploaded yet.</small>';}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-delete-profile-photo]');if(!b)return;const c=window.mastiSupabase,{data:{user}}=await c.auth.getUser();if(!user)return;const id=b.dataset.deleteProfilePhoto;const {data:row,error}=await c.from('profile_photos').select('photo_path').eq('id',id).eq('user_id',user.id).maybeSingle();if(error||!row){say('Could not find that photo.');return;}const {error:delError}=await c.from('profile_photos').delete().eq('id',id).eq('user_id',user.id);if(delError){say('Could not delete photo: '+delError.message);return;}await c.storage.from('avatars').remove([row.photo_path]);await loadProfilePhotoGallery(user.id);say('Gallery photo deleted.');});
function previewProfilePhoto(file){if(!file)return;if(!['image/jpeg','image/png','image/webp'].includes(file.type)){say('Choose a JPG, PNG or WebP image.');return;}if(file.size>50*1024*1024){say('Main profile photo must be 50 MB or smaller.');return;}showProfilePhoto(URL.createObjectURL(file));}
async function saveProfile(){
 const msg=document.getElementById('profileSaveMessage');
 const btn=document.querySelector('#profileForm button[type="submit"]');
 if(!msg||!btn)return;
 const client=window.mastiSupabase;
 if(!client){msg.textContent='Supabase is unavailable.';return;}
 btn.disabled=true;msg.textContent='Saving profile…';
 try{
  const {data:{user},error:userError}=await client.auth.getUser();
  if(userError||!user)throw userError||new Error('Please log in again.');
  const display_name=document.getElementById('profileName').value.trim();
  const region=document.getElementById('profileRegion').value.trim();
  const bio=document.getElementById('profileBio').value.trim().slice(0,300);
  const avatar_frame=document.getElementById('profileFrame').value;
  if(!['none','gold','diamond','royal','neon','floral','vip','svip'].includes(avatar_frame))throw new Error('Choose a valid avatar frame.');
  const spoken_languages=[...new Set(document.getElementById('profileLanguages').value.split(',').map(x=>x.trim()).filter(Boolean).map(x=>x.slice(0,30)))].slice(0,8);
  if(!display_name)throw new Error('Display name is required.');
  const galleryInput=document.getElementById('profileGalleryInput'),files=Array.from(galleryInput?.files||[]);
  const file=document.getElementById('profilePhoto').files?.[0];
  if(file&&(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>50*1024*1024))throw new Error('Choose JPG, PNG or WebP up to 50 MB for the main profile photo.');
  for(const image of files)if(!['image/jpeg','image/png','image/webp','video/mp4','video/webm','video/quicktime'].includes(image.type)||image.size>50*1024*1024)throw new Error('Each gallery file must be JPG, PNG, WebP, MP4, WebM or MOV up to 50 MB.');
  const [{data:old,error:oldError},{data:existing,error:existingError}]=await Promise.all([
   client.from('profiles').select('avatar_url').eq('id',user.id).maybeSingle(),
   client.from('profile_photos').select('id,position').eq('user_id',user.id).order('position')
  ]);
  if(oldError)throw oldError;if(existingError)throw existingError;
  const currentAvatar=old?.avatar_url||null;
  if((existing||[]).length+((currentAvatar||file)?1:0)+files.length>8)throw new Error('Your profile supports 8 photos total, including the main profile photo. Remove a gallery photo before adding another.');
  let avatar_url=currentAvatar;
  if(file){
   const ext=file.type==='image/png'?'png':file.type==='image/webp'?'webp':'jpg',path=user.id+'/'+crypto.randomUUID()+'.'+ext;
   const {error:uploadError}=await client.storage.from('avatars').upload(path,file,{contentType:file.type,upsert:false});
   if(uploadError)throw uploadError;avatar_url=path;
  }
  const {error}=await client.from('profiles').upsert({id:user.id,display_name,region,spoken_languages,bio,avatar_frame,avatar_url,updated_at:new Date().toISOString()});
  if(error)throw error;
  const used=new Set((existing||[]).map(x=>x.position));
  for(const image of files){
   let position=1;while(used.has(position))position++;
   const ext=image.type==='image/png'?'png':image.type==='image/webp'?'webp':'jpg',path=user.id+'/gallery/'+crypto.randomUUID()+'.'+ext;
   const {error:upErr}=await client.storage.from('avatars').upload(path,image,{contentType:image.type,upsert:false});
   if(upErr)throw upErr;
   const {error:rowErr}=await client.from('profile_photos').insert({user_id:user.id,photo_path:path,position});
   if(rowErr){await client.storage.from('avatars').remove([path]);throw rowErr;}
   used.add(position);
  }
  msg.textContent='Profile saved successfully.';say('Profile updated!');render('me');
 }catch(err){msg.textContent=err.message||'Could not save profile.';}
 finally{btn.disabled=false;}
}
async function refreshProfileCard(){const client=window.mastiSupabase;if(!client)return;const {data:{user}}=await client.auth.getUser();if(!user)return;const {data:membership}=await client.rpc('get_my_membership');const memberBadge=document.getElementById('profileMembershipBadge');if(memberBadge){const activeTier=Number(membership?.tier||0);memberBadge.hidden=activeTier===0;memberBadge.textContent=activeTier===2?'♛ SVIP':'👑 VIP';memberBadge.className='membership-profile-badge '+(activeTier===2?'svip':'vip');memberBadge.title=membership?.expires_at?'Active until '+new Date(membership.expires_at).toLocaleDateString('en-IN'):'';}const membershipShortcut=document.querySelector('.video-me-monthly small');if(membershipShortcut)membershipShortcut.textContent=Number(membership?.tier||0)>0?(membership.name+' active · until '+new Date(membership.expires_at).toLocaleDateString('en-IN')):'Explore available membership details';const femaleHost=user.user_metadata?.gender==='female',isAdmin=['admin','owner'].includes(user.app_metadata?.role);document.querySelectorAll('.settings [data-action="hostapply"]').forEach(node=>{node.hidden=!femaleHost||isAdmin;});document.querySelectorAll('.settings [data-action="hoststudio"]').forEach(node=>{node.hidden=!(femaleHost||isAdmin);});const {data:hostAccess}=await client.from('host_applications').select('application_status,verification_status,gender').eq('user_id',user.id).maybeSingle();const approvedFemaleHost=femaleHost&&hostAccess?.gender==='female'&&hostAccess?.application_status==='approved'&&hostAccess?.verification_status==='verified';const ownerAccount=['admin','owner'].includes(user.app_metadata?.role);const earningsShortcut=document.getElementById('myEarningsShortcut');if(earningsShortcut)earningsShortcut.hidden=!(ownerAccount||approvedFemaleHost);const {data}=await client.from('profiles').select('display_name,avatar_url,region,account_type,level,is_owner,user_number,avatar_frame').eq('id',user.id).maybeSingle();if(data){const name=document.querySelector('.user-name');if(name)name.textContent=data.display_name||user.user_metadata?.full_name||'Member';const uid=document.getElementById('profileUid');if(uid)uid.textContent=data.user_number?String(data.user_number).padStart(6,'0'):'Pending ID';const ageTag=document.getElementById('profileAgeTag');if(ageTag){const dob=user.user_metadata?.date_of_birth||user.user_metadata?.dob;let age=null;if(dob){const born=new Date(dob);if(!Number.isNaN(born.getTime())){age=new Date().getFullYear()-born.getFullYear();const now=new Date();if(now.getMonth()<born.getMonth()||(now.getMonth()===born.getMonth()&&now.getDate()<born.getDate()))age--;}}ageTag.textContent=(data.is_owner||['admin','owner'].includes(user.app_metadata?.role))?'👑 Owner':(age&&age>0?'Age '+age:(user.user_metadata?.gender||'Member').replace(/^./,x=>x.toUpperCase()));}const roleLabel=document.getElementById('accountTypeLabel');if(roleLabel)roleLabel.textContent=data.account_type==='host'?'Host account · Live after verification and approval':'User account · watch, follow and call';const levelTag=document.getElementById('profileLevelTag');if(levelTag)levelTag.textContent='✦ LV'+(data.is_owner?15:Number(data.level||1));const gemNode=document.getElementById('profileGemBalance');if(gemNode){if(data.is_owner)gemNode.textContent='∞';else{const {data:wallet}=await client.from('gem_wallets').select('balance_gems').eq('user_id',user.id).maybeSingle();gemNode.textContent=Number(wallet?.balance_gems||0).toLocaleString('en-IN');}}const [{data:callBeans},{data:liveBeans},{data:partyBeans}]=await Promise.all([client.from('host_earnings_ledger').select('host_gems').eq('host_user_id',user.id),client.from('host_gift_earnings_ledger').select('host_gems').eq('host_user_id',user.id),client.from('party_room_gift_earnings_ledger').select('host_gems').eq('host_user_id',user.id)]);const beanTotal=[...(callBeans||[]),...(liveBeans||[]),...(partyBeans||[])].reduce((sum,row)=>sum+Number(row.host_gems||0),0);const beanBalance=document.getElementById('profileBeanBalance');if(beanBalance)beanBalance.textContent=beanTotal.toLocaleString('en-IN');const beanStatus=document.getElementById('profileBeanStatus');if(beanStatus)beanStatus.textContent=approvedFemaleHost?'Approved host · lifetime earned Beans':'Host earnings unlock after host approval';const beansWallet=document.querySelector('.video-me-wallet.beans strong');if(beansWallet)beansWallet.textContent=beanTotal.toLocaleString('en-IN');const counts=await client.rpc('get_profile_like_counts',{p_profile_id:user.id});if(!counts.error&&counts.data?.[0]){const likes=document.getElementById('profileLikesCount'),likeMe=document.getElementById('profileLikeMeCount');if(likes)likes.textContent=Number(counts.data[0].likes||0).toLocaleString('en-IN');if(likeMe)likeMe.textContent=Number(counts.data[0].like_me||0).toLocaleString('en-IN');}const avatar=document.getElementById('profileAvatar');if(avatar){avatar.className='avatar video-me-avatar frame-'+(data.avatar_frame||'none');if(data.avatar_url){const {data:url}=client.storage.from('avatars').getPublicUrl(data.avatar_url);avatar.innerHTML='<img src="'+url.publicUrl+'" alt="Profile photo">';}}await loadPublicProfileGallery(user.id,'profilePublicGallery');const region=document.getElementById('profileRegionTag');if(region)region.textContent='◉ '+(data.region||'Region not set');}if(user.app_metadata?.role==='admin'||user.app_metadata?.role==='owner'||data.is_owner){const settings=document.querySelector('.video-me-menu');if(settings&&!settings.querySelector('[data-action="admin"]'))settings.insertAdjacentHTML('afterbegin','<button data-action="admin"><span>🛡️</span><b>Admin Panel</b><i>›</i></button>');}}

async function loadHostApplication(){const msg=document.getElementById('hostApplicationStatus');const form=document.getElementById('hostApplicationForm');if(!msg||!form)return;const client=window.mastiSupabase;if(!client){msg.textContent='Please log in to apply.';form.hidden=true;return;}const {data:{user},error:userError}=await client.auth.getUser();if(userError||!user){msg.textContent='Please log in to apply.';form.hidden=true;return;}if(user.user_metadata?.gender!=='female'){msg.textContent='Become a Host is available only to female accounts.';form.hidden=true;return;}const emailInput=document.getElementById('hostContactEmail');if(emailInput&&!emailInput.value)emailInput.value=user.email||'';const {data,error}=await client.from('host_applications').select('application_status,verification_status,display_name,contact_email,contact_phone,submitted_at').eq('user_id',user.id).maybeSingle();if(error){msg.textContent='Could not load your application: '+error.message;return;}if(data){form.hidden=true;const missingContact=!data.contact_email||!data.contact_phone;msg.innerHTML='<strong>Application already submitted</strong><p>Host name: '+escapeHostText(data.display_name||'Not set')+'</p><p>Contact email: '+escapeHostText(data.contact_email||'Not provided')+'</p><p>Phone: '+escapeHostText(data.contact_phone||'Not provided')+'</p><p>Application status: <b>'+escapeHostText(data.application_status)+'</b></p><p>Verification status: <b>'+escapeHostText(data.verification_status)+'</b></p>'+(missingContact&&data.application_status==='pending'?'<div id="hostContactUpdateForm" class="profile-form"><h3>Complete your contact details</h3><p>Your earlier application was submitted without email/phone. Add both details below.</p><label for="hostUpdateEmail">Email address</label><input id="hostUpdateEmail" type="email" maxlength="254" required value="'+escapeHostText(data.contact_email||user.email||'')+'" placeholder="you@example.com"><label for="hostUpdatePhone">Phone number</label><input id="hostUpdatePhone" type="tel" maxlength="20" required pattern="[+]?[0-9 ()-]{10,20}" value="'+escapeHostText(data.contact_phone||'')+'" placeholder="+91 98765 43210"><button class="pill-btn host-submit" type="button" data-host-contact-save>Save Contact Details</button></div>':'')+'<p>We will enable hosting only after verification and admin approval.</p>';}} 
function escapeHostText(value){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}

async function submitHostApplication(){const msg=document.getElementById('hostApplicationMessage');const form=document.getElementById('hostApplicationForm');const client=window.mastiSupabase;if(!client||!msg||!form)return;const name=document.getElementById('hostDisplayName').value.trim();const email=document.getElementById('hostContactEmail').value.trim().toLowerCase();const phone=document.getElementById('hostContactPhone').value.trim();if(!name||!email||!phone||!document.getElementById('hostContactEmail').checkValidity()||!document.getElementById('hostContactPhone').checkValidity()||!document.getElementById('hostAgeConfirm').checked||!document.getElementById('hostRulesConfirm').checked){msg.textContent='Enter a valid email, phone number and host name, then confirm age and hosting rules.';return;}const {data:{user},error:userError}=await client.auth.getUser();if(userError||!user){msg.textContent='Please log in again.';return;}if(user.user_metadata?.gender!=='female'){msg.textContent='Only female accounts can apply to become a host.';return;}const {error}=await client.from('host_applications').insert({user_id:user.id,display_name:name,contact_email:email,contact_phone:phone,gender:'female',age_attested_18_plus:true});if(error){msg.textContent=error.code==='23505'?'You have already applied.':'Could not submit: '+error.message;return;}form.hidden=true;msg.textContent='Application submitted: pending. Age/identity verification and admin approval are still required. Hosting is not enabled yet.';}

let privateCallTimerInterval=null;function startPrivateCallTimer(acceptedAt,role){const node=document.getElementById(role==='host'?'hostPrivateCallTimer':'callerPrivateCallTimer');if(!node)return;clearInterval(privateCallTimerInterval);const start=Date.parse(acceptedAt||'');if(!Number.isFinite(start)){node.textContent='Timer syncing…';return;}const tick=()=>{const seconds=Math.max(0,Math.floor((Date.now()-start)/1000)),h=Math.floor(seconds/3600),m=Math.floor((seconds%3600)/60),s=seconds%60;node.textContent=(h?String(h).padStart(2,'0')+':':'')+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');};tick();privateCallTimerInterval=setInterval(tick,1000);}function stopPrivateCallTimer(){clearInterval(privateCallTimerInterval);privateCallTimerInterval=null;['hostPrivateCallTimer','callerPrivateCallTimer'].forEach(id=>{const n=document.getElementById(id);if(n)n.textContent='00:00';});}
let viewerCallWatchTimer=null,hostPublicRoom=null,hostPrivateRoom=null,hostActiveLiveId=null,hostActiveCallId=null,hostPollTimer=null,hostCallWatchTimer=null;
async function getLiveKit(){if(!window.__mastiLiveKit)window.__mastiLiveKit=import('https://cdn.jsdelivr.net/npm/livekit-client@2.15.6/+esm');return await window.__mastiLiveKit;}
async function callLiveApi(payload){const client=window.mastiSupabase;const {data:{session},error}=await client.auth.getSession();if(error||!session?.access_token)throw new Error('Please log in again.');const response=await fetch('https://yajmnwjlqxwufgjjsike.supabase.co/functions/v1/live-call-token',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+session.access_token,'apikey':(client.supabaseKey||'')},body:JSON.stringify(payload)});const data=await response.json();if(!response.ok)throw new Error(data.error||'Live service error');return data;}
function attachLiveKitVideo(room,videoId){const localVideo=document.getElementById(videoId);room.on('trackSubscribed',(track)=>{if(track.kind!=='video')return;const target=videoId==='privateLocalVideo'?document.getElementById('privateRemoteVideo'):localVideo;if(target){track.attach(target);target.autoplay=true;target.playsInline=true;target.style.width='100%';target.style.height='100%';target.style.objectFit='cover';target.style.objectPosition='center center';target.play?.().catch(()=>{});}});room.on('trackUnsubscribed',(track)=>track.detach());room.on('disconnected',()=>{if(localVideo){localVideo.pause?.();localVideo.srcObject=null;}});}
let hostLiveEffectFilter='none',hostLiveEffectSticker='',hostLiveEffectsTrack=null,hostLiveEffectsCamera=null,hostLiveEffectsCanvas=null,hostLiveEffectsFrame=0,hostLiveEffectsRoom=null,hostLiveEffectsSource=null;
const MASTI_FACE_AUTOZOOM=false; /* face-tracking crop was a digital zoom; keep disabled for natural framing */
let hostFaceDetectorPromise=null,hostFaceDetection=null,hostFaceLastRun=0,hostFaceBusy=false,hostFaceTarget=null,hostFaceSmooth=null;
function loadHostFaceDetector(){
 if(hostFaceDetectorPromise)return hostFaceDetectorPromise;
 hostFaceDetectorPromise=new Promise((resolve,reject)=>{
  if(window.FaceDetection){resolve(window.FaceDetection);return;}
  const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/@mediapipe/face_detection/face_detection.js';script.async=true;
  script.onload=()=>window.FaceDetection?resolve(window.FaceDetection):reject(new Error('Face detector library did not load.'));
  script.onerror=()=>reject(new Error('Face detector library could not load.'));
  document.head.appendChild(script);
 }).then(async FaceDetection=>{
  const detector=new FaceDetection({locateFile:file=>'https://cdn.jsdelivr.net/npm/@mediapipe/face_detection/'+file});
  detector.setOptions({model:'short',minDetectionConfidence:.55});
  detector.onResults(results=>{
   const box=results.detections?.[0]?.boundingBox;
   if(box)hostFaceTarget={x:box.xCenter,y:box.yCenter,w:box.width,h:box.height,at:performance.now()};
   else if(hostFaceTarget&&performance.now()-hostFaceTarget.at>900)hostFaceTarget=null;
  });
  await detector.initialize();hostFaceDetection=detector;return detector;
 });
 return hostFaceDetectorPromise;
}
function hostFaceCrop(source,canvas,ctx){
 const sw=source.videoWidth||source.width,sh=source.videoHeight||source.height;if(!sw||!sh)return;
 const aspect=canvas.width/canvas.height;let maxW=sw,maxH=sw/aspect;if(maxH>sh){maxH=sh;maxW=sh*aspect;}
 let cx=.5,cy=.5,cw=maxW,ch=maxH;const face=MASTI_FACE_AUTOZOOM?hostFaceTarget:null;
 if(face&&performance.now()-face.at<1300){
  cw=Math.min(maxW,Math.max(face.w*sw*2.65,sw*.34));ch=Math.min(maxH,Math.max(face.h*sh*2.55,sh*.42));
  if(cw/ch>aspect)cw=ch*aspect;else ch=cw/aspect;
  cx=face.x;cy=face.y+face.h*.10;
 }
 if(!hostFaceSmooth)hostFaceSmooth={x:cx,y:cy,w:cw,h:ch};
 else{const k=.18;hostFaceSmooth.x+=(cx-hostFaceSmooth.x)*k;hostFaceSmooth.y+=(cy-hostFaceSmooth.y)*k;hostFaceSmooth.w+=(cw-hostFaceSmooth.w)*k;hostFaceSmooth.h+=(ch-hostFaceSmooth.h)*k;}
 const w=Math.min(sw,hostFaceSmooth.w),h=Math.min(sh,hostFaceSmooth.h);
 const x=Math.max(0,Math.min(sw-w,hostFaceSmooth.x*sw-w/2)),y=Math.max(0,Math.min(sh-h,hostFaceSmooth.y*sh-h/2));
 ctx.drawImage(source,x,y,w,h,0,0,canvas.width,canvas.height);
}

const HOST_LIVE_EFFECTS={none:'none',beauty:'brightness(1.06) contrast(.96) saturate(1.1)',bright:'brightness(1.22) contrast(1.06) saturate(1.16)',glam:'brightness(1.12) contrast(1.12) saturate(1.3)',warm:'sepia(.2) saturate(1.22) brightness(1.08)',cool:'saturate(.9) hue-rotate(18deg) brightness(1.06)',rosy:'saturate(1.3) hue-rotate(-14deg) brightness(1.1)',vintage:'sepia(.42) contrast(.9) saturate(.78)',mono:'grayscale(1) contrast(1.12)',soft:'brightness(1.12) contrast(.9) saturate(1.12)',cinema:'contrast(1.2) saturate(.82) brightness(.94)',sunset:'sepia(.28) hue-rotate(-12deg) saturate(1.5) brightness(1.05)',mint:'hue-rotate(42deg) saturate(.9) brightness(1.08)',dream:'saturate(1.35) brightness(1.12) contrast(.88)',dramatic:'contrast(1.35) saturate(1.1) brightness(.9)',neon:'saturate(1.8) hue-rotate(24deg) contrast(1.15)'};
function setHostLiveEffectFilter(name){hostLiveEffectFilter=HOST_LIVE_EFFECTS[name]||'none';document.querySelectorAll('[data-host-filter]').forEach(x=>x.classList.toggle('selected',x.dataset.hostFilter===name));}
function setHostLiveEffectSticker(value){hostLiveEffectSticker=value==='none'?'':String(value||'');document.querySelectorAll('[data-host-sticker]').forEach(x=>x.classList.toggle('selected',(x.dataset.hostSticker||'')===(value||'none')));}
function stopHostLiveEffects(){if(hostLiveEffectsFrame)cancelAnimationFrame(hostLiveEffectsFrame);hostLiveEffectsFrame=0;if(hostLiveEffectsTrack){hostLiveEffectsTrack.stop();hostLiveEffectsTrack=null;}if(hostLiveEffectsCamera){hostLiveEffectsCamera.stop();hostLiveEffectsCamera=null;}if(hostLiveEffectsSource){hostLiveEffectsSource.pause();hostLiveEffectsSource.srcObject=null;hostLiveEffectsSource.remove();hostLiveEffectsSource=null;}if(hostLiveEffectsCanvas){hostLiveEffectsCanvas.width=1;hostLiveEffectsCanvas.height=1;hostLiveEffectsCanvas=null;}hostLiveEffectsRoom=null;}
function startHostLiveEffects(camera,localVideo,room,LK,options={}){
 const source=document.createElement('video');source.muted=true;source.autoplay=true;source.playsInline=true;source.setAttribute('playsinline','');source.srcObject=new MediaStream([camera.mediaStreamTrack]);source.style.position='fixed';source.style.left='-10000px';source.style.width='1px';source.style.height='1px';document.body.appendChild(source);
 const canvas=document.createElement('canvas');canvas.width=720;canvas.height=960;const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw new Error('Live effects canvas is unavailable in this browser.');
 hostLiveEffectsCanvas=canvas;hostLiveEffectsCamera=camera;hostLiveEffectsRoom=room;hostLiveEffectsSource=source;
 hostFaceTarget=null;hostFaceSmooth=null;hostFaceLastRun=0;hostFaceBusy=false;
 if(MASTI_FACE_AUTOZOOM)loadHostFaceDetector().catch(e=>console.warn('Face tracking unavailable; using centered framing:',e));
 const draw=()=>{if(hostLiveEffectsCanvas!==canvas)return;try{if(source.readyState>=2){
  const now=performance.now();
  if(hostFaceDetection&&!hostFaceBusy&&now-hostFaceLastRun>110){hostFaceBusy=true;hostFaceLastRun=now;hostFaceDetection.send({image:source}).catch(e=>console.warn('Face detection frame skipped',e)).finally(()=>{hostFaceBusy=false;});}
  const srcW=source.videoWidth,srcH=source.videoHeight;if(srcW&&srcH){const tw=Math.floor(Math.min(720,srcW)/2)*2,th=Math.round(tw*srcH/srcW/2)*2;if(canvas.width!==tw||canvas.height!==th){canvas.width=tw;canvas.height=th;}}
  ctx.save();ctx.filter=options.faceTrackingOnly?'none':hostLiveEffectFilter;hostFaceCrop(source,canvas,ctx);ctx.restore();ctx.filter='none';
  if(!options.faceTrackingOnly&&hostLiveEffectSticker){ctx.save();ctx.font='64px system-ui, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=8;ctx.fillText(hostLiveEffectSticker,canvas.width/2,canvas.height*.18);ctx.restore();}
 }}catch(e){console.warn('Live effect frame skipped',e);}hostLiveEffectsFrame=requestAnimationFrame(draw);};
 source.play().then(()=>{if(hostLiveEffectsCanvas===canvas)draw();}).catch(e=>console.warn('Live effects source preview could not start',e));
 const processed=canvas.captureStream(24),track=processed.getVideoTracks()[0];if(!track)throw new Error('Processed video track could not be created.');
 hostLiveEffectsTrack=track;localVideo.srcObject=processed;localVideo.muted=true;localVideo.play?.().catch(()=>{});
 return track;
}
async function requestWebMediaPermissions({audio=true,video=true}={}){
 if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)throw new Error('Camera and microphone are unavailable in this app context. Update the app and allow permissions in Android Settings.');
 let stream=null;
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:!!audio,video:!!video});
  return true;
 }catch(error){
  const name=String(error?.name||'');
  if(name==='NotAllowedError'||name==='PermissionDeniedError'||name==='SecurityError')
   throw new Error('Camera/Microphone permission denied. Android Settings → Apps → Masti Masala Pro → Permissions → allow Camera and Microphone, then reopen the call.');
  if(name==='NotFoundError'||name==='DevicesNotFoundError')
   throw new Error('Camera or microphone was not found on this device.');
  throw new Error('Unable to access camera/microphone: '+(error?.message||name||'Unknown media error'));
 }finally{
  stream?.getTracks().forEach(track=>{try{track.stop();}catch(_){}});
 }
}
async function connectHostRoom(data,videoId,options={}){const LK=await getLiveKit();const room=new LK.Room({adaptiveStream:true,dynacast:true});attachLiveKitVideo(room,videoId);const localVideo=document.getElementById(videoId);if(!localVideo)throw new Error('Camera preview element is missing.');localVideo.muted=true;localVideo.autoplay=true;localVideo.playsInline=true;localVideo.setAttribute('playsinline','');localVideo.style.position='absolute';localVideo.style.inset='0';localVideo.style.width='100%';localVideo.style.height='100%';localVideo.style.objectFit='cover';localVideo.style.objectPosition='center center';localVideo.style.transform='scaleX(-1)';let camera,mic,processedTrack;try{await requestWebMediaPermissions({audio:true,video:true});camera=await mastiOpenFramedCamera(LK);if(options.liveEffects||options.faceTracking){processedTrack=startHostLiveEffects(camera,localVideo,room,LK,{faceTrackingOnly:!!options.faceTracking&&!options.liveEffects});await room.connect(data.livekit_url,data.participant_token);await room.localParticipant.publishTrack(processedTrack,{source:LK.Track.Source.Camera,name:'camera-effects'});}else{camera.attach(localVideo);await localVideo.play().catch(()=>{});await room.connect(data.livekit_url,data.participant_token);await room.localParticipant.publishTrack(camera,{source:LK.Track.Source.Camera});}try{mic=await LK.createLocalAudioTrack({echoCancellation:true,noiseSuppression:true,autoGainControl:true});}catch(e){console.warn('Microphone unavailable',e);}if(mic)await room.localParticipant.publishTrack(mic,{source:LK.Track.Source.Microphone});room.on('disconnected',()=>{if((options.liveEffects||options.faceTracking)&&hostLiveEffectsRoom===room)stopHostLiveEffects();});return room;}catch(e){if(processedTrack)stopHostLiveEffects();if(camera)await camera.stop();if(mic)await mic.stop();await room.disconnect().catch(()=>{});localVideo.pause?.();localVideo.srcObject=null;throw e;}}
async function pollHostIncoming(){if(hostActiveCallId)return;try{const data=await callLiveApi({action:'incoming_calls'});const panel=document.getElementById('incomingCallPanel'),list=document.getElementById('incomingCallList');if(!panel||!list)return;const calls=data.calls||[];panel.hidden=!calls.length;list.innerHTML=calls.map(c=>'<div class="incoming-call-row"><b>Viewer wants a private call</b><small>Request received '+new Date(c.requested_at).toLocaleTimeString()+'</small><div><button class="pill-btn" data-accept-private="'+c.id+'">Accept</button><button class="pill-btn owner-danger" data-decline-private="'+c.id+'">Decline</button></div></div>').join('');}catch(e){console.warn('Incoming call polling failed',e);}}
async function acceptHostPrivateCall(sessionId){const button=document.querySelector('[data-accept-private="'+sessionId+'"]');if(button){button.disabled=true;button.textContent='Connecting…';}try{const data=await callLiveApi({action:'accept_call',session_id:sessionId});if(hostPublicRoom){await hostPublicRoom.disconnect();hostPublicRoom=null;}const privatePanel=document.getElementById('privateCallPanel');privatePanel.hidden=false;document.getElementById('incomingCallPanel').hidden=true;document.getElementById('privateCallStatus').textContent='Connecting securely…';hostActiveCallId=sessionId;hostPrivateRoom=await connectHostRoom(data,'privateLocalVideo',{wideFraming:true,faceTracking:true});startPrivateCallTimer(data.accepted_at,'host');const hostMic=document.getElementById('hostPrivateMicToggle'),hostCam=document.getElementById('hostPrivateCameraToggle'),hostFlip=document.getElementById('hostPrivateSwitchCamera');if(hostMic)hostMic.onclick=async()=>{try{const enabled=!hostPrivateRoom.localParticipant.isMicrophoneEnabled;await hostPrivateRoom.localParticipant.setMicrophoneEnabled(enabled);hostMic.innerHTML=enabled?'🎙<small>Mute</small>':'🔇<small>Unmute</small>';}catch(e){say('Microphone control failed: '+e.message);}};if(hostCam)hostCam.onclick=async()=>{try{const enabled=!hostPrivateRoom.localParticipant.isCameraEnabled;await hostPrivateRoom.localParticipant.setCameraEnabled(enabled);hostCam.innerHTML=enabled?'📷<small>Camera</small>':'🚫<small>Camera off</small>';}catch(e){say('Camera control failed: '+e.message);}};if(hostFlip)hostFlip.onclick=async()=>{try{const pub=[...hostPrivateRoom.localParticipant.videoTrackPublications.values()].find(x=>x.track);if(pub?.track?.switchCamera)await pub.track.switchCamera();}catch(e){say('Camera switch is not supported on this device.');}};document.getElementById('privateCallStatus').textContent='Connected';const peerLabel=document.getElementById('hostPrivatePeerName');if(peerLabel)peerLabel.textContent='Private video call';
 clearInterval(hostCallWatchTimer);hostCallWatchTimer=setInterval(async()=>{if(hostActiveCallId!==sessionId){clearInterval(hostCallWatchTimer);hostCallWatchTimer=null;return;}try{const state=await callLiveApi({action:'call_status',session_id:sessionId});if(state.status==='ended'||state.status==='rejected'||state.status==='expired'){clearInterval(hostCallWatchTimer);hostCallWatchTimer=null;hostActiveCallId=null;stopPrivateCallTimer();if(hostPrivateRoom){await hostPrivateRoom.disconnect();hostPrivateRoom=null;}const panel=document.getElementById('privateCallPanel');if(panel)panel.hidden=true;if(hostActiveLiveId){const resume=await callLiveApi({action:'resume_public',live_room_id:hostActiveLiveId});hostPublicRoom=await connectHostRoom(resume,'hostLiveVideo',{wideFraming:true,liveEffects:true});}const msg=document.getElementById('hostLiveMessage');if(msg)msg.textContent=hostActiveLiveId?'Caller ended the private call. Your public Live has resumed.':'Private call ended.';}}catch(watchError){console.warn('Private call status check failed',watchError);}},3000);
 pollHostIncoming();}catch(e){say('Could not accept call: '+e.message);if(button){button.disabled=false;button.textContent='Accept';}}}
async function finishHostPrivateCall(){if(!hostActiveCallId)return;const id=hostActiveCallId;hostActiveCallId=null;stopPrivateCallTimer();clearInterval(hostCallWatchTimer);hostCallWatchTimer=null;try{if(hostPrivateRoom){await hostPrivateRoom.disconnect();hostPrivateRoom=null;}let billing=null;try{billing=await callLiveApi({action:'end_call',session_id:id});}catch(endError){if(!String(endError.message||'').toLowerCase().includes('already ended'))throw endError;}const panel=document.getElementById('privateCallPanel');if(panel)panel.hidden=true;if(hostActiveLiveId){const resume=await callLiveApi({action:'resume_public',live_room_id:hostActiveLiveId});hostPublicRoom=await connectHostRoom(resume,'hostLiveVideo',{wideFraming:true,liveEffects:true});}const msg=document.getElementById('hostLiveMessage');if(msg)msg.textContent='Private call ended. Your share: '+Number(billing?.host_gems||0).toLocaleString('en-IN')+' Gems.'+(hostActiveLiveId?' Public Live resumed.':'');}catch(e){const msg=document.getElementById('hostLiveMessage');if(msg)msg.textContent='Call ended, but public Live could not reconnect: '+e.message;}}
async function loadHostGiftEvents(){
 const node=document.getElementById('hostGiftEvents');if(!node)return;
 try{
  const c=window.mastiSupabase,u=await getCurrentUser();
  const [{data:paid,error:paidError},{data:free,error:freeError}]=await Promise.all([
   c.from('live_gift_events').select('id,sender_user_id,gift_id,gems_spent,created_at').eq('host_user_id',u.id).order('created_at',{ascending:false}).limit(12),
   c.from('live_free_gift_events').select('id,sender_user_id,gift_id,created_at').eq('host_user_id',u.id).order('created_at',{ascending:false}).limit(12)
  ]);
  if(paidError)throw paidError;if(freeError)throw freeError;
  const events=[...(paid||[]).map(x=>({...x,free:false})),...(free||[]).map(x=>({...x,free:true,gems_spent:0}))].sort((x,y)=>new Date(y.created_at)-new Date(x.created_at)).slice(0,12);
  if(!events.length){node.textContent='No gifts received yet.';return;}
  const ids=[...new Set(events.map(x=>x.sender_user_id))],giftIds=[...new Set(events.map(x=>x.gift_id))];
  const [{data:people},{data:gifts}]=await Promise.all([c.from('profiles').select('id,display_name').in('id',ids),c.from('gift_catalog').select('id,name,emoji').in('id',giftIds)]);
  const names=new Map((people||[]).map(x=>[x.id,x.display_name||'Viewer'])),catalog=new Map((gifts||[]).map(x=>[x.id,x]));
  node.innerHTML=events.map(ev=>{const g=catalog.get(ev.gift_id)||{name:'Gift',emoji:'🎁'};return '<div class="host-gift-event"><span>'+escapeLiveText(g.emoji)+'</span><div><b>'+escapeLiveText(names.get(ev.sender_user_id)||'Viewer')+' sent '+escapeLiveText(g.name)+(ev.free?' · FREE LEVEL-UP GIFT':'')+'</b><small>'+(ev.free?'Free gift · No Gems charged':Number(ev.gems_spent||0).toLocaleString('en-IN')+' Gems')+' · '+new Date(ev.created_at).toLocaleTimeString()+'</small></div></div>';}).join('');
 }catch(e){node.textContent='Gift activity unavailable: '+e.message;}
}
async function loadHostStudio(){const status=document.getElementById('hostStudioStatus'),button=document.getElementById('goLiveButton'),message=document.getElementById('hostLiveMessage');if(!status||!button)return;clearInterval(hostPollTimer);hostPollTimer=null;const client=window.mastiSupabase;if(!client){status.textContent='Please log in to access Host Studio.';return;}const {data:{user},error:userError}=await client.auth.getUser();if(userError||!user){status.textContent='Please log in to access Host Studio.';return;}const {data:ownerProfile,error:ownerProfileError}=await client.from('profiles').select('is_owner,display_name').eq('id',user.id).maybeSingle();if(ownerProfileError){status.textContent='Unable to verify owner access: '+ownerProfileError.message;return;}const isAdmin=ownerProfile?.is_owner===true||['admin','owner'].includes(user.app_metadata?.role);const {data:host,error}=isAdmin?{data:{application_status:'approved',verification_status:'verified',display_name:ownerProfile?.display_name||'Owner',host_rate_started_at:null},error:null}:await client.from('host_applications').select('application_status,verification_status,display_name,host_rate_started_at').eq('user_id',user.id).maybeSingle();if(error){status.textContent='Unable to check host status: '+error.message;return;}if(!isAdmin&&user.user_metadata?.gender!=='female'){status.textContent='Host Studio is available only to female accounts.';return;}if(!isAdmin&&!host){status.textContent='You have not applied to become a host yet.';return;}if(!isAdmin&&(host.application_status!=='approved'||host.verification_status!=='verified')){status.textContent='Host status: '+host.application_status+' · Verification: '+host.verification_status+'. Go Live unlocks only after admin approval and verification.';return;}let rateRow=null,rateUnlockAt=null;if(!isAdmin){const {data:trial,error:trialError}=await client.rpc('start_host_rate_trial');if(trialError){status.textContent='Unable to initialize host rate: '+trialError.message;return;}const trialRow=Array.isArray(trial)?trial[0]:trial;rateRow={rate_gems_per_minute:trialRow?.rate_gems_per_minute||1800};rateUnlockAt=trialRow?.rate_unlocks_at||null;}status.textContent=isAdmin?'Admin Live access enabled. Your account can broadcast without female-host approval.':'Host approved: '+host.display_name+'. Current call rate: '+Number(rateRow?.rate_gems_per_minute||1800).toLocaleString('en-IN')+' Gems/min.';const rateBox=document.getElementById('hostRateControls');if(isAdmin&&rateBox){rateBox.innerHTML='<p>Admin broadcast mode · Host earnings and Gems billing are not enabled for this account.</p>'; }else if(rateBox){const currentRate=Number(rateRow?.rate_gems_per_minute||1800),canChange=true;rateBox.innerHTML='<h3>Host video call rate</h3><p>Choose the customer billing rate from 1,800 to 25,000 Gems/min in 100-Gem steps. Your host payout is separate and is calculated by call-duration slab.</p><label>Customer call rate (Gems/min)<select id="hostCallRateInput" aria-label="Select customer call rate"></select></label><div class="host-rate-estimate"><div><small>Fixed host payout</small><b>₹10.70–₹12/min</b><small>Depends on completed call duration</small></div><div><small>Owner revenue</small><b>Calculated per call</b><small>After host payout and costs</small></div></div><div class="owner-muted">Host payout slabs: 31–120 sec ₹10.70/min · 121–300 sec ₹11.20/min · 301–600 sec ₹11.50/min · 601+ sec ₹12/min.</div><button class="pill-btn" id="saveHostCallRate" type="button">Save customer call rate</button><small id="hostCallRateNotice">Current saved customer rate: '+currentRate.toLocaleString('en-IN')+' Gems/min.</small>';const rateSelect=document.getElementById('hostCallRateInput');rateSelect.innerHTML=Array.from({length:233},(_,i)=>1800+i*100).map(value=>'<option value="'+value+'" '+(value===currentRate?'selected':'')+'>'+value.toLocaleString('en-IN')+' Gems/min</option>').join('');const saveRate=document.getElementById('saveHostCallRate');if(saveRate)saveRate.onclick=async()=>{const input=document.getElementById('hostCallRateInput'),rate=Number(input?.value),notice=document.getElementById('hostCallRateNotice');if(!Number.isInteger(rate)||rate<1800||rate>25000||rate%100!==0){if(notice)notice.textContent='Choose a rate from 1,800 to 25,000 Gems/min in 100-Gem steps.';return;}saveRate.disabled=true;saveRate.textContent='Saving…';try{const {data,error}=await client.rpc('set_my_host_call_rate',{p_rate_gems_per_minute:rate});if(error)throw error;const result=Array.isArray(data)?data[0]:data;if(notice)notice.textContent='Rate updated to '+Number(result?.rate_gems_per_minute||rate).toLocaleString('en-IN')+' Gems/min. You can change it again after the 7-day rate lock expires.';say('Host call rate updated.');await loadHostStudio();}catch(e){if(notice)notice.textContent=e.message||'Could not update rate.';saveRate.disabled=false;saveRate.textContent='Save call rate';}}}button.disabled=false;button.textContent='Go Live';clearInterval(hostPollTimer);hostPollTimer=setInterval(pollHostIncoming,4000);pollHostIncoming();if(message)message.textContent='Camera and microphone permission will be requested when you start Public Live.';document.getElementById('goLiveButton').onclick=async()=>{button.disabled=true;button.textContent='Starting…';try{const data=await callLiveApi({action:'start_live'});hostActiveLiveId=data.live_room_id;message.textContent='Camera permission pending. Allow camera access in your browser…';if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)throw new Error('This browser cannot access the camera. Open the app in Google Chrome (not an in-app browser) and allow Camera permission in Site settings.');hostPublicRoom=await connectHostRoom(data,'hostLiveVideo',{wideFraming:true,liveEffects:true});button.hidden=true;message.textContent='You are LIVE. Opening your Host Live room…';hostPollTimer=setInterval(()=>{pollHostIncoming();loadHostGiftEvents();},4000);render('hostlive');}catch(e){try{if(hostPublicRoom){await hostPublicRoom.disconnect();hostPublicRoom=null;}if(hostActiveLiveId)await callLiveApi({action:'stop_live',live_room_id:hostActiveLiveId});}catch(cleanupError){console.warn('Live startup cleanup failed:',cleanupError);}hostActiveLiveId=null;message.textContent='Could not start Live: '+e.message+(String(e.message||'').toLowerCase().includes('permission')?' · Allow Camera and Microphone in Android app permissions, then try again.':'');button.disabled=false;button.textContent='Go Live';}};document.getElementById('stopLiveButton').onclick=async()=>{const stop=document.getElementById('stopLiveButton');stop.disabled=true;try{if(hostPublicRoom){await hostPublicRoom.disconnect();hostPublicRoom=null;}await callLiveApi({action:'stop_live',live_room_id:hostActiveLiveId});hostActiveLiveId=null;clearInterval(hostPollTimer);hostPollTimer=null;stop.hidden=true;button.hidden=false;button.disabled=false;button.textContent='Go Live';document.getElementById('hostLiveOverlay').hidden=false;message.textContent='Public Live ended.';}catch(e){message.textContent='Could not end Live cleanly: '+e.message;stop.disabled=false;}};document.getElementById('endPrivateCall').onclick=finishHostPrivateCall;screen.onclick=async e=>{const accept=e.target.closest('[data-accept-private]');if(accept){await acceptHostPrivateCall(accept.dataset.acceptPrivate);return;}const decline=e.target.closest('[data-decline-private]');if(decline){decline.disabled=true;try{await callLiveApi({action:'decline_call',session_id:decline.dataset.declinePrivate});await pollHostIncoming();}catch(err){say(err.message);decline.disabled=false;}}};}


async function loadOwnerRevenuePanel(){
 const node=document.getElementById('ownerRevenuePanel');if(!node)return;
 node.textContent='Loading secure owner revenue summary…';
 try{
  const client=window.mastiSupabase;if(!client)throw new Error('Please sign in again.');
  const {data:{user},error:authError}=await client.auth.getUser();if(authError||!user)throw new Error('Please sign in again.');
  if(user.id!=='0b239fc0-931b-4fb1-98a9-0b88e4ec8eed'||String(user.email||'').toLowerCase()!=='adityarajsingh2304@gmail.com')throw new Error('Owner access only.');
  const {data,error}=await client.rpc('owner_get_revenue_summary');if(error)throw error;
  const money=n=>Number(n||0).toLocaleString('en-IN');
  const rows=data?.sources||[];
  const gross=rows.reduce((n,x)=>n+Number(x.gross_gems||0),0),host=rows.reduce((n,x)=>n+Number(x.host_gems||0),0),owner=rows.reduce((n,x)=>n+Number(x.platform_gems||0),0),count=rows.reduce((n,x)=>n+Number(x.transactions||0),0);
  node.innerHTML='<div class="owner-revenue-split"><div><small>Host payout</small><b>Fixed</b></div><div><small>Owner margin</small><b>Per transaction</b></div></div><div class="owner-revenue-totals"><article><small>Total gross Gems</small><b>'+money(gross)+'</b></article><article><small>Host Beans payout</small><b>'+money(host)+'</b></article><article><small>Customer Gems spent</small><b>'+money(owner)+'</b></article><article><small>Ledger transactions</small><b>'+money(count)+'</b></article></div><div class="owner-revenue-source-list">'+rows.map(x=>'<article><div><b>'+escapeHostText(x.source)+'</b><small>'+money(x.transactions)+' transactions · Gross '+money(x.gross_gems)+' Gems</small></div><strong>'+money(x.platform_gems)+' Customer Gems spent</strong></article>').join('')+'</div><p class="owner-muted">Percentage commission is disabled. Host payouts are fixed for calls and 100% of gift Beans. Customer Gems spent are not the same as owner cash profit.</p><h4>Owner audit history</h4>'+(data?.audit||[]).map(x=>'<article class="gem-history-row"><div class="gem-history-main"><b>'+escapeHostText(x.action)+'</b><small>'+new Date(x.created_at).toLocaleString('en-IN')+'</small></div></article>').join('')||'<p class="owner-muted">No audit entries.</p>';
 }catch(e){node.textContent='Revenue summary unavailable: '+(e.message||'Please try again later.');}
}
async function loadManualUpiAdminPayments(){
 const node=document.getElementById('adminManualUpiPayments');if(!node)return;
 node.textContent='Loading pending UPI references…';
 const {data,error}=await window.mastiSupabase.rpc('admin_list_manual_gem_payments');
 if(error){node.textContent='Could not load UPI requests: '+error.message;return;}
 const {data:memberships,error:membershipError}=await window.mastiSupabase.rpc('admin_list_manual_membership_payments');
 const gemHtml=data?.length?data.map(row=>'<article class="admin-application"><h3>'+escapeHostText(row.display_name||'Member')+'</h3><p>Gems package: '+escapeHostText(row.package_id)+' · ₹'+(Number(row.amount_paise||0)/100).toLocaleString('en-IN')+' · '+Number(row.gems||0).toLocaleString('en-IN')+' Gems</p><p>UPI reference: <b>'+escapeHostText(row.manual_upi_reference||'Not supplied')+'</b></p><small>'+new Date(row.created_at).toLocaleString('en-IN')+'</small><p class="owner-warning">Verify the exact transaction in your bank/UPI app before approving.</p><button class="pill-btn" data-approve-manual-upi="'+row.order_id+'">Confirm received & credit Gems</button></article>').join(''):'';
 const memberHtml=!membershipError&&memberships?.length?memberships.map(row=>'<article class="admin-application"><h3>'+escapeHostText(row.display_name||'Member')+' · '+escapeHostText(row.plan_id==='svip_30d'?'SVIP':'VIP')+'</h3><p>Membership payment: ₹'+(Number(row.amount_paise||0)/100).toLocaleString('en-IN')+' · Bonus: '+Number(row.bonus_gems||0).toLocaleString('en-IN')+' Gems</p><p>UPI reference: <b>'+escapeHostText(row.manual_upi_reference||'Not supplied')+'</b></p><small>'+new Date(row.created_at).toLocaleString('en-IN')+'</small><p class="owner-warning">Check the actual bank/UPI transaction and amount before approval. A screenshot is not proof of receipt.</p><button class="pill-btn" data-approve-manual-membership="'+row.order_id+'">Verify payment & activate membership</button></article>').join(''):'';
 node.innerHTML='<h3>Gem recharge requests</h3>'+(gemHtml||'<p class="owner-muted">No pending Gem payments.</p>')+'<h3>VIP / SVIP membership requests</h3>'+(membershipError?'<p>Membership requests unavailable: '+escapeHostText(membershipError.message)+'</p>':memberHtml||'<p class="owner-muted">No pending membership payments.</p>');
}
if(!window.__mastiManualUpiAdminBound){
 window.__mastiManualUpiAdminBound=true;
 screen.addEventListener('click',async event=>{
  const memberButton=event.target.closest('[data-approve-manual-membership]');if(memberButton){if(!confirm('Have you verified the exact amount and UPI reference in your actual bank/UPI account?'))return;memberButton.disabled=true;memberButton.textContent='Verifying…';const {error}=await window.mastiSupabase.rpc('admin_approve_manual_membership_payment',{p_order_id:memberButton.dataset.approveManualMembership});if(error){memberButton.disabled=false;memberButton.textContent='Verify payment & activate membership';say(error.message||'Membership approval failed.');return;}say('Membership activated and bonus Gems credited once.');await loadManualUpiAdminPayments();return;}
  const button=event.target.closest('[data-approve-manual-upi]');if(!button)return;
  if(!confirm('Have you verified this UPI payment in the actual bank/UPI account? Continue only if the amount and reference match.'))return;
  button.disabled=true;button.textContent='Verifying…';
  const {error}=await window.mastiSupabase.rpc('admin_approve_manual_gem_payment',{p_order_id:button.dataset.approveManualUpi});
  if(error){button.disabled=false;button.textContent='Confirm received & credit Gems';say(error.message||'Approval failed.');return;}
  say('Payment approved. Gems credited once.');await loadManualUpiAdminPayments();
 });
}
async function loadAdminPanel(){const msg=document.getElementById('adminPanelMessage');if(!msg)return;const client=window.mastiSupabase;if(!client){msg.textContent='Please log in with the owner account.';return;}const {data:{user},error:userError}=await client.auth.getUser();if(userError||!user||user.id!=='0b239fc0-931b-4fb1-98a9-0b88e4ec8eed'||String(user.email||'').toLowerCase()!=='adityarajsingh2304@gmail.com'){msg.textContent='Access denied. Admin Panel is exclusive to the registered owner account.';return;}let deviceId='';try{deviceId=localStorage.getItem('masti_owner_admin_device_id')||'';if(!deviceId){deviceId='masti-owner-'+(globalThis.crypto?.randomUUID?globalThis.crypto.randomUUID():String(Date.now())+'-'+Math.random().toString(36).slice(2));localStorage.setItem('masti_owner_admin_device_id',deviceId);}}catch(_){msg.textContent='This browser must allow local storage for trusted-device verification.';return;}let deviceClaim;try{deviceClaim=await client.rpc('claim_owner_admin_device',{p_device_id:deviceId,p_device_label:'Masti Masala Pro Android'});}catch(e){msg.textContent='Owner device verification failed: '+(e?.message||'Please check connection and reopen Admin Panel.');return;}const {data:deviceLock,error:deviceError}=deviceClaim||{};if(deviceError||!deviceLock?.allowed){msg.textContent='Owner device verification failed: '+(deviceError?.message||deviceLock?.reason||'Please sign in again and reopen Admin Panel.');return;}msg.textContent='Loading secure owner dashboard…';const [profiles,apps,ledger,giftLedger,partyLedger,profileGiftLedger,rates]=await Promise.all([client.from('profiles').select('id,display_name,region,created_at').order('created_at',{ascending:false}).limit(100),client.from('host_applications').select('id,user_id,display_name,contact_email,contact_phone,age_attested_18_plus,application_status,verification_status,admin_note,submitted_at').order('submitted_at',{ascending:false}).limit(100),client.from('host_earnings_ledger').select('gross_gems,host_gems,platform_gems,created_at').limit(1000),client.from('host_gift_earnings_ledger').select('gross_gems,host_gems,platform_gems,created_at').limit(1000),client.from('party_room_gift_earnings_ledger').select('gross_gems,host_gems,platform_gems,created_at').limit(1000),client.from('host_profile_gift_earnings_ledger').select('gross_gems,host_gems,platform_gems,created_at').limit(1000),client.from('host_rate_settings').select('host_user_id,rate_gems_per_minute,host_share_percent,platform_share_percent').limit(500)]);for(const x of [profiles,apps,ledger,giftLedger,partyLedger,profileGiftLedger,rates])if(x.error){msg.textContent='Dashboard data error: '+x.error.message;return;}const p=profiles.data||[],a=apps.data||[],l=[...(ledger.data||[]),...(giftLedger.data||[]),...(partyLedger.data||[]),...(profileGiftLedger.data||[])],r=rates.data||[];const pending=a.filter(x=>x.application_status==='pending').length,approved=a.filter(x=>x.application_status==='approved'&&x.verification_status==='verified').length;const totalGross=l.reduce((n,x)=>n+Number(x.gross_gems||0),0),hostTotal=l.reduce((n,x)=>n+Number(x.host_gems||0),0),platformTotal=l.reduce((n,x)=>n+Number(x.platform_gems||0),0);document.getElementById('ownerStats').innerHTML='<div><small>Users loaded</small><b>'+p.length+'</b></div><div><small>Host applications</small><b>'+a.length+'</b></div><div><small>Admin-marked verified</small><b>'+approved+'</b></div><div><small>Pending review</small><b>'+pending+'</b></div>';document.getElementById('ownerOverview').innerHTML='<div class="owner-metric"><span>Gross gems recorded</span><b>'+totalGross.toLocaleString('en-IN')+'</b></div><div class="owner-metric"><span>Host Beans credited</span><b>'+hostTotal.toLocaleString('en-IN')+'</b></div><div class="owner-metric"><span>Customer Gems spent (not profit)</span><b>'+platformTotal.toLocaleString('en-IN')+'</b></div><p class="owner-muted">User directory shows latest '+p.length+' profiles. Totals include up to '+l.length+' settled call and gift ledger records, not cash revenue.</p>';const hostList=document.getElementById('adminApplicationList');hostList.innerHTML=a.length?a.map(row=>{const verified=row.application_status==='approved'&&row.verification_status==='verified';return '<article class="admin-application"><h3>'+escapeHostText(row.display_name||'Unnamed host')+'</h3><p>Email: <b>'+escapeHostText(row.contact_email||'Not provided')+'</b></p><p>Phone: <b>'+escapeHostText(row.contact_phone||'Not provided')+'</b></p><p>Age 18+ attested: <b>'+(row.age_attested_18_plus?'Yes':'No')+'</b></p><p>Application: <b>'+escapeHostText(row.application_status)+'</b> · Verification: <b>'+escapeHostText(row.verification_status)+'</b></p>'+(verified?'<p class="owner-warning">Admin status says verified. Confirm original identity-check evidence before allowing hosting.</p>':'')+'<p class="admin-id">User: '+escapeHostText(row.user_id)+'</p><label>Admin note<textarea data-admin-note="'+row.id+'" maxlength="500">'+escapeHostText(row.admin_note||'')+'</textarea></label><label class="owner-id-confirm"><input type="checkbox" data-id-check="'+row.id+'"> I personally checked original age and identity documents</label><div class="admin-actions"><button class="pill-btn" data-admin-review="'+row.id+'" data-app="approved" data-ver="pending">Approve · verification pending</button><button class="pill-btn" data-admin-review="'+row.id+'" data-app="rejected" data-ver="rejected">Reject</button><button class="pill-btn" data-admin-review="'+row.id+'" data-app="approved" data-ver="verified" data-requires-id="1">Verify + approve after ID check</button><button class="pill-btn" data-admin-review="'+row.id+'" data-app="pending" data-ver="not_submitted">Reset to pending</button><button class="pill-btn owner-danger" data-admin-review="'+row.id+'" data-app="suspended" data-ver="'+(row.verification_status||'not_submitted')+'">Suspend host</button></div><div class="owner-rate-editor"><label>Video call rate (1,800–25,000 Gems/min)<select data-host-rate="'+row.user_id+'">'+[1800,2000].concat(Array.from({length:46},(_,i)=>2500+i*500)).map(rate=>'<option value="'+rate+'" '+(Number((r.find(item=>item.host_user_id===row.user_id)||{}).rate_gems_per_minute||1800)===rate?'selected':'')+'>'+rate.toLocaleString('en-IN')+' Gems/min</option>').join('')+'</select></label><button class="pill-btn" data-save-host-rate="'+row.user_id+'">Save host rate</button><small>Choose 1,800, 2,000, then 2,500–25,000 in 500-Gem steps.</small></div></article>';}).join(''):'<p>No host applications found.</p>';const userList=document.getElementById('ownerUsers');try{const pageSize=100;const renderOwnerUser=row=>'<article class="owner-user"><b>#'+String(row.user_number||'').padStart(6,'0')+' · '+escapeHostText(row.display_name||'Member')+'</b><small>'+escapeHostText(row.email||'Email unavailable')+' · '+escapeHostText(row.phone||'Phone unavailable')+'</small><small>'+escapeHostText(row.gender||'Gender not set')+' · '+escapeHostText(row.account_type||'user')+' · Host: '+escapeHostText(row.host_application_status||'not applied')+' / '+escapeHostText(row.host_verification_status||'not submitted')+'</small><small>Age 18+ attested: '+(row.age_attested_18_plus?'Yes':'No / not applicable')+' · Email verified: '+(row.email_confirmed_at?'Yes':'No')+' · Phone verified: '+(row.phone_confirmed_at?'Yes':'No')+'</small><small>Joined: '+(row.created_at?new Date(row.created_at).toLocaleString('en-IN'):'—')+' · Last active: '+(row.last_sign_in_at?new Date(row.last_sign_in_at).toLocaleString('en-IN'):'Never / unavailable')+'</small><small class="admin-id">'+escapeHostText(row.user_id)+'</small></article>';const {data:registered,error:registeredError}=await client.rpc('owner_user_directory',{p_limit:pageSize,p_offset:0});if(registeredError)throw registeredError;const allUsers=Array.isArray(registered)?registered:[];const totalUsers=Number(allUsers[0]?.total_count||0);userList.innerHTML='<h3>All Users Register · '+totalUsers+'</h3><p class="owner-muted">Permanent unique 6-digit Masti IDs are assigned automatically by the database. Registration, contact verification, host status and last sign-in are visible only in this owner register.</p><div id="ownerUserRows">'+allUsers.map(renderOwnerUser).join('')+'</div><p id="ownerUserPageStatus" class="owner-muted">Showing '+allUsers.length+' of '+totalUsers+'</p>'+(allUsers.length<totalUsers?'<button type="button" class="pill-btn" id="ownerUsersLoadMore" data-offset="'+allUsers.length+'" data-total="'+totalUsers+'">Load next 100 users</button>':'');const moreButton=document.getElementById('ownerUsersLoadMore');if(moreButton&&!userList.dataset.paginationBound){userList.dataset.paginationBound='1';userList.addEventListener('click',async event=>{const button=event.target.closest('#ownerUsersLoadMore');if(!button)return;const offset=Number(button.dataset.offset||0),total=Number(button.dataset.total||0);button.disabled=true;button.textContent='Loading…';try{const {data:next,error:nextError}=await client.rpc('owner_user_directory',{p_limit:pageSize,p_offset:offset});if(nextError)throw nextError;const rows=Array.isArray(next)?next:[];document.getElementById('ownerUserRows')?.insertAdjacentHTML('beforeend',rows.map(renderOwnerUser).join(''));const newOffset=offset+rows.length;const status=document.getElementById('ownerUserPageStatus');if(status)status.textContent='Showing '+newOffset+' of '+total;if(newOffset>=total||!rows.length)button.remove();else{button.dataset.offset=String(newOffset);button.disabled=false;button.textContent='Load next 100 users';}}catch(loadError){button.disabled=false;button.textContent='Retry loading users';const status=document.getElementById('ownerUserPageStatus');if(status)status.textContent='Could not load more users: '+loadError.message;}});}}catch(regErr){userList.textContent='All Users Register unavailable: '+regErr.message;}document.getElementById('ownerFinance').innerHTML='<div class="owner-metric"><span>Gross gems in ledger</span><b>'+totalGross.toLocaleString('en-IN')+'</b></div><div class="owner-metric"><span>Host earnings</span><b>'+hostTotal.toLocaleString('en-IN')+'</b></div><div class="owner-metric"><span>Platform earnings</span><b>'+platformTotal.toLocaleString('en-IN')+'</b></div><h4>Host rate settings</h4>'+(r.length?r.map(x=>'<div class="owner-user"><b>'+escapeHostText(x.host_user_id)+'</b><small>'+Number(x.rate_gems_per_minute).toLocaleString('en-IN')+' gems/min · Fixed payout · no commission</small></div>').join(''):'<p>No host-specific rate settings yet. Default rate: 1,800 gems/min.</p>')+'<section class="page-card"><h3>💸 Host Withdrawals</h3><div id="ownerSettlementSummary">Loading settlement totals…</div><div id="adminWithdrawalRequests">Loading withdrawal requests…</div></section><section class="page-card" id="ownerWeeklyEarnings"><h3>🤖 AI-style Weekly Host Earnings Report</h3><p class="owner-muted">Automatically calculates each host’s weekly Beans and estimated INR payable at 1,000 Beans per ₹1. This is an accounting report, not an automatic bank/UPI transfer.</p><label>Week starting Monday <input type="date" id="ownerWeeklyStart"></label><button type="button" class="pill-btn" id="ownerGenerateWeekly">Generate / Refresh Weekly Report</button><div id="ownerWeeklyMessage" class="owner-muted">Choose a Monday and generate the host-wise payable report.</div><div id="ownerWeeklyRows"></div></section><section class="page-card"><h3>💎 Host Gems & Earnings Register</h3><p class="owner-muted">Owner-only lifetime ledger totals. Fixed call payouts and 100% eligible gift Beans. Cash values are estimates at 1,000 Beans per ₹1; they are not proof of payment.</p><div id="ownerHostEarningsRegister">Loading host Gems records…</div></section>';document.getElementById('ownerFinance').insertAdjacentHTML('beforeend','<section class="page-card" id="ownerFinancialReports"><h3>📊 Daily · Weekly · Monthly Reports</h3><p class="owner-muted">Paid Gem recharges and call/gift commission ledger. Export CSV for Excel.</p><div class="owner-report-controls"><label>Report type<select id="ownerReportPeriod"><option value="day">Daily</option><option value="week">Weekly</option><option value="month">Monthly</option></select></label><label>From<input type="date" id="ownerReportFrom"></label><label>To<input type="date" id="ownerReportTo"></label><button class="pill-btn" id="ownerRunReport">Generate report</button><button class="pill-btn" id="ownerExportReport" disabled>Export CSV / Excel</button></div><div id="ownerReportMessage" class="owner-muted">Choose a date range and generate a report.</div><div id="ownerReportTable"></div></section>');await Promise.all([loadAdminFeedback(),loadAdminReports(),loadAdminDeletionRequests(),loadAdminDataDeletionRequests(),loadAdminWithdrawals(),loadOwnerEarningsRegister(),loadOwnerWeeklySettlements(),loadOwnerFinancialReports()]);msg.textContent='Owner access verified · Dashboard data loaded.';}



let ownerReportRows=[];


function bindOwnerBroadcast(){
 const form=document.getElementById('ownerBroadcastForm');if(!form||form.dataset.bound)return;
 form.dataset.bound='1';
 form.addEventListener('submit',async ev=>{
  ev.preventDefault();
  const button=document.getElementById('ownerBroadcastSend'),message=document.getElementById('ownerBroadcastMessage');
  button.disabled=true;message.textContent='Sending in-app notification…';
  try{
   const {data:{user},error:authError}=await window.mastiSupabase.auth.getUser();if(authError||!user)throw new Error('Please sign in again.');
   if(user.id!=='0b239fc0-931b-4fb1-98a9-0b88e4ec8eed'||String(user.email||'').toLowerCase()!=='adityarajsingh2304@gmail.com')throw new Error('Owner access only.');
   const {data,error}=await window.mastiSupabase.rpc('owner_broadcast_notification',{p_title:document.getElementById('ownerBroadcastTitle').value.trim(),p_body:document.getElementById('ownerBroadcastBody').value.trim()});
   if(error)throw error;
   form.reset();message.textContent='Sent successfully to '+Number(data||0).toLocaleString('en-IN')+' registered users.';
  }catch(e){message.textContent=e.message||'Notification could not be sent.';}
  finally{button.disabled=false;}
 });
}

async function loadOwnerContent(){
 const node=document.getElementById('ownerContentList'),form=document.getElementById('ownerContentForm');
 if(!node||!form)return;
 const client=window.mastiSupabase,message=document.getElementById('ownerContentMessage'),save=document.getElementById('ownerContentSave');
 if(!form.dataset.bound){
  form.dataset.bound='1';
  form.addEventListener('submit',async ev=>{
   ev.preventDefault();save.disabled=true;message.textContent='Saving draft…';
   try{
    const {data:{user},error:authError}=await client.auth.getUser();if(authError||!user)throw new Error('Please sign in again.');
    if(user.id!=='0b239fc0-931b-4fb1-98a9-0b88e4ec8eed'||String(user.email||'').toLowerCase()!=='adityarajsingh2304@gmail.com')throw new Error('Owner access only.');
    const payload={item_type:document.getElementById('ownerContentType').value,title:document.getElementById('ownerContentTitle').value.trim(),body:document.getElementById('ownerContentBody').value.trim(),created_by:user.id};
    const {error}=await client.from('owner_content_items').insert(payload);if(error)throw error;
    form.reset();message.textContent='Draft saved. Publish it from the list when ready.';await loadOwnerContent();
   }catch(e){message.textContent=e.message||'Could not save content.';}
   finally{save.disabled=false;}
  });
 }
 node.innerHTML='<p class="owner-muted">Loading content…</p>';
 try{
  const {data,error}=await client.from('owner_content_items').select('*').order('created_at',{ascending:false}).limit(50);if(error)throw error;
  if(!data?.length){node.innerHTML='<p class="owner-muted">No offers, announcements or app updates yet.</p>';return;}
  node.innerHTML=data.map(x=>'<article class="admin-application"><div><b>'+escapeHostText(x.title)+'</b><small>'+escapeHostText(x.item_type.replaceAll('_',' '))+' · '+escapeHostText(x.status)+'</small></div><p>'+escapeHostText(x.body)+'</p><small>Created '+new Date(x.created_at).toLocaleString('en-IN')+'</small><div class="owner-content-actions">'+(x.status==='draft'?'<button class="pill-btn" data-owner-content-publish="'+x.id+'">Publish & Notify</button>':'')+(x.status==='published'?'<button class="pill-btn" data-owner-content-archive="'+x.id+'">Archive</button>':'')+'</div></article>').join('');
  node.onclick=async ev=>{
   const publish=ev.target.closest('[data-owner-content-publish]'),archive=ev.target.closest('[data-owner-content-archive]');if(!publish&&!archive)return;
   const id=(publish||archive).dataset.ownerContentPublish||(publish||archive).dataset.ownerContentArchive;
   (publish||archive).disabled=true;
   try{
    if(publish){const {data,error}=await client.rpc('owner_publish_content_item',{p_item_id:id});if(error)throw error;message.textContent='Published. In-app notifications sent: '+Number(data?.notifications_sent||0)+'.';}
    else{const {error}=await client.from('owner_content_items').update({status:'archived',updated_at:new Date().toISOString()}).eq('id',id);if(error)throw error;message.textContent='Content archived.';}
    await loadOwnerContent();
   }catch(e){message.textContent=e.message||'Action failed.';(publish||archive).disabled=false;}
  };
 }catch(e){node.innerHTML='<p class="owner-muted">Content management unavailable: '+escapeHostText(e.message||'Please try again.')+'</p>';}
}

async function loadOwnerFinancialReports(){
 const from=document.getElementById('ownerReportFrom'),to=document.getElementById('ownerReportTo');
 if(!from||!to)return;
 const today=new Date(),end=today.toISOString().slice(0,10),start=new Date(today.getTime()-29*86400000).toISOString().slice(0,10);
 from.value=from.value||start;to.value=to.value||end;
 const run=document.getElementById('ownerRunReport'),exportBtn=document.getElementById('ownerExportReport'),message=document.getElementById('ownerReportMessage'),table=document.getElementById('ownerReportTable');
 if(!run||run.dataset.bound)return;run.dataset.bound='1';
 run.addEventListener('click',async()=>{
  const period=document.getElementById('ownerReportPeriod').value,f=from.value,t=to.value;
  if(!f||!t||f>t){message.textContent='Please choose a valid date range.';return;}
  run.disabled=true;exportBtn.disabled=true;message.textContent='Generating secure owner report…';table.innerHTML='';
  try{
   const {data,error}=await window.mastiSupabase.rpc('owner_financial_report',{p_period:period,p_from:f,p_to:t});
   if(error)throw error;
   ownerReportRows=Array.isArray(data)?data:[];
   const fmt=n=>Number(n||0).toLocaleString('en-IN'),money=n=>'₹'+Number(n||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
   table.innerHTML=ownerReportRows.length?'<div class="owner-report-scroll"><table class="owner-report-table"><thead><tr><th>Period</th><th>Recharge ₹</th><th>Gems sold</th><th>Call gross</th><th>Call host</th><th>Call platform</th><th>Live gifts gross</th><th>Live host</th><th>Live platform</th><th>Party gifts gross</th><th>Party host</th><th>Party platform</th></tr></thead><tbody>'+ownerReportRows.map(r=>'<tr><td>'+escapeHostText(r.period_start)+'</td><td>'+money(r.recharge_revenue_inr)+'</td><td>'+fmt(r.gems_sold)+'</td><td>'+fmt(r.call_gross_gems)+'</td><td>'+fmt(r.call_host_gems)+'</td><td>'+fmt(r.call_platform_gems)+'</td><td>'+fmt(r.live_gift_gross_gems)+'</td><td>'+fmt(r.live_gift_host_gems)+'</td><td>'+fmt(r.live_gift_platform_gems)+'</td><td>'+fmt(r.party_gift_gross_gems)+'</td><td>'+fmt(r.party_gift_host_gems)+'</td><td>'+fmt(r.party_gift_platform_gems)+'</td></tr>').join('')+'</tbody></table></div>':'<p class="owner-muted">No transactions in this period.</p>';
   message.textContent='Report ready · '+ownerReportRows.length+' period rows · '+period.toUpperCase();
   exportBtn.disabled=!ownerReportRows.length;
  }catch(e){message.textContent='Report failed: '+(e.message||'Please try again.');}
  finally{run.disabled=false;}
 });
 exportBtn.addEventListener('click',()=>{
  if(!ownerReportRows.length)return;
  const cols=['period_start','recharge_revenue_inr','gems_sold','call_gross_gems','call_host_gems','call_platform_gems','live_gift_gross_gems','live_gift_host_gems','live_gift_platform_gems','party_gift_gross_gems','party_gift_host_gems','party_gift_platform_gems'];
  const csv=[cols.join(','),...ownerReportRows.map(r=>cols.map(k=>JSON.stringify(r[k]??'')).join(','))].join('\r\n');
  const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='masti-masala-'+document.getElementById('ownerReportPeriod').value+'-report.csv';a.click();URL.revokeObjectURL(url);
 });
}


async function loadOwnerWeeklySettlements(){
 const date=document.getElementById('ownerWeeklyStart'),button=document.getElementById('ownerGenerateWeekly'),message=document.getElementById('ownerWeeklyMessage'),node=document.getElementById('ownerWeeklyRows');
 if(!date||!button||!message||!node)return;
 const mondayOf=d=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x;};
 const iso=d=>{const x=new Date(d.getTime()-d.getTimezoneOffset()*60000);return x.toISOString().slice(0,10);};
 if(!date.value)date.value=iso(mondayOf(new Date()));
 const render=async()=>{
  const start=date.value;if(!start){message.textContent='Select a Monday first.';return;}
  const local=new Date(start+'T12:00:00');if(local.getDay()!==1){message.textContent='Please select a Monday as the week start.';return;}
  message.textContent='Loading fixed host Beans payouts…';node.innerHTML='';
  try{
   const [{data,error},{data:settlementData,error:settlementError}]=await Promise.all([
    window.mastiSupabase.rpc('owner_weekly_host_earnings_breakdown',{p_week_start:start}),
    window.mastiSupabase.rpc('owner_weekly_host_settlement_details',{p_week_start:start})
   ]);if(error)throw error;if(settlementError)throw settlementError;
   const rows=Array.isArray(data)?data:[],settlements=Array.isArray(settlementData)?settlementData:[];
   const settlementByHost=new Map(settlements.map(x=>[x.host_user_id,x]));
   const fmt=n=>Number(n||0).toLocaleString('en-IN'),money=n=>'₹'+Number(n||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
   if(!rows.length){message.textContent='No host Gems earned during this Monday–Sunday period yet.';return;}
   const totals=rows.reduce((a,x)=>({gross:a.gross+Number(x.gross_gems||0),host:a.host+Number(x.host_gems||0),platform:a.platform+Number(x.platform_gems||0),inr:a.inr+Number(x.payout_amount_inr||0)}),{gross:0,host:0,platform:0,inr:0});
   node.innerHTML='<div class="owner-metric"><span>Total gross Gems collected</span><b>'+fmt(totals.gross)+'</b></div><div class="owner-metric"><span>Host Beans payable</span><b>'+fmt(totals.host)+' Gems · '+money(totals.inr)+'</b></div><div class="owner-metric"><span>Customer Gems spent (gross)</span><b>'+fmt(totals.platform)+' Gems</b></div><div class="owner-report-scroll"><table class="owner-report-table"><thead><tr><th>Host / Masti ID</th><th>Total collected</th><th>Host Beans</th><th>Customer Gems spent</th><th>Pay host ₹</th><th>Payment status</th><th>Payout method / beneficiary</th><th>Bank details (masked)</th><th>Payment reference</th></tr></thead><tbody>'+rows.map(x=>{const p=settlementByHost.get(x.host_user_id)||{};const method=p.payout_method||'upi';const beneficiary=method==='bank'?(p.bank_account_holder||p.payout_holder_name||'Not added')+' · IFSC '+(p.bank_ifsc||'—'):(p.payout_holder_name||'Not added')+' · '+(p.payout_upi_id||x.payout_upi_id||'Not added');const bank=method==='bank'?(p.bank_account_last4?'Account ending '+p.bank_account_last4:'Bank account not linked'):'—';return '<tr><td><b>'+escapeHostText(x.host_name||'Host')+'</b><br><small>#'+String(x.masti_id||'—').padStart(6,'0')+'</small></td><td>'+fmt(x.gross_gems)+'</td><td>'+fmt(x.host_gems)+'</td><td>'+fmt(x.platform_gems)+'</td><td><b>'+money(x.payout_amount_inr)+'</b></td><td>'+escapeHostText(p.status||x.payout_status||'pending')+'</td><td>'+escapeHostText(method.toUpperCase()+' · '+beneficiary)+'</td><td>'+escapeHostText(bank)+'</td><td>'+escapeHostText(p.payment_reference||'Not paid')+'</td></tr>';}).join('')+'</tbody></table></div><p class="owner-muted">Week: '+start+' to '+iso(new Date(new Date(start+'T12:00:00').getTime()+6*86400000))+' · Gross Gems are split using the actual ledger allocations. Bank details are masked (last four digits only). ₹ payable is an estimate until actual payment and reference are recorded.</p>';
   message.textContent='Weekly report loaded · '+rows.length+' hosts · 60% / 40% split shown.';
  }catch(e){message.textContent='Weekly report unavailable: '+(e.message||'Please try again.');}
 };
 if(!button.dataset.bound){button.dataset.bound='1';button.addEventListener('click',async()=>{
  const start=date.value,local=new Date(start+'T12:00:00');if(!start||local.getDay()!==1){message.textContent='Please select a Monday.';return;}
  button.disabled=true;button.textContent='Calculating host earnings…';message.textContent='Generating weekly settlement records…';
  try{const {data,error}=await window.mastiSupabase.rpc('owner_generate_weekly_host_settlements',{p_week_start:start});if(error)throw error;message.textContent='Weekly report generated/refreshed for '+Number(data||0)+' host record(s).';await render();}
  catch(e){message.textContent='Could not generate weekly report: '+(e.message||'Please try again.');}
  finally{button.disabled=false;button.textContent='Generate / Refresh Weekly Report';}
 });}
 if(!date.dataset.bound){date.dataset.bound='1';date.addEventListener('change',render);}
 await render();
}

async function loadOwnerEarningsRegister(){
 const node=document.getElementById('ownerHostEarningsRegister');if(!node)return;
 try{
  const {data,error}=await window.mastiSupabase.rpc('owner_host_earnings_register');if(error)throw error;
  const rows=Array.isArray(data)?data:[];
  const fmt=n=>Number(n||0).toLocaleString('en-IN');
  const money=n=>'₹'+Number(n||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
  if(!rows.length){node.innerHTML='<p class="owner-muted">No host earnings have been recorded yet.</p>';return;}
  const totals=rows.reduce((a,x)=>({gross:a.gross+Number(x.gross_gems||0),host:a.host+Number(x.host_gems||0),platform:a.platform+Number(x.platform_gems||0),cash:a.cash+Number(x.host_cash_estimate_inr||0)}),{gross:0,host:0,platform:0,cash:0});
  node.innerHTML='<div class="owner-metric"><span>Total gross Gems</span><b>'+fmt(totals.gross)+'</b></div><div class="owner-metric"><span>Host Beans share Gems</span><b>'+fmt(totals.host)+'</b></div><div class="owner-metric"><span>Customer Gems spent share Gems</span><b>'+fmt(totals.platform)+'</b></div><div class="owner-metric"><span>Estimated host cash value</span><b>'+money(totals.cash)+'</b></div><div class="owner-report-scroll"><table class="owner-report-table"><thead><tr><th>Host / Masti ID</th><th>Status</th><th>Gross Gems</th><th>Host Beans</th><th>Customer Gems spent</th><th>Est. host ₹</th></tr></thead><tbody>'+rows.map(x=>'<tr><td>'+escapeHostText(x.host_name||'Host')+'<br><small>#'+String(x.masti_id||'').padStart(6,'0')+'</small></td><td>'+escapeHostText(x.application_status||'not applied')+' / '+escapeHostText(x.verification_status||'not submitted')+'</td><td>'+fmt(x.gross_gems)+'</td><td>'+fmt(x.host_gems)+'</td><td>'+fmt(x.platform_gems)+'</td><td>'+money(x.host_cash_estimate_inr)+'</td></tr>').join('')+'</tbody></table></div><p class="owner-muted">Conversion currently configured: '+fmt(rows[0].gems_per_inr)+' Host Beans = 1,000 Beans per ₹1. Estimated value only; settlements and actual payments are tracked separately.</p>';
 }catch(e){node.innerHTML='<p class="owner-muted">Host earnings register unavailable: '+escapeHostText(e.message||'Please try again.')+'</p>';}
}

async function loadAdminReports(){const node=document.getElementById('adminReportsList');if(!node)return;try{const {data,error}=await window.mastiSupabase.rpc('admin_list_user_reports');if(error)throw error;const rows=Array.isArray(data)?data:[];node.innerHTML=rows.length?rows.map(x=>'<article class="admin-application"><b>'+escapeHostText(x.category)+'</b><small>'+escapeHostText(x.reporter_name)+' reported '+escapeHostText(x.reported_name)+' · '+new Date(x.created_at).toLocaleString('en-IN')+'</small><p>'+escapeHostText(x.message)+'</p><label>Status<select data-report-status="'+x.id+'"><option value="open" '+(x.status==='open'?'selected':'')+'>Open</option><option value="reviewing" '+(x.status==='reviewing'?'selected':'')+'>Reviewing</option><option value="actioned" '+(x.status==='actioned'?'selected':'')+'>Actioned</option><option value="dismissed" '+(x.status==='dismissed'?'selected':'')+'>Dismissed</option></select></label><button class="pill-btn" data-save-report="'+x.id+'">Save status</button></article>').join(''):'<p class="owner-muted">No reports submitted.</p>';node.onclick=async e=>{const b=e.target.closest('[data-save-report]');if(!b)return;const id=b.dataset.saveReport,status=node.querySelector('[data-report-status="'+id+'"]')?.value;if(!status)return;b.disabled=true;try{const {data,error}=await window.mastiSupabase.rpc('admin_update_user_report',{p_report_id:id,p_status:status});if(error)throw error;if(!data)throw new Error('Report not found');say('Report status updated.');await loadAdminReports();}catch(err){say(err.message);}finally{b.disabled=false;}};}catch(e){node.textContent='Reports unavailable: '+e.message;}}
async function loadAdminDeletionRequests(){const node=document.getElementById('adminDeletionList');if(!node)return;try{const {data,error}=await window.mastiSupabase.rpc('admin_list_deletion_requests');if(error)throw error;const rows=Array.isArray(data)?data:[];node.innerHTML=rows.length?rows.map(x=>'<article class="admin-application"><b>'+escapeHostText(x.display_name||'Member')+'</b><small>'+escapeHostText(x.email||'')+' · '+new Date(x.created_at).toLocaleString('en-IN')+'</small><p>'+escapeHostText(x.reason||'No reason provided')+'</p><small>Status: '+escapeHostText(x.status)+'</small><label>Review status<select data-deletion-status="'+x.id+'"><option value="open" '+(x.status==='open'?'selected':'')+'>Open</option><option value="reviewing" '+(x.status==='reviewing'?'selected':'')+'>Reviewing</option><option value="export_ready" '+(x.status==='export_ready'?'selected':'')+'>Ready for manual processing</option><option value="closed" '+(x.status==='closed'?'selected':'')+'>Closed</option></select></label><button class="pill-btn" data-save-deletion="'+x.id+'">Save status</button></article>').join(''):'<p class="owner-muted">No deletion requests.</p>';node.onclick=async e=>{const b=e.target.closest('[data-save-deletion]');if(!b)return;const id=b.dataset.saveDeletion,status=node.querySelector('[data-deletion-status="'+id+'"]')?.value;if(!status)return;b.disabled=true;try{const {data,error}=await window.mastiSupabase.rpc('admin_update_deletion_request',{p_request_id:id,p_status:status});if(error)throw error;if(!data)throw new Error('Request not found');say('Deletion request status updated.');await loadAdminDeletionRequests();}catch(err){say(err.message);}finally{b.disabled=false;}};}catch(e){node.textContent='Deletion requests unavailable: '+e.message;}}
async function loadAdminDataDeletionRequests(){const node=document.getElementById('adminDataDeletionList');if(!node)return;try{const {data,error}=await window.mastiSupabase.rpc('admin_list_user_data_deletion_requests');if(error)throw error;const rows=Array.isArray(data)?data:[];node.innerHTML=rows.length?rows.map(x=>'<article class="admin-application"><b>'+escapeHostText(x.display_name||'Member')+'</b><small>'+escapeHostText(x.email||'')+' · '+new Date(x.created_at).toLocaleString('en-IN')+'</small><p>Categories: '+escapeHostText((x.data_categories||[]).join(', '))+'</p><p>'+escapeHostText(x.reason||'No additional details')+'</p><label>Review status<select data-data-deletion-status="'+x.id+'"><option value="open" '+(x.status==='open'?'selected':'')+'>Open</option><option value="reviewing" '+(x.status==='reviewing'?'selected':'')+'>Reviewing</option><option value="completed" '+(x.status==='completed'?'selected':'')+'>Completed</option><option value="denied" '+(x.status==='denied'?'selected':'')+'>Denied</option></select></label><button class="pill-btn" data-save-data-deletion="'+x.id+'">Save status</button></article>').join(''):'<p class="owner-muted">No selected-data deletion requests.</p>';node.onclick=async e=>{const b=e.target.closest('[data-save-data-deletion]');if(!b)return;const id=b.dataset.saveDataDeletion,status=node.querySelector('[data-data-deletion-status="'+id+'"]')?.value;if(!status)return;b.disabled=true;try{const {data,error}=await window.mastiSupabase.rpc('admin_update_user_data_deletion_request',{p_request_id:id,p_status:status});if(error)throw error;if(!data)throw new Error('Request not found');say('Data deletion request status updated.');await loadAdminDataDeletionRequests();}catch(err){say(err.message);}finally{b.disabled=false;}};}catch(e){node.textContent='Data deletion requests unavailable: '+e.message;}}
async function loadMyDataDeletionRequests(){const status=document.getElementById('dataDeletionRequestStatus'),cancel=document.getElementById('cancelDataDeletionRequest');if(!status)return;try{const {data,error}=await window.mastiSupabase.rpc('get_my_data_deletion_requests');if(error)throw error;const rows=Array.isArray(data)?data:[];if(!rows.length){status.textContent='No selected-data deletion request submitted.';if(cancel)cancel.hidden=true;return;}const latest=rows[0];status.textContent='Latest request: '+latest.status+' · '+(latest.data_categories||[]).join(', ')+' · '+new Date(latest.created_at).toLocaleString('en-IN');if(cancel){cancel.hidden=!['open','reviewing'].includes(latest.status);cancel.dataset.requestId=latest.id;}}catch(e){status.textContent='Could not load request status: '+e.message;}}
async function submitMyDataDeletionRequest(){const status=document.getElementById('dataDeletionRequestStatus'),button=document.getElementById('submitDataDeletionRequest'),categories=Array.from(document.querySelectorAll('[data-data-delete-category]:checked')).map(x=>x.value),reason=document.getElementById('dataDeletionReason')?.value.trim()||null;if(!categories.length){if(status)status.textContent='Select at least one data category.';return;}if(button){button.disabled=true;button.textContent='Submitting…';}try{const {data,error}=await window.mastiSupabase.rpc('request_my_data_deletion',{p_categories:categories,p_reason:reason});if(error)throw error;if(status)status.textContent='Request submitted. Reference: '+String(data).slice(0,8)+'. Your account remains active; the request will be reviewed.';document.querySelectorAll('[data-data-delete-category]').forEach(x=>x.checked=false);const reasonField=document.getElementById('dataDeletionReason');if(reasonField)reasonField.value='';await loadMyDataDeletionRequests();}catch(e){if(status)status.textContent=e.message||'Could not submit request.';}finally{if(button){button.disabled=false;button.textContent='Submit data deletion request';}}}
async function loadMyDeletionRequest(){const status=document.getElementById('deleteRequestStatus'),cancel=document.getElementById('cancelDeletionRequest');if(!status)return;try{const {data,error}=await window.mastiSupabase.rpc('get_my_deletion_request');if(error)throw error;const row=Array.isArray(data)?data[0]:null;if(!row){status.textContent='No deletion request submitted.';return;}status.textContent='Latest request: '+row.status+' · '+new Date(row.created_at).toLocaleString('en-IN');if(cancel)cancel.hidden=!['open','reviewing'].includes(row.status);}catch(e){status.textContent='Could not load request status: '+e.message;}}
async function submitAccountDeletion(){const reason=document.getElementById('deleteReason')?.value.trim()||null,status=document.getElementById('deleteRequestStatus'),button=document.getElementById('requestAccountDeletion');if(button){button.disabled=true;button.textContent='Submitting…';}try{const {data,error}=await window.mastiSupabase.rpc('request_account_deletion',{p_reason:reason});if(error)throw error;if(status)status.textContent='Request submitted. Reference: '+String(data).slice(0,8)+'. Your account is not deleted yet.';await loadMyDeletionRequest();}catch(e){if(status)status.textContent=e.message||'Could not submit request.';}finally{if(button){button.disabled=false;button.textContent='Submit deletion request';}}}
async function submitMemberReport(targetId){const category=document.getElementById('reportCategory')?.value,message=document.getElementById('reportMessage')?.value.trim()||'',status=document.getElementById('reportStatus'),button=document.getElementById('submitUserReport');if(message.length<10||message.length>1000){status.textContent='Please enter 10–1000 characters.';return;}button.disabled=true;try{const {data,error}=await window.mastiSupabase.rpc('submit_user_report',{p_reported_user_id:targetId,p_category:category,p_message:message});if(error)throw error;status.textContent='Report submitted securely. Reference: '+String(data).slice(0,8);button.hidden=true;}catch(e){status.textContent=e.message||'Could not submit report.';}finally{button.disabled=false;}}

async function loadAdminFeedback(){
 const node=document.getElementById('adminFeedbackList');if(!node)return;node.textContent='Loading feedback…';
 try{
  const {data,error}=await window.mastiSupabase.rpc('admin_list_user_feedback');if(error)throw error;
  const rows=Array.isArray(data)?data:[];
  if(!rows.length){node.innerHTML='<p class="owner-muted">No feedback submissions yet.</p>';return;}
  const cards=await Promise.all(rows.map(async x=>{
   let screenshot='';
   if(x.screenshot_path){
    const {data:signed,error:signError}=await window.mastiSupabase.storage.from('payment-complaints').createSignedUrl(x.screenshot_path,900);
    if(!signError&&signed?.signedUrl)screenshot='<p><a href="'+escapeHostText(signed.signedUrl)+'" target="_blank" rel="noopener">View payment screenshot (15 min link)</a></p>';
    else screenshot='<p class="owner-muted">Screenshot link unavailable: '+escapeHostText(signError?.message||'Access denied')+'</p>';
   }
   const payment=x.category==='payment'?'<div class="owner-muted"><b>UTR:</b> '+escapeHostText(x.payment_utr||'—')+'<br><b>Payment date:</b> '+escapeHostText(x.payment_date||'—')+'<br><b>Payment time:</b> '+escapeHostText(x.payment_time||'—')+'</div>'+screenshot:'';
   return '<article class="admin-application"><div class="admin-feedback-head"><b>'+escapeHostText(x.display_name||'Member')+'</b><span class="gem-history-status '+(x.status==='resolved'?'paid':'')+'">'+escapeHostText(x.status)+'</span></div><small>'+escapeHostText(x.category)+' · '+new Date(x.created_at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})+'</small><p>'+escapeHostText(x.message)+'</p>'+payment+'<label>Update status<select data-feedback-status="'+x.id+'"><option value="open" '+(x.status==='open'?'selected':'')+'>Open</option><option value="reviewing" '+(x.status==='reviewing'?'selected':'')+'>Reviewing</option><option value="resolved" '+(x.status==='resolved'?'selected':'')+'>Resolved</option><option value="closed" '+(x.status==='closed'?'selected':'')+'>Closed</option></select></label><button class="pill-btn" type="button" data-save-feedback="'+x.id+'">Save status</button></article>';
  }));
  node.innerHTML=cards.join('');
  node.onclick=async e=>{const button=e.target.closest('[data-save-feedback]');if(!button)return;const id=button.dataset.saveFeedback,select=node.querySelector('[data-feedback-status="'+id+'"]');if(!select)return;button.disabled=true;button.textContent='Saving…';await updateAdminFeedback(id,select.value);};
 }catch(e){node.innerHTML='<p class="owner-muted">Feedback inbox unavailable: '+escapeHostText(e.message||'Please try again.')+'</p>';}
}
async function updateAdminFeedback(id,status){try{const {data,error}=await window.mastiSupabase.rpc('admin_update_user_feedback',{p_feedback_id:id,p_status:status});if(error)throw error;if(!data)throw new Error('Feedback record not found.');say('Feedback status updated.');await loadAdminFeedback();}catch(e){say('Could not update feedback: '+(e.message||'Please try again.'));}}

async function updateHostApplication(id,applicationStatus,verificationStatus){const msg=document.getElementById('adminPanelMessage');const client=window.mastiSupabase;if(!client||!msg)return;const {data:{user},error:userError}=await client.auth.getUser();if(userError||!user||user.id!=='0b239fc0-931b-4fb1-98a9-0b88e4ec8eed'||String(user.email||'').toLowerCase()!=='adityarajsingh2304@gmail.com'){msg.textContent='Access denied.';return;}const deviceId=localStorage.getItem('masti_owner_admin_device_id');const {data:deviceLock,error:deviceError}=await client.rpc('claim_owner_admin_device',{p_device_id:deviceId,p_device_label:'Masti Masala Pro Android'});if(deviceError||!deviceLock?.allowed){msg.textContent='Trusted owner device required.';return;}if(applicationStatus==='approved'&&verificationStatus==='verified'&&!document.querySelector('[data-id-check="'+id+'"]')?.checked){msg.textContent='Confirm that you personally checked the original age and identity documents first.';return;}const note=document.querySelector('[data-admin-note="'+id+'"]')?.value.trim()||null;msg.textContent='Saving review…';const {data,error}=await client.from('host_applications').update({application_status:applicationStatus,verification_status:verificationStatus,admin_note:note,reviewed_at:new Date().toISOString(),reviewed_by:user.id}).eq('id',id).select('id');if(error){msg.textContent='Update failed: '+error.message;return;}if(!data?.length){msg.textContent='No row updated. Check admin role and database policy.';return;}msg.textContent='Host status updated.';loadAdminPanel();}
screen.addEventListener('click',e=>{const b=e.target.closest('[data-admin-review]');if(b){updateHostApplication(b.dataset.adminReview,b.dataset.app,b.dataset.ver);}});
screen.addEventListener('click',async e=>{const b=e.target.closest('[data-host-contact-save]');if(!b)return;const client=window.mastiSupabase;if(!client)return;const {data:{user},error:userError}=await client.auth.getUser();if(userError||!user){say('Please log in again.');return;}const email=document.getElementById('hostUpdateEmail'),phone=document.getElementById('hostUpdatePhone');if(!email?.checkValidity()||!phone?.checkValidity()){say('Enter a valid email and phone number.');return;}b.disabled=true;b.textContent='Saving…';const {error}=await client.from('host_applications').update({contact_email:email.value.trim().toLowerCase(),contact_phone:phone.value.trim()}).eq('user_id',user.id);if(error){say('Could not save: '+error.message);b.disabled=false;b.textContent='Save Contact Details';return;}say('Contact details saved.');loadHostApplication();});
screen.addEventListener('click',async e=>{const mc=e.target.closest('[data-check-membership-order]');if(mc){const client=window.mastiSupabase,id=mc.dataset.checkMembershipOrder;mc.disabled=true;const {data:row,error}=await client.from('membership_orders').select('status,bonus_gems').eq('id',id).maybeSingle();mc.disabled=false;if(error){say('Could not check membership status.');return;}if(row?.status==='paid'){say('Membership verified! '+Number(row.bonus_gems||0).toLocaleString('en-IN')+' bonus Gems credited.');await refreshProfileCard();await loadMembershipPage();}else say('Still awaiting secure webhook confirmation. Do not pay again.');return;}const mb=e.target.closest('[data-buy-membership]');if(mb){await buyMembership(mb.dataset.buyMembership,mb);return;}const check=e.target.closest('[data-check-order]');if(check){const client=window.mastiSupabase,id=check.dataset.checkOrder;check.disabled=true;const {data:row,error}=await client.from('gem_payment_orders').select('status').eq('id',id).maybeSingle();check.disabled=false;if(error){say('Could not check payment status.');return;}if(row?.status==='paid'){say('Payment verified. Gems credited.');await refreshProfileCard();loadGemPackages();}else say('Payment confirmation is pending. Do not retry until your purchase status is checked.');return;}const upiSubmit=e.target.closest('[data-submit-upi]');if(upiSubmit){await submitManualUpiReference(upiSubmit.dataset.submitUpi,upiSubmit);return;}const b=e.target.closest('[data-buy-gem]');if(b){await buyGemPackage(b.dataset.buyGem,b);return;}});
screen.addEventListener('click',async e=>{const b=e.target.closest('[data-save-host-rate]');if(!b)return;const client=window.mastiSupabase;const {data:{user},error:userError}=await client.auth.getUser();if(userError||!user||user.app_metadata?.role!=='admin'){say('Admin access required.');return;}const hostId=b.dataset.saveHostRate;const input=document.querySelector('[data-host-rate="'+hostId+'"]');const rate=Number(input?.value);if(!Number.isInteger(rate)||rate<1800||rate>25000){say('Enter a rate from 1,800 to 25,000 Gems/min.');return;}b.disabled=true;b.textContent='Saving…';const {error}=await client.from('host_rate_settings').upsert({host_user_id:hostId,rate_gems_per_minute:rate,updated_at:new Date().toISOString(),updated_by:user.id},{onConflict:'host_user_id'});if(error){say('Rate save failed: '+error.message);b.disabled=false;b.textContent='Save host rate';return;}say('Host rate saved.');loadAdminPanel();});

async function loadLevelProgress(){
 const summary=document.getElementById('levelProgressSummary'),list=document.getElementById('levelThresholdList');
 if(!summary||!list)return;
 const client=window.mastiSupabase;
 if(!client){summary.textContent='Please log in to view your level.';return;}
 const {data:{user},error}=await client.auth.getUser();
 if(error||!user){summary.textContent='Please log in to view your level.';return;}
 const [{data:profile,error:profileError},{data:progress,error:progressError}]=await Promise.all([
  client.from('profiles').select('level,is_owner').eq('id',user.id).maybeSingle(),
  client.from('level_progress').select('level_points').eq('user_id',user.id).maybeSingle()
 ]);
 if(profileError||progressError){summary.textContent='Unable to load level progress right now.';return;}
 const thresholds=[14400,48600,144000,486000,1440000,4860000,14400000,48600000,144000000,288000000,576000000,1152000000,2304000000,4608000000];
 const points=Math.max(0,Number(progress?.level_points||0));
 const level=profile?.is_owner?15:Math.min(15,Math.max(1,Number(profile?.level||1)));
 const next=thresholds[level-1]||null;
 const previous=level<=1?0:(thresholds[level-2]||0);
 const span=next===null?0:Math.max(1,next-previous);
 const earned=Math.max(0,points-previous);
 const percent=next===null?100:Math.min(100,Math.max(0,earned/span*100));
 const remaining=next===null?0:Math.max(0,next-points);
 summary.innerHTML='<div class="level-badge-wrap"><div class="level-badge"><span>✦</span><b>LV</b><strong>'+level+'</strong></div><div class="level-numbers"><small>YOUR CURRENT RANK</small><strong>LEVEL '+level+'</strong><span>'+points.toLocaleString('en-IN')+' EXP earned</span></div></div><div class="level-progress-head"><b>Progress to Level '+(level<15?level+1:'MAX')+'</b><strong>'+Math.round(percent)+'%</strong></div><div class="level-progress-track"><span style="width:'+percent+'%"></span></div><div class="level-progress-foot"><span>'+points.toLocaleString('en-IN')+' EXP</span><span>'+(next===null?'Maximum level reached':remaining.toLocaleString('en-IN')+' EXP to go')+'</span></div>'+(profile?.is_owner?'<p class="owner-muted">Owner account · fixed maximum Level 15</p>':'');
 list.innerHTML='<h3>Level milestones</h3>'+thresholds.map((v,i)=>{const target=i+2;const done=level>=target;return '<div class="level-milestone '+(done?'completed':'')+'"><span class="milestone-icon">'+(done?'✓':'✦')+'</span><div><b>Level '+target+'</b><small>'+v.toLocaleString('en-IN')+' EXP required</small></div><strong>'+(done?'Unlocked':'Locked')+'</strong></div>';}).join('');
}

async function loadMembershipPage(){
 const client=window.mastiSupabase,status=document.getElementById('membershipCurrentStatus');if(!client||!status)return;
 const {data:{user},error:userError}=await client.auth.getUser();if(userError||!user){status.textContent='Please sign in to view membership.';return;}
 const {data,error}=await client.rpc('get_my_membership');if(error){status.textContent='Membership status unavailable.';return;}
 const tier=Number(data?.tier||0);status.innerHTML=tier?'<b class="'+(tier===2?'svip':'vip')+'">'+(tier===2?'♛ SVIP ACTIVE':'👑 VIP ACTIVE')+'</b><span>Valid until '+new Date(data.expires_at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})+'</span><small>'+((data.benefits||[]).map(escapeHostText).join(' · '))+'</small>':'<b>No active membership</b><span>Choose VIP or SVIP below.</span>';
 let history=document.getElementById('membershipPaymentHistory');if(!history){history=document.createElement('div');history.id='membershipPaymentHistory';history.className='membership-payment-history';document.querySelector('.monthly-page,.membership-page')?.append(history);}
 const {data:orders,error:historyError}=await client.from('membership_orders').select('id,plan_id,amount_paise,bonus_gems,status,manual_upi_reference,created_at').eq('user_id',user.id).order('created_at',{ascending:false}).limit(8);
 if(historyError){history.textContent='Payment history unavailable.';return;}
 history.innerHTML='<h3>Membership payment history</h3>'+(orders?.length?orders.map(o=>'<article class="gem-history-row"><div><b>'+escapeHostText(o.plan_id==='svip_30d'?'SVIP':'VIP')+' · ₹'+(Number(o.amount_paise||0)/100)+'</b><small>'+Number(o.bonus_gems||0).toLocaleString('en-IN')+' bonus Gems · '+(o.manual_upi_reference?'UTR '+escapeHostText(o.manual_upi_reference):'')+'</small></div><span class="gem-history-status '+(o.status==='paid'?'paid':'created')+'">'+(o.status==='paid'?'Active / Paid':'Awaiting owner verification')+'</span></article>').join(''):'<p class="owner-muted">No membership payments yet.</p>');
}
async function buyMembership(planId,button){
 const client=window.mastiSupabase;if(!client){say('Please sign in first.');return;}
 const plans={vip_30d:{name:'VIP',amount:199,bonus:15800},svip_30d:{name:'SVIP',amount:499,bonus:25800}},plan=plans[planId];if(!plan){say('Invalid membership plan.');return;}
 const {data:{user},error:userError}=await client.auth.getUser();if(userError||!user){say('Please sign in again.');return;}
 const card=button.closest('.monthly-plan-card,.membership-page');if(!card)return;
 let area=card.querySelector('.membership-upi-area');if(!area){area=document.createElement('div');area.className='membership-upi-area';area.innerHTML='<p>Pay directly to <b>mastimasalapro001@axl</b> using any UPI app. Enter the UPI transaction reference after payment. Membership activates only after owner verification.</p><label>UPI transaction reference<input class="membership-upi-reference" type="text" minlength="8" maxlength="30" autocomplete="off" placeholder="Enter UTR / UPI reference"></label><button type="button" class="pill-btn membership-submit-upi">Submit for verification</button><p class="membership-upi-status" aria-live="polite"></p>';card.append(area);}
 area.hidden=false;area.querySelector('.membership-upi-status').textContent='Opening UPI app…';
 const uri='upi://pay?pa=mastimasalapro001%40axl&pn=Masti%20Masala%20Pro&am='+plan.amount+'&cu=INR&tn='+encodeURIComponent('Masti Masala Pro '+plan.name+' Membership');
 window.location.href=uri;
 const submit=area.querySelector('.membership-submit-upi');submit.onclick=async()=>{const ref=area.querySelector('.membership-upi-reference').value.trim();if(ref.length<8||ref.length>30){say('Enter a valid UPI reference (8–30 characters).');return;}submit.disabled=true;submit.textContent='Submitting…';const {data:orderId,error}=await client.rpc('submit_manual_membership_payment',{p_plan_id:planId,p_upi_reference:ref});submit.disabled=false;submit.textContent='Submit for verification';if(error){area.querySelector('.membership-upi-status').textContent=error.message||'Could not submit reference.';return;}area.querySelector('.membership-upi-status').textContent='Submitted. Your '+plan.name+' membership and '+plan.bonus.toLocaleString('en-IN')+' bonus Gems will activate after the owner verifies the payment in the bank/UPI account.';say('Payment reference submitted for owner verification.');await loadMembershipPage();};
 area.scrollIntoView({behavior:'smooth',block:'center'});
}
async function loadGemPackages(){
 const msg=document.getElementById('gemPackageMessage'),list=document.getElementById('gemPackageList'),client=window.mastiSupabase;
 if(!msg||!list)return;if(!client){msg.textContent='Please log in to view recharge packages.';return;}
 msg.textContent='Loading UPI recharge options…';list.innerHTML='';
 const {data:{user},error:userError}=await client.auth.getUser();if(userError||!user){msg.textContent='Please log in again to recharge Gems.';return;}
 const [{data:packages,error},{data:wallet},{data:history,error:historyError}]=await Promise.all([
  client.from('gem_packages').select('id,price_inr,gems,display_order,available_from_day').eq('is_active',true).order('display_order'),
  client.from('gem_wallets').select('balance_gems').eq('user_id',user.id).maybeSingle(),
  client.from('gem_payment_orders').select('id,amount_paise,gems,status,created_at,paid_at,payment_provider,manual_upi_reference').eq('user_id',user.id).order('created_at',{ascending:false}).limit(10)
 ]);
 if(error){msg.textContent='Unable to load packages. '+error.message;return;}if(!packages?.length){msg.textContent='No recharge packages are available right now.';return;}
 msg.textContent='Your balance: '+Number(wallet?.balance_gems||0).toLocaleString('en-IN')+' Gems · Direct UPI payment';
 list.innerHTML=packages.map(pack=>'<article class="gem-package-card"><strong>'+Number(pack.gems).toLocaleString('en-IN')+' Gems</strong><b>₹'+Number(pack.price_inr||0).toLocaleString('en-IN')+'</b><button type="button" data-buy-gem="'+escapeHostText(pack.id)+'">Pay with UPI</button><div class="upi-submit-area" data-upi-area="'+escapeHostText(pack.id)+'" hidden><small>Pay to mastimasalapro001@axl using PhonePe or another UPI app. Return here and enter the transaction reference.</small><label>UPI transaction reference<input type="text" inputmode="text" maxlength="30" minlength="8" placeholder="Enter UTR / UPI reference" data-upi-reference="'+escapeHostText(pack.id)+'"></label><button type="button" data-submit-upi="'+escapeHostText(pack.id)+'">Submit payment for verification</button></div></article>').join('');
 const historyNode=document.getElementById('gemPaymentHistory');if(!historyNode)return;
 if(historyError){historyNode.textContent='Payment history is temporarily unavailable.';return;}
 if(!history?.length){historyNode.innerHTML='<p class="owner-muted">No payment transactions yet.</p>';return;}
 const labels={paid:'Successful',created:'Awaiting owner verification',failed:'Failed',refunded:'Refunded'};
 historyNode.innerHTML=history.map(row=>{const status=['paid','created','failed','refunded'].includes(row.status)?row.status:'created';const date=row.created_at?new Date(row.created_at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'}):'Date unavailable';return '<article class="gem-history-row"><div class="gem-history-main"><b>₹'+(Number(row.amount_paise||0)/100).toLocaleString('en-IN',{maximumFractionDigits:2})+'</b><small>'+Number(row.gems||0).toLocaleString('en-IN')+' Gems · '+date+(row.manual_upi_reference?' · UTR '+escapeHostText(row.manual_upi_reference):'')+'</small></div><span class="gem-history-status '+status+'">'+(labels[status]||'Pending')+'</span></article>';}).join('');
}
async function buyGemPackage(packageId,button){
 const area=document.querySelector('[data-upi-area="'+CSS.escape(packageId)+'"]');if(area){area.hidden=false;area.scrollIntoView({behavior:'smooth',block:'center'});}
 const card=button.closest('.gem-package-card'),amount=card?.querySelector('b')?.textContent?.replace(/[^0-9.]/g,'')||'0';
 const uri='upi://pay?pa=mastimasalapro001%40axl&pn=Masti%20Masala%20Pro&am='+encodeURIComponent(amount)+'&cu=INR&tn='+encodeURIComponent('Masti Masala Pro Gems '+packageId);
 window.location.href=uri;
}
async function submitManualUpiReference(packageId,button){
 const input=document.querySelector('[data-upi-reference="'+CSS.escape(packageId)+'"]'),reference=String(input?.value||'').trim();
 if(reference.length<8||reference.length>30){say('Enter a valid UPI transaction reference (8–30 characters).');return;}
 const client=window.mastiSupabase;if(!client){say('Please sign in first.');return;}
 button.disabled=true;button.textContent='Submitting…';
 const {error}=await client.rpc('submit_manual_gem_payment',{p_package_id:packageId,p_upi_reference:reference});
 button.disabled=false;button.textContent='Submit payment for verification';
 if(error){say(error.message||'Could not submit payment reference.');return;}
 say('Reference submitted. Gems will be credited only after the owner verifies the actual payment.');
 await loadGemPackages();
}
let deferredInstallPrompt=null;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstallPrompt=event;const btn=document.getElementById('installAppBtn');if(btn)btn.hidden=false;});
window.addEventListener('appinstalled',()=>{deferredInstallPrompt=null;const btn=document.getElementById('installAppBtn');if(btn)btn.hidden=true;say('Masti Masala Pro installed successfully.');});
document.getElementById('installAppBtn')?.addEventListener('click',async()=>{if(!deferredInstallPrompt){say('Open browser menu and choose Add to Home screen.');return;}deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;const btn=document.getElementById('installAppBtn');if(btn)btn.hidden=true;});


// v176 — smarter, data-grounded creator discovery (keeps existing Supabase actions).
async function loadHomeCreators(){
 const node=document.getElementById('homeCreatorList');if(!node)return;
 node.innerHTML='<p class="owner-muted">Finding creators for you…</p>';
 try{
  const c=window.mastiSupabase,u=await getCurrentUser();
  const [{data:profiles,error},{data:rels,error:relError},{data:apps,error:appError},{data:me},{data:liveResult}]=await Promise.all([
   c.from('profiles').select('id,display_name,region,spoken_languages,avatar_url,created_at,account_type,level').neq('id',u.id).order('created_at',{ascending:false}).limit(60),
   c.from('user_follows').select('following_id').eq('follower_id',u.id),
   c.from('host_applications').select('user_id,application_status,verification_status,gender').eq('application_status','approved').eq('verification_status','verified'),
   c.from('profiles').select('region,spoken_languages').eq('id',u.id).maybeSingle(),
   callLiveApi({action:'list_live'}).catch(()=>({rooms:[]}))
  ]);
  if(error)throw error;if(relError)throw relError;if(appError)throw appError;
  const followed=new Set((rels||[]).map(x=>x.following_id));
  const verifiedHosts=new Set((apps||[]).filter(x=>x.gender==='female').map(x=>x.user_id));
  const liveMap=new Map(((liveResult&&liveResult.rooms)||[]||[]).map(r=>[r.host_user_id,r]));
  const myRegion=String(me?.region||'').trim().toLowerCase();
  const myLanguages=(me?.spoken_languages||[]).map(x=>String(x).toLowerCase());
  let list=(profiles||[]).filter(p=>homeRegionFilter==='all'||!homeRegionFilter||(p.region||'').toLowerCase().includes(homeRegionFilter.toLowerCase()));
  if(homeTagFilter==='following')list=list.filter(p=>followed.has(p.id));
  if(homeLanguageFilter!=='all')list=list.filter(p=>(p.spoken_languages||[]).some(lang=>String(lang).toLowerCase()===homeLanguageFilter.toLowerCase()));
  if(homeCategoryState==='live')list=list.filter(p=>liveMap.has(p.id));
  const score=p=>{
   const sameRegion=!!myRegion&&(p.region||'').trim().toLowerCase()===myRegion;
   const sharedLanguage=(p.spoken_languages||[]).some(x=>myLanguages.includes(String(x).toLowerCase()));
   return (liveMap.has(p.id)?1000:0)+(verifiedHosts.has(p.id)?150:0)+(sameRegion?40:0)+(sharedLanguage?30:0)+(followed.has(p.id)?20:0)+Math.min(Number(p.level||1),100);
  };
  if(homeCategoryState==='match')list.sort((a,b)=>score(b)-score(a));
  else if(homeTagFilter==='new')list.sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  else if(homeTagFilter==='popular')list.sort((a,b)=>Number(b.level||1)-Number(a.level||1)||score(b)-score(a));
  else list.sort((a,b)=>score(b)-score(a));
  if(!list.length){node.innerHTML='<div class="home-no-creators"><span>✦</span><b>No creators found</b><small>Try changing your language or region filters.</small></div>';return;}
  node.innerHTML=list.map(p=>{
   const room=liveMap.get(p.id),name=escapeLiveText(p.display_name||'Creator');
   const photo=p.avatar_url?c.storage.from('avatars').getPublicUrl(p.avatar_url).data.publicUrl:'';
   const live=!!room,host=verifiedHosts.has(p.id);
   const sameRegion=!!myRegion&&(p.region||'').trim().toLowerCase()===myRegion;
   const sharedLanguage=(p.spoken_languages||[]).some(x=>myLanguages.includes(String(x).toLowerCase()));
   const reason=live?'LIVE NOW':host?'VERIFIED HOST':sameRegion?'YOUR REGION':sharedLanguage?'SAME LANGUAGE':'MEMBER';
   return '<article class="reference-creator-card"><button class="reference-creator-photo" type="button" data-open-creator="'+p.id+'">'+(photo?'<img src="'+escapeLiveText(photo)+'" alt="'+name+'" loading="lazy">':'<span class="reference-avatar-fallback"><i>✦</i><b>'+escapeLiveText((p.display_name||'M').trim().charAt(0).toUpperCase())+'</b></span>')+'<span class="reference-card-badge '+(live?'live':host?'host':'online')+'">'+(live?'● LIVE':host?'HOST':'CREATOR')+'</span>'+(live?'<span class="reference-watch">Watch Live</span>':'')+'</button><div class="reference-creator-meta"><b>'+name+'</b><small>'+escapeLiveText(p.region||'Masti Masala member')+' · '+reason+'</small><div class="reference-creator-actions"><button type="button" data-follow-user="'+p.id+'" data-followed="'+(followed.has(p.id)?'yes':'no')+'">'+(followed.has(p.id)?'Following':'Follow')+'</button><button type="button" data-open-creator="'+p.id+'">Profile</button></div></div></article>';
  }).join('');
 }catch(e){node.innerHTML='<div class="home-no-creators"><b>Creator list unavailable</b><small>'+escapeLiveText(e.message||'Please try again later.')+'</small></div>';}
}


// v177 — ensure the initial Discover screen is rendered on fresh app startup.
(function initMastiMasalaHome(){
  const start=()=>{
    try {
      if (typeof render === 'function' && document.getElementById('screen')) render('feed');
    } catch (error) {
      console.error('Masti Masala Pro startup render failed:', error);
      const root=document.getElementById('screen');
      if(root) root.innerHTML='<div class="home-no-creators"><b>Discover could not load</b><small>Please close and reopen the app. If this continues, contact support.</small></div>';
    }
  };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
