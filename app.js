// ADMIN_UID is Michael's Firebase Auth UID. Google sign-in must be enabled,
// and michaelrippe.github.io must be an authorized domain. Only this UID can write.
var ADMIN_UID="cl98lGHlG5Rs4BEaPDaerl1U1QN2";
firebase.initializeApp({apiKey:"AIzaSyC8UvEYET3uXzDNHBuOz_PoQj-pLUFEHDs",authDomain:"mlbtl26.firebaseapp.com",databaseURL:"https://mlbtl26-default-rtdb.firebaseio.com",projectId:"mlbtl26",storageBucket:"mlbtl26.firebasestorage.app",messagingSenderId:"609988607987",appId:"1:609988607987:web:7aaf6f783aad1392995c86"});
var DB=firebase.database(),GAME=DB.ref("game"),AUTH=firebase.auth();
var ALL_TEAMS=["Angels","Astros","Athletics","Blue Jays","Braves","Brewers","Cardinals","Cubs","Diamondbacks","Dodgers","Giants","Guardians","Mariners","Marlins","Mets","Nationals","Orioles","Padres","Phillies","Pirates","Rangers","Rays","Red Sox","Reds","Rockies","Royals","Tigers","Twins","White Sox","Yankees"];
var MNAMES=["G$","Swaggy","Gainzy","Ripcity"];
var MGR_COLORS={"G$":"#2563EB","Swaggy":"#DC2626","Gainzy":"#059669","Ripcity":"#7C3AED"};
var CREST={
  "G$":{letter:"G",fill:"#000000",ink:"#A5ACAF"},
  "Ripcity":{letter:"R",fill:"#C4B5E8",ink:"#1A1408"},
  "Gainzy":{letter:"S",fill:"#D3BC8D",ink:"#1A1A1A"},
  "Swaggy":{letter:"T",fill:"#FB4F14",ink:"#1A1A1A"}
};
function kickoffCT(iso){
  var d=new Date(iso);
  if(isNaN(d.getTime()))return "";
  return d.toLocaleTimeString("en-US",{timeZone:"America/Chicago",hour:"numeric",minute:"2-digit"})+" CT";
}
function ownerOf(team,managers){
  if(!team||!managers)return "";
  for(var i=0;i<managers.length;i++){
    var teams=managers[i].teams||[];
    if(teams.indexOf(team)>=0)return managers[i].name||"";
  }
  return "";
}
function dailyWinMap(ranked){
  var out={};
  if(seasonPhase()!=="live"||!ranked)return out;
  var today=new Date().toISOString().slice(0,10);
  var stored=null;
  try{stored=JSON.parse(localStorage.getItem("mlbtl26-daywins")||"null")}catch(e){stored=null}
  var current={};
  ranked.forEach(function(m){current[m.name]=m.s&&m.s.tw||0});
  var baseline=null;
  if(stored&&stored.date===today)baseline=stored.baseline||null;
  else if(stored&&stored.wins)baseline=stored.wins;
  if(baseline){
    ranked.forEach(function(m){
      var delta=(current[m.name]||0)-(baseline[m.name]||0);
      if(delta>0)out[m.name]=delta;
    });
  }
  try{localStorage.setItem("mlbtl26-daywins",JSON.stringify({date:today,baseline:baseline||current,wins:current}))}catch(e){}
  return out;
}
var TEAM_COLORS={"Angels":"#BA0021","Astros":"#EB6E1F","Athletics":"#003831","Blue Jays":"#134A8E","Braves":"#CE1141","Brewers":"#12284B","Cardinals":"#C41E3A","Cubs":"#0E3386","Diamondbacks":"#A71930","Dodgers":"#005A9C","Giants":"#FD5A1E","Guardians":"#00385D","Mariners":"#0C2C56","Marlins":"#00A3E0","Mets":"#002D72","Nationals":"#AB0003","Orioles":"#DF4601","Padres":"#2F241D","Phillies":"#E81828","Pirates":"#FDB827","Rangers":"#003278","Rays":"#092C5C","Red Sox":"#BD3039","Reds":"#C6011F","Rockies":"#333366","Royals":"#004687","Tigers":"#0C2340","Twins":"#002B5C","White Sox":"#27251F","Yankees":"#003087"};
var LOGOS={"Angels":"https://a.espncdn.com/i/teamlogos/mlb/500/laa.png","Astros":"https://a.espncdn.com/i/teamlogos/mlb/500/hou.png","Athletics":"https://a.espncdn.com/i/teamlogos/mlb/500/oak.png","Blue Jays":"https://a.espncdn.com/i/teamlogos/mlb/500/tor.png","Braves":"https://a.espncdn.com/i/teamlogos/mlb/500/atl.png","Brewers":"https://a.espncdn.com/i/teamlogos/mlb/500/mil.png","Cardinals":"https://a.espncdn.com/i/teamlogos/mlb/500/stl.png","Cubs":"https://a.espncdn.com/i/teamlogos/mlb/500/chc.png","Diamondbacks":"https://a.espncdn.com/i/teamlogos/mlb/500/ari.png","Dodgers":"https://a.espncdn.com/i/teamlogos/mlb/500/lad.png","Giants":"https://a.espncdn.com/i/teamlogos/mlb/500/sf.png","Guardians":"https://a.espncdn.com/i/teamlogos/mlb/500/cle.png","Mariners":"https://a.espncdn.com/i/teamlogos/mlb/500/sea.png","Marlins":"https://a.espncdn.com/i/teamlogos/mlb/500/mia.png","Mets":"https://a.espncdn.com/i/teamlogos/mlb/500/nym.png","Nationals":"https://a.espncdn.com/i/teamlogos/mlb/500/wsh.png","Orioles":"https://a.espncdn.com/i/teamlogos/mlb/500/bal.png","Padres":"https://a.espncdn.com/i/teamlogos/mlb/500/sd.png","Phillies":"https://a.espncdn.com/i/teamlogos/mlb/500/phi.png","Pirates":"https://a.espncdn.com/i/teamlogos/mlb/500/pit.png","Rangers":"https://a.espncdn.com/i/teamlogos/mlb/500/tex.png","Rays":"https://a.espncdn.com/i/teamlogos/mlb/500/tb.png","Red Sox":"https://a.espncdn.com/i/teamlogos/mlb/500/bos.png","Reds":"https://a.espncdn.com/i/teamlogos/mlb/500/cin.png","Rockies":"https://a.espncdn.com/i/teamlogos/mlb/500/col.png","Royals":"https://a.espncdn.com/i/teamlogos/mlb/500/kc.png","Tigers":"https://a.espncdn.com/i/teamlogos/mlb/500/det.png","Twins":"https://a.espncdn.com/i/teamlogos/mlb/500/min.png","White Sox":"https://a.espncdn.com/i/teamlogos/mlb/500/chw.png","Yankees":"https://a.espncdn.com/i/teamlogos/mlb/500/nyy.png"};
function toArr(v){if(!v)return[];if(Array.isArray(v))return v;return Object.values(v)}
function cPicks(v){if(!v)return[[],[],[],[]];var a=Array.isArray(v)?v:Object.keys(v).sort().map(function(k){return v[k]});while(a.length<4)a.push([]);return a.map(function(x){return toArr(x).filter(function(t){return t!=="_"})})}
function cMgrs(v){if(!v)return MNAMES.map(function(n){return{name:n,teams:[],wsPick:""}});var a=Array.isArray(v)?v:Object.values(v);return a.map(function(m){return{name:m.name||"",teams:toArr(m.teams).filter(function(x){return x!=="_"}),wsPick:m.wsPick||""}})}
function cRecs(v){var o={};ALL_TEAMS.forEach(function(t){o[t]=(v&&v[t])?{w:v[t].w||0,l:v[t].l||0}:{w:0,l:0}});return o}
function cOrd(v){if(!v||v==="none")return null;if(Array.isArray(v))return v;return Object.values(v)}
function cDM(v){if(!v)return[].concat(MNAMES);return Array.isArray(v)?v:Object.values(v)}
function norm(d){if(!d)d={};return{managers:cMgrs(d.managers),records:cRecs(d.records),draftMode:!!d.draftMode,draftRound:d.draftRound||0,draftPick:d.draftPick||0,draftManagers:cDM(d.draftManagers),draftPicks:cPicks(d.draftPicks),draftOrder:cOrd(d.draftOrder),draftLocked:!!d.draftLocked,namesLocked:!!d.namesLocked,prevRankings:d.prevRankings||null,prevRankingsDate:d.prevRankingsDate||""}}
function defData(){var r={};ALL_TEAMS.forEach(function(t){r[t]={w:0,l:0}});return{managers:MNAMES.map(function(n){return{name:n,teams:["_"],wsPick:""}}),records:r,draftMode:false,draftRound:0,draftPick:0,draftManagers:[].concat(MNAMES),draftPicks:[["_"],["_"],["_"],["_"]],draftOrder:"none",draftLocked:false,namesLocked:false,prevRankings:null,prevRankingsDate:""}}
// Firebase keys can't contain . # $ / [ ] - sanitize manager names for use as keys
function fbKey(name){return(name||"").replace(/[.#$/\[\]]/g,"_")}
function fbKeyReverse(key,names){return names.find(function(n){return fbKey(n)===key})||key}

// Regular season: Opening Day Mar 25, 2026 through the final day Sep 27, 2026.
var SEASON_START=new Date("2026-03-25T00:00:00-04:00");
var SEASON_END=new Date("2026-09-27T23:59:59-04:00");
function seasonPhase(now){
  now=now||new Date();
  if(now<SEASON_START)return "pre";
  if(now>=SEASON_END)return "final";
  return "live";
}
function seasonLengthDays(){return Math.floor((SEASON_END-SEASON_START)/864e5)}
function seasonDayCount(now){
  now=now||new Date();
  var total=seasonLengthDays();
  var day=Math.floor((now-SEASON_START)/864e5)+1;
  if(day<1)day=1;
  if(day>total)day=total;
  return {day:day,total:total};
}
function seasonProgressPct(records,now){
  now=now||new Date();
  var phase=seasonPhase(now);
  if(phase==="final")return 100;
  if(phase==="pre")return 0;
  var gp=0,n=0;
  if(records){
    ALL_TEAMS.forEach(function(t){
      var r=records[t];
      if(!r)return;
      gp+=(r.w||0)+(r.l||0);
      n++;
    });
  }
  if(n&&gp>0)return Math.max(0,Math.min(100,Math.round(gp/(n*162)*100)));
  var span=SEASON_END-SEASON_START;
  return Math.max(0,Math.min(100,Math.round(Math.min(1,Math.max(0,(now-SEASON_START)/span))*100)));
}
function paintStatusStrip(records,lastSync,syncing){
  var strip=document.getElementById("status-strip");
  if(!strip)return;
  var phase=seasonPhase();
  var pct=seasonProgressPct(records);
  strip.setAttribute("data-phase",phase);
  var dot=document.getElementById("status-dot");
  if(dot)dot.classList.toggle("live",phase==="live");
  var label=document.getElementById("status-phase");
  if(label)label.textContent=phase==="final"?"FINAL · 2026 Season":phase==="live"?"LIVE · 2026":"SOON · 2026";
  var fill=document.getElementById("status-fill");
  if(fill)fill.style.width=pct+"%";
  var pctEl=document.getElementById("status-pct");
  if(pctEl)pctEl.textContent=pct+"%";
  var track=strip.querySelector(".status-track");
  if(track)track.setAttribute("aria-valuenow",String(pct));
  var time=document.getElementById("status-time");
  if(!time)return;
  if(phase==="final")time.textContent="Season Final";
  else if(phase==="pre")time.textContent="Starts Mar 25";
  else if(syncing)time.textContent="Syncing…";
  else if(lastSync)time.textContent="Updated "+lastSync;
  else time.textContent="Live MLB";
}

// StatsAPI standings return short team.name values ("D-backs", "Yankees") plus team.id.
// Full names ("Arizona Diamondbacks") are kept so either form resolves. Ids are authoritative.
var MLB_ID_MAP={108:"Angels",109:"Diamondbacks",110:"Orioles",111:"Red Sox",112:"Cubs",113:"Reds",114:"Guardians",115:"Rockies",116:"Tigers",117:"Astros",118:"Royals",119:"Dodgers",120:"Nationals",121:"Mets",133:"Athletics",134:"Pirates",135:"Padres",136:"Mariners",137:"Giants",138:"Cardinals",139:"Rays",140:"Rangers",141:"Blue Jays",142:"Twins",143:"Phillies",144:"Braves",145:"White Sox",146:"Marlins",147:"Yankees",158:"Brewers"};
var MLB_ABBR_MAP={"ARI":"Diamondbacks","AZ":"Diamondbacks","ATL":"Braves","BAL":"Orioles","BOS":"Red Sox","CHC":"Cubs","CHW":"White Sox","CWS":"White Sox","CIN":"Reds","CLE":"Guardians","COL":"Rockies","DET":"Tigers","HOU":"Astros","KC":"Royals","KCR":"Royals","LAA":"Angels","LAD":"Dodgers","MIA":"Marlins","MIL":"Brewers","MIN":"Twins","NYM":"Mets","NYY":"Yankees","ATH":"Athletics","OAK":"Athletics","PHI":"Phillies","PIT":"Pirates","SD":"Padres","SDP":"Padres","SF":"Giants","SFG":"Giants","SEA":"Mariners","STL":"Cardinals","TB":"Rays","TBR":"Rays","TEX":"Rangers","TOR":"Blue Jays","WSH":"Nationals","WAS":"Nationals","WSN":"Nationals"};
var MLB_NAME_MAP={"Los Angeles Angels":"Angels","Houston Astros":"Astros","Athletics":"Athletics","Oakland Athletics":"Athletics","A's":"Athletics","Toronto Blue Jays":"Blue Jays","Atlanta Braves":"Braves","Milwaukee Brewers":"Brewers","St. Louis Cardinals":"Cardinals","Chicago Cubs":"Cubs","Arizona Diamondbacks":"Diamondbacks","D-backs":"Diamondbacks","Dbacks":"Diamondbacks","Arizona D-backs":"Diamondbacks","Los Angeles Dodgers":"Dodgers","San Francisco Giants":"Giants","Cleveland Guardians":"Guardians","Seattle Mariners":"Mariners","Miami Marlins":"Marlins","New York Mets":"Mets","Washington Nationals":"Nationals","Baltimore Orioles":"Orioles","San Diego Padres":"Padres","Philadelphia Phillies":"Phillies","Pittsburgh Pirates":"Pirates","Texas Rangers":"Rangers","Tampa Bay Rays":"Rays","Boston Red Sox":"Red Sox","Cincinnati Reds":"Reds","Colorado Rockies":"Rockies","Kansas City Royals":"Royals","Detroit Tigers":"Tigers","Minnesota Twins":"Twins","Chicago White Sox":"White Sox","New York Yankees":"Yankees"};
function resolveMLBTeam(team){
  if(!team)return "";
  if(team.id!=null&&MLB_ID_MAP[team.id])return MLB_ID_MAP[team.id];
  var abbr=String(team.abbreviation||team.abbrev||"").toUpperCase();
  if(abbr&&MLB_ABBR_MAP[abbr])return MLB_ABBR_MAP[abbr];
  var names=[team.name,team.teamName,team.shortName,team.shortDisplayName,team.displayName,team.clubName];
  if(team.location&&team.teamName)names.push(team.location+" "+team.teamName);
  if(team.location&&team.name)names.push(team.location+" "+team.name);
  for(var i=0;i<names.length;i++){
    var n=names[i];
    if(!n)continue;
    if(MLB_NAME_MAP[n])return MLB_NAME_MAP[n];
    if(ALL_TEAMS.indexOf(n)>=0)return n;
  }
  return "";
}

function fetchMLBStandings(){
  // ESPN API - supports CORS, no API key needed. Pin 2026 so the offseason does not roll to the next year.
  return fetch("https://site.api.espn.com/apis/v2/sports/baseball/mlb/standings?season=2026")
    .then(function(r){if(!r.ok)throw new Error("ESPN fail");return r.json()})
    .then(function(data){
      var records={};
      ALL_TEAMS.forEach(function(t){records[t]={w:0,l:0}});
      if(data&&data.children){
        data.children.forEach(function(conf){
          (conf.standings&&conf.standings.entries||[]).forEach(function(entry){
            var mapped=resolveMLBTeam(entry.team||{});
            if(mapped&&records[mapped]!==undefined){
              var w=0,l=0;
              (entry.stats||[]).forEach(function(s){
                if(s.name==="wins")w=parseInt(s.value)||0;
                if(s.name==="losses")l=parseInt(s.value)||0;
              });
              records[mapped]={w:w,l:l};
            }
          });
        });
      }
      return records;
    })
    .catch(function(err){
      console.log("ESPN API failed, trying MLB Stats API:",err);
      return fetch("https://statsapi.mlb.com/api/v1/standings?leagueId=103,104&season=2026&standingsTypes=regularSeason")
        .then(function(r){return r.json()})
        .then(function(data){
          var records={};
          ALL_TEAMS.forEach(function(t){records[t]={w:0,l:0}});
          if(data&&data.records){
            data.records.forEach(function(div){
              (div.teamRecords||[]).forEach(function(tr){
                var mapped=resolveMLBTeam(tr.team||{});
                if(mapped&&records[mapped]!==undefined){records[mapped]={w:tr.wins||0,l:tr.losses||0}}
              });
            });
          }
          return records;
        });
    });
}

var h2cPromise=null;
function loadHtml2Canvas(){
 if(window.html2canvas)return Promise.resolve(window.html2canvas);
 if(h2cPromise)return h2cPromise;
 h2cPromise=new Promise(function(resolve,reject){
  var s=document.createElement("script");
  s.src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
  s.async=true;
  s.onload=function(){if(window.html2canvas)resolve(window.html2canvas);else reject(new Error("html2canvas missing"))};
  s.onerror=function(){h2cPromise=null;reject(new Error("share tool failed"))};
  document.head.appendChild(s);
 });
 return h2cPromise;
}

var html=htm.bind(React.createElement);
function Crest(p){
  var c=CREST[p.name];
  if(!c)return null;
  var sz=p.sz||18,h=Math.round(sz*1.12);
  return html`<span className="crest" role="img" aria-label=${p.name} style=${{width:sz,height:h,color:c.ink}}>
    <svg viewBox="0 0 64 72" width=${sz} height=${h} aria-hidden="true">
      <path d="M32 2 L58 14 V38 C58 54 46 66 32 70 C18 66 6 54 6 38 V14 Z" fill=${c.fill}></path>
      <path d="M32 8 L52 18 V38 C52 51 43 61 32 64 C21 61 12 51 12 38 V18 Z" fill="none" stroke=${c.ink} strokeOpacity="0.55" strokeWidth="2"></path>
    </svg>
    <span className="crest-mono" style=${{fontSize:Math.max(10,Math.round(sz*0.46))}}>${c.letter}</span>
  </span>`;
}
function App() {
  const [state, setState] = React.useState(null);
  const [tab, setTabState] = React.useState(function () {
    var h = window.location.hash.replace("#", "");
    if (h === "records" || h === "signup") h = "standings";
    return ["standings", "rosters", "draft", "rules"].includes(h) ? h : "standings";
  });
  function setTab(t) {
    setTabState(t);
    window.location.hash = t;
  }
  const [editRec, setEditRec] = React.useState(false);
  const [shareCaption, setShareCaption] = React.useState(null);
  const [anim, setAnim] = React.useState(false);
  const [shuffled, setShuffled] = React.useState(null);
  const [live, setLive] = React.useState(false);
  const [authUser, setAuthUser] = React.useState(null);
  const adminRef = React.useRef(false);
  const [chatMsgs, setChatMsgs] = React.useState([]);
  const [chatInput, setChatInput] = React.useState("");
  const [chatName, setChatName] = React.useState("");
  const [lastSync, setLastSync] = React.useState("");
  const [syncing, setSyncing] = React.useState(false);
  const [ticker, setTicker] = React.useState([]);
  const [tickPaused, setTickPaused] = React.useState(false);
  const [focusMgr, setFocusMgr] = React.useState("All");
  const [shareOpen, setShareOpen] = React.useState(false);
  const [shareBusy, setShareBusy] = React.useState(false);
  const [toast, setToast] = React.useState("");
  const [signName, setSignName] = React.useState("");
  const [signEmail, setSignEmail] = React.useState("");
  const [signLeagues, setSignLeagues] = React.useState([]);
  const [signSent, setSignSent] = React.useState(false);
  const chatRef = React.useRef(null);
  const skip = React.useRef(false);
  const prevPC = React.useRef(0);
  const weekSaved = React.useRef(false);
  const standingsRef = React.useRef(null);
  const draftResultsRef = React.useRef(null);
  function showToast(text) {
    setToast(text);
    setTimeout(function () {
      setToast("");
    }, 2200);
  }
  function shareLink() {
    var url = "https://mlb.playteamleague.com/";
    var payload = {
      title: "MLB Team League 2026",
      text: "Draft whole MLB teams with friends. Most combined wins takes it. Free to play.",
      url: url
    };
    function copyLink() {
      var copy = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(url) : Promise.reject();
      copy.then(function () {
        showToast("Link copied");
        setShareOpen(false);
      }).catch(function () {
        showToast("Couldn't copy the link");
      });
    }
    if (navigator.share) {
      navigator.share(payload).then(function () {
        showToast("Shared");
        setShareOpen(false);
      }).catch(function (err) {
        if (err && err.name === "AbortError") return;
        copyLink();
      });
      return;
    }
    copyLink();
  }
  function shareStandings() {
    if (!standingsRef.current || shareBusy) return;
    setShareBusy(true);
    setShareOpen(false);
    var card = standingsRef.current;
    var btn = card.querySelector(".share-btn");
    var pop = card.querySelector(".share-pop");
    var stamp = document.createElement("div");
    stamp.className = "share-stamp";
    stamp.textContent = "mlb.playteamleague.com";
    stamp.style.cssText = "text-align:center;padding:8px 12px 10px;font-size:11px;font-weight:700;color:#5a554c;background:#fff";
    if (btn) btn.style.visibility = "hidden";
    if (pop) pop.style.display = "none";
    card.appendChild(stamp);
    loadHtml2Canvas().then(function (html2canvas) {
      return html2canvas(card, {
        backgroundColor: "#f4f1ea",
        scale: 2
      });
    }).then(function (canvas) {
      return new Promise(function (resolve, reject) {
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob);else reject(new Error("empty"));
        }, "image/png");
      });
    }).then(function (blob) {
      var file = new File([blob], "mlb-tl-standings.png", {
        type: "image/png"
      });
      if (navigator.share && navigator.canShare && navigator.canShare({
        files: [file]
      })) {
        return navigator.share({
          files: [file],
          title: "MLB Team League 2026 Standings"
        }).then(function () {
          showToast("Shared");
        }).catch(function (err) {
          if (err && err.name === "AbortError") return;
          var a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "mlb-tl-standings.png";
          a.click();
          URL.revokeObjectURL(a.href);
          showToast("Image saved");
        });
      }
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "mlb-tl-standings.png";
      a.click();
      URL.revokeObjectURL(a.href);
      showToast("Image saved");
    }).catch(function () {
      showToast("Couldn't save the image");
    }).then(function () {
      if (stamp.parentNode) stamp.parentNode.removeChild(stamp);
      if (btn) btn.style.visibility = "";
      if (pop) pop.style.display = "";
      setShareBusy(false);
      setShareOpen(false);
    });
  }
  function shareDraftResults() {
    if (!draftResultsRef.current) return;
    if (shareCaption === null) setShareCaption("");
    setTimeout(function () {
      loadHtml2Canvas().then(function (html2canvas) {
        return html2canvas(draftResultsRef.current, {
          backgroundColor: "#f4f1ea",
          scale: 2
        });
      }).then(function (canvas) {
        canvas.toBlob(function (blob) {
          if (navigator.share && navigator.canShare && navigator.canShare({
            files: [new File([blob], "mlb-tl-26-draft-recap.png", {
              type: "image/png"
            })]
          })) {
            navigator.share({
              files: [new File([blob], "mlb-tl-26-draft-recap.png", {
                type: "image/png"
              })],
              title: "MLB TL 26 Draft Recap"
            });
          } else {
            var a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = "mlb-tl-26-draft-recap.png";
            a.click();
          }
        }, "image/png");
      });
    }, 100);
  }
  const isAdmin = !!(authUser && authUser.uid === ADMIN_UID);
  adminRef.current = isAdmin;
  const N = "#1B2A4A",
    INK = "#111111",
    G = "#C9A84C",
    LG = "#FFF8E7",
    LN = "#f4f1ea",
    GR = "#2E7D32",
    RD = "#C62828",
    GY = "#5a554c",
    MG = "#D1D5DB";
  function signInGoogle() {
    var provider = new firebase.auth.GoogleAuthProvider();
    var mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
    if (mobile) {
      AUTH.signInWithRedirect(provider);
      return;
    }
    AUTH.signInWithPopup(provider).catch(function (err) {
      if (err && err.code === "auth/popup-closed-by-user") return;
      AUTH.signInWithRedirect(provider);
    });
  }
  function signOutGoogle() {
    AUTH.signOut();
  }
  React.useEffect(function () {
    AUTH.getRedirectResult().catch(function () {});
    return AUTH.onAuthStateChanged(function (u) {
      setAuthUser(u || null);
    });
  }, []);
  React.useEffect(function () {
    function sync() {
      var h = window.location.hash.replace("#", "");
      if (h === "records" || h === "signup") h = "standings";
      setTabState(["standings", "rosters", "draft", "rules"].indexOf(h) >= 0 ? h : "standings");
    }
    window.addEventListener("hashchange", sync);
    return function () {
      window.removeEventListener("hashchange", sync);
    };
  }, []);
  React.useEffect(function () {
    var el = document.getElementById("hdr-auth");
    if (!el) return;
    var btn = el.querySelector("button");
    if (!btn) return;
    btn.onclick = authUser ? signOutGoogle : signInGoogle;
    btn.textContent = authUser ? "Sign out" : "Sign in with Google";
    btn.style.background = "transparent";
    btn.style.borderRadius = "6px";
    btn.style.padding = "6px 12px";
    btn.style.fontSize = "12px";
    btn.style.fontWeight = "700";
    btn.style.fontFamily = "'Libre Franklin',sans-serif";
    btn.style.border = "1px solid #1B2A4A";
    btn.style.color = "#1B2A4A";
  }, [authUser]);
  React.useEffect(function () {
    var slot = document.getElementById("hdr-champ");
    if (!slot) return;
    while (slot.firstChild) slot.removeChild(slot.firstChild);
    if (!state || seasonPhase() !== "final") return;
    var mg = state.managers,
      rc = state.records;
    function st(m) {
      var tw = 0,
        bw = -1;
      (m.teams || []).forEach(function (t) {
        var r = rc[t] || {
          w: 0,
          l: 0
        };
        tw += r.w;
        if (r.w > bw) bw = r.w;
      });
      return {
        tw: tw,
        bw: bw
      };
    }
    var ranked = [].concat(mg).map(function (m) {
      return {
        name: m.name,
        s: st(m)
      };
    }).sort(function (a, b) {
      return b.s.tw - a.s.tw || b.s.bw - a.s.bw;
    });
    var champ = ranked[0] && ranked[0].s.tw > 0 ? ranked[0] : null;
    if (!champ) return;
    var bar = document.createElement("div");
    slot.classList.add("is-open");
    bar.style.cssText = "margin-top:0;height:48px;box-sizing:border-box;background:linear-gradient(90deg,#F3E2A6,#C9A84C,#F3E2A6);border-radius:8px;padding:0 16px;display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:nowrap;border:1px solid #C9A84C";
    function span(text, css) {
      var s = document.createElement("span");
      s.textContent = text;
      s.style.cssText = css;
      return s;
    }
    bar.appendChild(span("\uD83C\uDFC6", "font-size:16px"));
    bar.appendChild(span("2026 CHAMPION", "font-size:11px;font-weight:800;letter-spacing:1.5px;color:#1B2A4A"));
    bar.appendChild(span(champ.name, "font-size:18px;font-weight:900;color:#1B2A4A;font-family:'Playfair Display',serif"));
    bar.appendChild(span(String(champ.s.tw), "font-size:18px;font-weight:900;color:#1B2A4A;font-family:'Playfair Display',serif"));
    slot.appendChild(bar);
  }, [state]);
  React.useEffect(function () {
    paintStatusStrip(state && state.records, lastSync, syncing);
  }, [state, lastSync, syncing]);
  React.useEffect(function () {
    GAME.on("value", function (snap) {
      if (skip.current) {
        skip.current = false;
        return;
      }
      var d = snap.val();
      if (d) {
        try {
          var ns = norm(d);
          setState(ns);
          setLive(true);
          if (ns.draftOrder) setShuffled(ns.draftOrder);
          prevPC.current = ns.draftPicks.reduce(function (a, b) {
            return a + b.length;
          }, 0);
        } catch (e) {
          console.error("norm error:", e);
          setState(norm(defData()));
          setLive(true);
        }
      } else {
        // Visitors never seed the database. Admins only while the season is live.
        if (seasonPhase() === "live" && adminRef.current) GAME.set(defData());
        setState(norm(defData()));
        setLive(true);
      }
    });
    return function () {
      GAME.off();
    };
  }, []);

  // Chat listener
  React.useEffect(function () {
    var chatDB = DB.ref("chat");
    chatDB.orderByChild("ts").limitToLast(50).on("value", function (snap) {
      var d = snap.val();
      if (d) {
        var msgs = Object.keys(d).map(function (k) {
          return d[k];
        }).sort(function (a, b) {
          return a.ts - b.ts;
        });
        setChatMsgs(msgs);
      } else {
        setChatMsgs([]);
      }
    });
    return function () {
      chatDB.off();
    };
  }, []);

  // Auto weekly snapshot - runs once per Monday
  React.useEffect(function () {
    if (!state || !state.draftLocked || weekSaved.current) return;
    if (seasonPhase() !== "live" || !isAdmin) return;
    var now = new Date();
    if (now.getDay() !== 1) return;
    var ls = state.prevRankingsDate || "";
    var td = now.toISOString().slice(0, 10);
    if (ls === td) return;
    var mgList = cMgrs(state.managers);
    var recs = cRecs(state.records);
    var ranked2 = [].concat(mgList).map(function (m) {
      var tw = 0;
      (m.teams || []).forEach(function (t) {
        tw += (recs[t] || {
          w: 0
        }).w;
      });
      return {
        name: m.name,
        tw: tw
      };
    }).sort(function (a, b) {
      return b.tw - a.tw;
    });
    if (ranked2[0] && ranked2[0].tw > 0) {
      weekSaved.current = true;
      var sn = {};
      ranked2.forEach(function (m, i) {
        sn[fbKey(m.name)] = i + 1;
      });
      GAME.update({
        prevRankings: sn,
        prevRankingsDate: td
      });
    }
  }, [state && state.draftLocked, isAdmin]);

  // Auto-sync MLB standings every 30 min. Writes only for the signed-in admin, and only in-season.
  React.useEffect(function () {
    function doSync() {
      // Finals are frozen after Sep 27, 2026. A visit must not fetch or write standings.
      if (seasonPhase() !== "live" || !adminRef.current) return;
      setSyncing(true);
      console.log("MLB sync starting...");
      fetchMLBStandings().then(function (records) {
        if (seasonPhase() !== "live" || !adminRef.current) {
          setSyncing(false);
          return;
        }
        var hasData = ALL_TEAMS.some(function (t) {
          return records[t] && (records[t].w > 0 || records[t].l > 0);
        });
        console.log("MLB sync result - hasData:", hasData, records);
        if (hasData) {
          GAME.child("records").set(records);
          setLastSync(new Date().toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit"
          }));
        }
        setSyncing(false);
      }).catch(function (e) {
        console.log("MLB sync error:", e);
        setSyncing(false);
      });
    }
    if (seasonPhase() !== "live" || !isAdmin) return;
    doSync();
    var id = setInterval(doSync, 30 * 60 * 1000); // every 30 min, admin only, while the season is live
    return function () {
      clearInterval(id);
    };
  }, [isAdmin]);
  function manualSync() {
    if (seasonPhase() !== "live" || !isAdmin) return;
    setSyncing(true);
    fetchMLBStandings().then(function (records) {
      var hasData = ALL_TEAMS.some(function (t) {
        return records[t] && (records[t].w > 0 || records[t].l > 0);
      });
      if (hasData) {
        GAME.child("records").set(records);
        setLastSync(new Date().toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit"
        }));
      }
      setSyncing(false);
    }).catch(function () {
      setSyncing(false);
    });
  }

  // Fetch today's scores for ticker. Skip after the season ends so an offseason visit
  // does not call ESPN (that scoreboard request is blocked by CORS and is not a final).
  React.useEffect(function () {
    if (seasonPhase() !== "live") return;
    function fetchScores() {
      var today = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      fetch("https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/scoreboard?dates=" + today).then(function (r) {
        return r.json();
      }).then(function (data) {
        if (data && data.events) {
          var scores = data.events.map(function (ev) {
            var c = ev.competitions && ev.competitions[0];
            if (!c) return null;
            var away = c.competitors.find(function (t) {
              return t.homeAway === "away";
            });
            var home = c.competitors.find(function (t) {
              return t.homeAway === "home";
            });
            var st = ev.status && ev.status.type ? ev.status.type : {};
            var pre = st.state === "pre";
            var awayName = away ? resolveMLBTeam(away.team) || away.team.shortDisplayName : "";
            var homeName = home ? resolveMLBTeam(home.team) || home.team.shortDisplayName : "";
            return {
              id: String(ev.id || ""),
              away: awayName,
              awayScore: pre ? "" : away && away.score != null ? String(away.score) : "",
              home: homeName,
              homeScore: pre ? "" : home && home.score != null ? String(home.score) : "",
              showScore: !pre,
              status: pre ? kickoffCT(ev.date) : st.shortDetail || "",
              live: st.state === "in",
              date: ev.date || ""
            };
          }).filter(Boolean);
          setTicker(scores);
        }
      }).catch(function () {});
    }
    fetchScores();
    var id = setInterval(fetchScores, 5 * 60 * 1000);
    return function () {
      clearInterval(id);
    };
  }, []);
  function push(up) {
    if (!isAdmin) return;
    var safe = {};
    Object.keys(up).forEach(function (k) {
      safe[k] = up[k];
    });
    if (safe.draftPicks) safe.draftPicks = safe.draftPicks.map(function (a) {
      return a.length === 0 ? ["_"] : a;
    });
    if (safe.managers) safe.managers = safe.managers.map(function (m) {
      return {
        name: m.name,
        teams: m.teams.length === 0 ? ["_"] : m.teams,
        wsPick: m.wsPick || ""
      };
    });
    if (safe.draftOrder === null) safe.draftOrder = "none";
    skip.current = true;
    var mg = {};
    if (state) Object.keys(state).forEach(function (k) {
      mg[k] = state[k];
    });
    Object.keys(up).forEach(function (k) {
      mg[k] = up[k];
    });
    setState(norm(mg));
    GAME.update(safe);
  }
  if (!state) return html`<div style=${{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    fontSize: 24,
    color: INK
  }}>Loading...</div>`;
  var mg = state.managers,
    rc = state.records,
    dm = state.draftMode,
    dr = state.draftRound,
    dp = state.draftPick,
    dmg = state.draftManagers,
    dpk = state.draftPicks,
    dor = state.draftOrder,
    dlk = state.draftLocked,
    nlk = state.namesLocked,
    prk = state.prevRankings;
  var base = dor || [0, 1, 2, 3];
  var snk = [0, 1, 2, 3, 4, 5, 6].map(function (i) {
    return i % 2 === 0 ? [].concat(base) : [].concat(base).reverse();
  });
  function stats(m) {
    var tw = 0,
      tl = 0,
      bt = "",
      bw = -1;
    (m.teams || []).forEach(function (t) {
      var r = rc[t] || {
        w: 0,
        l: 0
      };
      tw += r.w;
      tl += r.l;
      if (r.w > bw) {
        bw = r.w;
        bt = t;
      }
    });
    var gp = tw + tl;
    var pace = gp === 0 ? null : seasonPhase() === "final" ? tw : Math.round(tw / gp * 1134);
    return {
      tw: tw,
      tl: tl,
      gp: gp,
      pace: pace,
      pct: gp > 0 ? tw / gp : 0,
      bt: bt,
      bw: bw,
      avg: (m.teams || []).length > 0 ? tw / (m.teams || []).length : 0
    };
  }
  var ranked = [].concat(mg).map(function (m) {
    return Object.assign({}, m, {
      s: stats(m)
    });
  }).sort(function (a, b) {
    return b.s.tw - a.s.tw || b.s.bw - a.s.bw;
  });
  var liveMgrs = dmg.map(function (name, i) {
    return {
      name: name || MNAMES[i] || "",
      teams: dpk[i] || [],
      wsPick: ""
    };
  });
  var liveRanked = [].concat(liveMgrs).map(function (m) {
    return Object.assign({}, m, {
      s: stats(m)
    });
  }).sort(function (a, b) {
    return b.s.tw - a.s.tw || b.s.bw - a.s.bw;
  });
  var dR = dm || dor && !dlk ? liveRanked : ranked;
  var dM = dm || dor && !dlk ? liveMgrs : mg;
  var top = dR[0] ? dR[0].s.tw : 0;
  var taken = dpk.reduce(function (a, b) {
    return a.concat(b);
  }, []);
  // When draft is locked, also include teams from managers (dpk may be incomplete in Firebase)
  if (dlk) {
    mg.forEach(function (m) {
      (m.teams || []).forEach(function (t) {
        if (t && !taken.includes(t)) taken.push(t);
      });
    });
  }
  var avail = ALL_TEAMS.filter(function (t) {
    return !taken.includes(t);
  });
  var cur = dr < 7 ? snk[dr][dp] : -1;
  // draftPicks is missing the last round for some managers. managers.teams is complete.
  // Show those picks on the board only — do not write them back to Firebase.
  function columnPicks(mIdx) {
    var picks = [].concat(dpk[mIdx] || []).filter(function (t) {
      return t && t !== "_";
    });
    if (!dlk) return picks;
    var teams = mg[mIdx] && mg[mIdx].teams || [];
    teams.forEach(function (t) {
      if (t && t !== "_" && picks.indexOf(t) < 0) picks.push(t);
    });
    return picks;
  }
  var named = dmg.every(function (n) {
    return (n || "").trim() !== "";
  });
  var pad = function (v) {
    return String(v).padStart(2, "0");
  };
  function getMv(name, rank) {
    if (!prk) return null;
    var p = prk[fbKey(name)];
    if (p === undefined || p === null) return null;
    if (rank < p) return p - rank;
    if (rank > p) return -(rank - p);
    return 0;
  }

  // Badges
  function getBadges() {
    var bg = {};
    dR.forEach(function (m) {
      bg[m.name] = [];
    });
    if (!dlk && !dor) return bg;
    var best = {
      w: -1,
      m: "",
      t: ""
    };
    var worst = {
      w: 9999,
      m: "",
      t: ""
    };
    dR.forEach(function (m) {
      (m.teams || []).forEach(function (t) {
        var r = rc[t] || {
          w: 0,
          l: 0
        };
        if (r.w > best.w) {
          best = {
            w: r.w,
            m: m.name,
            t: t
          };
        }
        if (r.w + r.l > 0 && r.w < worst.w) {
          worst = {
            w: r.w,
            m: m.name,
            t: t
          };
        }
      });
    });
    if (best.w > 0 && best.m) {
      bg[best.m].push("🎯 Sharpshooter (" + best.t + " " + best.w + "W)");
      bg[best.m].push("💎 Diamond Pick");
    }
    if (worst.w < 9999 && worst.m) bg[worst.m].push("💩 Stinker (" + worst.t + " " + worst.w + "W)");
    dR.forEach(function (m) {
      if (m.s.tw >= 500) bg[m.name].push("🏔️ 500 Club");else if (m.s.tw >= 400) bg[m.name].push("🏔️ 400 Club");else if (m.s.tw >= 300) bg[m.name].push("🏔️ 300 Club");else if (m.s.tw >= 200) bg[m.name].push("🏔️ 200 Club");else if (m.s.tw >= 100) bg[m.name].push("💯 Century Club");
    });
    if (dR.length > 0 && dR[0].s.tw > 0) bg[dR[0].name].push("🔥 Hot Streak");
    if (dR.length > 1 && dR[dR.length - 1].s.tw > 0) bg[dR[dR.length - 1].name].push("❄️ Cold Streak");
    dR.forEach(function (m) {
      if ((m.teams || []).length === 7) {
        var ok = (m.teams || []).every(function (t) {
          var r = rc[t] || {
            w: 0,
            l: 0
          };
          return r.w + r.l > 0 && r.w > r.l;
        });
        if (ok) bg[m.name].push("🏆 Clean Sweep");
      }
    });
    return bg;
  }
  var badges = getBadges();
  function teamL(name, sz) {
    sz = sz || 18;
    var raw = LOGOS[name] || "";
    var src = raw ? "https://a.espncdn.com/combiner/i?img=" + raw.replace("https://a.espncdn.com", "") + "&w=48&h=48" : "";
    return html`<span style=${{
      display: "inline-flex",
      alignItems: "center",
      gap: 5
    }}><img src=${src} alt="" width=${sz} height=${sz} loading="lazy" decoding="async" style=${{
      width: sz,
      height: sz,
      objectFit: "contain"
    }} onError=${function (e) {
      e.target.style.display = "none";
    }} />${name}${name === "Dodgers" ? " \uD83C\uDFC6" : ""}</span>`;
  }
  function doPick(team) {
    if (cur < 0 || dlk || taken.includes(team)) return;
    var np = dpk.map(function (a) {
      return [].concat(a);
    });
    np[cur].push(team);
    var nP = dp + 1,
      nR = dr;
    if (nP >= 4) {
      nP = 0;
      nR++;
    }
    var up = {
      draftPicks: np,
      draftPick: nP,
      draftRound: nR,
      namesLocked: true
    };
    if (nR >= 7) {
      up.managers = mg.map(function (m, i) {
        return {
          name: dmg[i] || m.name,
          teams: np[i],
          wsPick: ""
        };
      });
      up.draftLocked = true;
      up.draftMode = false;
    }
    push(up);
  }
  function startDraft() {
    if (dlk) return;
    push({
      draftRound: 0,
      draftPick: 0,
      draftPicks: [[], [], [], []],
      draftManagers: mg.map(function (m, i) {
        return m.name || MNAMES[i] || "";
      }),
      namesLocked: false,
      draftOrder: null,
      draftMode: true,
      draftLocked: false
    });
    setShuffled(null);
    setAnim(false);
    setTab("draft");
  }
  function doRandom() {
    if (dor !== null || !named) return;
    setAnim(true);
    var ct = 0;
    var si = setInterval(function () {
      var t = [0, 1, 2, 3];
      for (var i = 3; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = t[i];
        t[i] = t[j];
        t[j] = tmp;
      }
      setShuffled([].concat(t));
      ct++;
      if (ct >= 15) {
        clearInterval(si);
        var f = [0, 1, 2, 3];
        for (var i = 3; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = f[i];
          f[i] = f[j];
          f[j] = tmp;
        }
        setShuffled(f);
        push({
          draftOrder: f,
          namesLocked: true
        });
        setTimeout(function () {
          setAnim(false);
        }, 500);
      }
    }, 120);
  }
  function undo() {
    if (!isAdmin) return;
    var pP = dp - 1,
      pR = dr;
    if (pP < 0) {
      pP = 3;
      pR--;
    }
    if (pR < 0) return;
    var who = snk[pR][pP];
    var np = dpk.map(function (a) {
      return [].concat(a);
    });
    if (!np[who] || np[who].length === 0) return;
    np[who].pop();
    push({
      draftPicks: np,
      draftPick: pP,
      draftRound: pR
    });
  }
  function saveWeek() {
    if (!isAdmin) return;
    var sn = {};
    dR.forEach(function (m, i) {
      sn[fbKey(m.name)] = i + 1;
    });
    push({
      prevRankings: sn,
      prevRankingsDate: new Date().toISOString().slice(0, 10)
    });
  }
  function setDMgr(i, v) {
    if (nlk) return;
    var nm = [].concat(dmg);
    nm[i] = v;
    push({
      draftManagers: nm
    });
  }
  function setRc(t, f, v) {
    var nr = {};
    ALL_TEAMS.forEach(function (x) {
      nr[x] = {
        w: rc[x].w,
        l: rc[x].l
      };
    });
    nr[t][f] = parseInt(v) || 0;
    push({
      records: nr
    });
  }
  function sendChat() {
    if (!isAdmin) return;
    if (!chatInput.trim() || !chatName.trim()) return;
    DB.ref("chat").push({
      name: chatName.trim(),
      msg: chatInput.trim(),
      ts: Date.now()
    });
    setChatInput("");
    if (chatRef.current) setTimeout(function () {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }, 100);
  }
  function submitSignup() {
    if (!isAdmin) return;
    if (!signName.trim() || !signEmail.trim()) return;
    DB.ref("signups").push({
      name: signName.trim(),
      email: signEmail.trim(),
      leagues: signLeagues,
      ts: Date.now()
    });
    setSignSent(true);
    // Also send via mailto
    var body = "New Team League Sign Up!%0A%0AName: " + encodeURIComponent(signName) + "%0AEmail: " + encodeURIComponent(signEmail) + "%0AInterested in: " + encodeURIComponent(signLeagues.join(", "));
    var link = document.createElement("a");
    link.href = "mailto:mikebrippe@gmail.com?subject=Team%20League%20Sign%20Up%20-%20" + encodeURIComponent(signName) + "&body=" + body;
    link.click();
  }
  function toggleLeague(lg) {
    if (!isAdmin) return;
    if (signLeagues.includes(lg)) setSignLeagues(signLeagues.filter(function (x) {
      return x !== lg;
    }));else setSignLeagues([].concat(signLeagues, [lg]));
  }
  var tabs = [{
    id: "standings",
    l: "Standings"
  }, {
    id: "rosters",
    l: "Rosters"
  }, {
    id: "draft",
    l: "Draft Room"
  }, {
    id: "rules",
    l: "Rules"
  }];
  return html`<div style=${{
    fontFamily: "'Libre Franklin',-apple-system,BlinkMacSystemFont,sans-serif",
    background: "#f4f1ea",
    color: INK,
    minHeight: "100vh"
  }}>
      
      ${ticker.length > 0 && document.getElementById("ticker-slot") ? ReactDOM.createPortal(html`<div className=${"ticker-wrap" + (tickPaused ? " is-paused" : "")} role="region" aria-label="MLB scoreboard" onPointerDown=${function (e) {
    if (e.pointerType === "touch") setTickPaused(true);
  }} onPointerUp=${function (e) {
    if (e.pointerType === "touch") setTickPaused(false);
  }} onPointerCancel=${function () {
    setTickPaused(false);
  }}>
        <div className="ticker-track">
          ${(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? ticker : [].concat(ticker, ticker)).map(function (g, i) {
    var awayOwner = ownerOf(g.away, mg);
    var homeOwner = ownerOf(g.home, mg);
    var shared = awayOwner && awayOwner === homeOwner;
    function side(which) {
      var owner = which === "away" ? awayOwner : homeOwner;
      var name = which === "away" ? g.away : g.home;
      var score = which === "away" ? g.awayScore : g.homeScore;
      var crest = owner && !shared && CREST[owner];
      var logo = LOGOS[name] ? LOGOS[name].replace("/500/", "/500/") : "";
      return html`<span className=${"tick-side" + (crest ? " is-owned" : "")} style=${crest ? {
        "--crest": crest.fill
      } : {}}>
              ${logo ? html`<img className="team-logo" src=${logo + (logo.indexOf("?") >= 0 ? "&" : "?") + "w=40&h=40"} alt="" width="20" height="20" />` : null}
              <span>${name}</span>
              ${g.showScore ? html`<span className="tick-score">${score}</span>` : null}
              ${crest ? html`<${Crest} name=${owner} sz=${16} />` : null}
            </span>`;
    }
    return html`<span key=${(g.id || i) + "-" + i} className=${"ticker-item" + (g.live ? " live" : "")}>
            ${side("away")}<span className="tick-at">@</span>${side("home")}
            ${shared ? html`<${Crest} name=${awayOwner} sz=${16} />` : null}
            <span className="tick-status">${g.status}</span>
          </span>`;
  })}
        </div>
      </div>`, document.getElementById("ticker-slot")) : null}

      <div className="cnt">

        ${tab === "standings" && html`<div>
          <div className="mgr-filter" role="group" aria-label="Manager filter">
            <button type="button" className=${focusMgr === "All" ? "on" : ""} onClick=${function () {
    setFocusMgr("All");
  }}>All</button>
            ${dR.map(function (m) {
    return html`<button type="button" key=${m.name} className=${focusMgr === m.name ? "on" : ""} onClick=${function () {
      setFocusMgr(m.name);
    }}><${Crest} name=${m.name} sz=${16} />${m.name}</button>`;
  })}
          </div>
          ${focusMgr !== "All" && html`<div className="focus-panel">
            <div style=${{
    fontSize: 12,
    fontWeight: 800,
    marginBottom: 8,
    display: "flex",
    alignItems: "center",
    gap: 8
  }}><${Crest} name=${focusMgr} sz=${18} />${seasonPhase() === "live" ? "Today's Games" : "Season highlight"} · ${focusMgr}</div>
            ${seasonPhase() === "live" ? function () {
    var picked = dR.find(function (m) {
      return m.name === focusMgr;
    });
    var teams = picked && picked.teams || [];
    var games = ticker.filter(function (g) {
      return teams.indexOf(g.away) >= 0 || teams.indexOf(g.home) >= 0;
    });
    if (!games.length) return html`<div style=${{
      fontSize: 13,
      color: GY
    }}>No games for this manager today.</div>`;
    return games.map(function (g) {
      return html`<div key=${g.id || g.away + g.home} style=${{
        fontSize: 13,
        padding: "4px 0"
      }}>${g.away}${g.showScore ? " " + g.awayScore : ""} @ ${g.home}${g.showScore ? " " + g.homeScore : ""} · ${g.status}</div>`;
    });
  }() : function () {
    var picked = dR.find(function (m) {
      return m.name === focusMgr;
    });
    if (!picked) return null;
    return html`<div style=${{
      fontSize: 13,
      color: INK
    }}>${picked.s.tw} wins · ${(picked.teams || []).map(function (t) {
      var r = rc[t] || {
        w: 0,
        l: 0
      };
      return t + " " + r.w + "-" + r.l;
    }).join(" · ")}</div>`;
  }()}
          </div>`}
          <div className="st-wrap" style=${{
    background: "#fff",
    borderRadius: 8,
    overflow: "visible",
    border: "1px solid #e7e1d4"
  }} ref=${standingsRef}>
            <div style=${{
    background: N,
    padding: "14px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  }}>
              <span style=${{
    color: "#fff",
    fontSize: 14,
    fontWeight: 700
  }}>LEAGUE STANDINGS</span>
              <div style=${{
    display: "flex",
    alignItems: "center",
    gap: 12
  }}>
                <span style=${{
    color: G,
    fontSize: 11
  }}>7-TEAM WINS</span>
                ${seasonPhase() === "live" && isAdmin && html`<button onClick=${manualSync} disabled=${syncing} style=${{
    background: syncing ? MG : N,
    color: syncing ? "#999" : "#fff",
    border: "none",
    borderRadius: 6,
    padding: "5px 14px",
    fontSize: 10,
    fontWeight: 700,
    fontFamily: "'Libre Franklin',sans-serif"
  }}>${syncing ? "..." : "SYNC NOW"}</button>`}
                <div className="share-wrap">
                  <button className="share-btn" onClick=${function () {
    setShareOpen(!shareOpen);
  }}>SHARE</button>
                  ${shareOpen && html`<div className="share-pop" role="dialog" aria-label="Share standings">
                    <button type="button" onClick=${shareLink}>Share link</button>
                    <button type="button" disabled=${shareBusy} onClick=${shareStandings}>${shareBusy ? "Saving…" : "Share standings image"}</button>
                  </div>`}
                </div>
              </div>
            </div>
            <table className="st-table" style=${{
    width: "100%",
    borderCollapse: "collapse"
  }}>
              <thead><tr style=${{
    background: LN
  }}>${["#", "MGR", "MOVE", "WINS", "PACE", "GB"].map(function (h) {
    return html`<th key=${h} scope="col" style=${{
      padding: "10px 12px",
      fontSize: 11,
      fontWeight: 800,
      color: h === "WINS" ? "#27732C" : INK,
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      textAlign: h === "MGR" ? "left" : "center"
    }}>${h}</th>`;
  })}</tr></thead>
              <tbody>${function () {
    // Calculate tied rankings
    var ranks = [];
    var currentRank = 1;
    dR.forEach(function (m, i) {
      if (i > 0 && m.s.tw === dR[i - 1].s.tw) {
        ranks.push(ranks[i - 1]);
      } else {
        ranks.push(currentRank);
      }
      currentRank = i + 2;
    });
    var dayWins = dailyWinMap(dR);
    var liveMove = seasonPhase() === "live";
    return dR.map(function (m, i) {
      var gb = ranks[i] === 1 ? "-" : top - m.s.tw;
      var mv = liveMove ? getMv(m.name, i + 1) : null;
      var mvE = !liveMove || mv === null ? html`<span className="ms">—</span>` : mv > 0 ? html`<span className="mu">${"▲"}${mv}</span>` : mv < 0 ? html`<span className="md">${"▼"}${Math.abs(mv)}</span>` : html`<span className="ms">—</span>`;
      var isTied = i > 0 && m.s.tw === dR[i - 1].s.tw || i < dR.length - 1 && m.s.tw === dR[i + 1].s.tw;
      return html`<tr key=${m.name || i} className=${(ranks[i] === 1 && m.s.tw > 0 ? "gold-row" : "") + (focusMgr === m.name ? " is-focus" : "")} style=${{
        background: ranks[i] === 1 ? LG : i % 2 === 0 ? "#FAFAFA" : "#fff"
      }}>
                  <td style=${{
        padding: "8px 12px",
        textAlign: "center",
        fontWeight: 800,
        fontSize: 18,
        color: ranks[i] === 1 ? N : INK,
        fontFamily: "'Playfair Display',Georgia,serif"
      }}>${isTied ? "T" + ranks[i] : ranks[i]}${liveMove && mv ? html`<span className=${"mob-move " + (mv > 0 ? "mu" : "md")}>${mv > 0 ? "▲" : "▼"}${Math.abs(mv)}</span>` : null}</td>
                  <td style=${{
        padding: "8px 12px",
        fontWeight: 700,
        fontSize: 15,
        color: INK
      }}>
                    <span style=${{
        display: "inline-flex",
        alignItems: "center",
        gap: 8
      }}>
                      <${Crest} name=${m.name} sz=${22} />
                      ${m.name || "-"}${m.name === "Ripcity" ? " 👑" : ""}
                    </span>
                  </td>
                  <td style=${{
        textAlign: "center",
        padding: "4px 2px"
      }}>${mvE}</td>
                  <td style=${{
        textAlign: "center",
        fontWeight: 900,
        fontSize: 22,
        color: GR,
        fontFamily: "'Playfair Display',Georgia,serif"
      }}>${m.s.tw}${dayWins[m.name] ? html`<span className="win-pill">+${dayWins[m.name]}</span>` : null}</td>
                  <td className="pace" style=${{
        textAlign: "center",
        fontWeight: 800,
        fontSize: 16,
        color: INK
      }}>${m.s.pace == null ? "—" : m.s.pace}</td>
                  <td style=${{
        textAlign: "center",
        color: typeof gb === "number" ? RD : GY,
        fontWeight: 700,
        fontSize: 15
      }}>${gb}</td>
                </tr>`;
    });
  }()}</tbody>
            </table>
          </div>
          ${dlk && dR.some(function (m) {
    return (badges[m.name] || []).length > 0;
  }) && html`<div style=${{
    marginTop: 24,
    background: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    border: "1px solid #e7e1d4"
  }}>
            <div style=${{
    background: N,
    padding: "14px 24px"
  }}><span style=${{
    color: "#fff",
    fontSize: 14,
    fontWeight: 700
  }}>MILESTONE BADGES</span></div>
            <div style=${{
    padding: "16px 24px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16
  }}>
              ${dR.map(function (m, i) {
    var mb = badges[m.name] || [];
    if (mb.length === 0) return null;
    return html`<div key=${m.name} style=${{
      padding: "12px 0",
      background: "transparent",
      borderBottom: "1px solid #e7e1d4"
    }}><div style=${{
      fontSize: 13,
      fontWeight: 700,
      color: INK,
      marginBottom: 8
    }}>${m.name}</div>${mb.map(function (b, bi) {
      return html`<div key=${bi} style=${{
        fontSize: 12,
        color: GY,
        marginBottom: 4
      }}>${b}</div>`;
    })}</div>`;
  })}
            </div>
          </div>`}

          
          <div className="hist-wrap" style=${{
    marginTop: 24,
    background: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    border: "1px solid #e7e1d4"
  }}>
            <div style=${{
    background: N,
    padding: "14px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  }}>
              <span style=${{
    color: "#fff",
    fontSize: 14,
    fontWeight: 700
  }}>2025 SEASON RESULTS</span>
              <span style=${{
    color: G,
    fontSize: 11
  }}>FINAL STANDINGS</span>
            </div>
            <table className="hist-table" style=${{
    width: "100%",
    borderCollapse: "collapse"
  }}>
              <thead><tr style=${{
    background: LN
  }}>
                ${["#", "MGR", "WINS", "BEST TEAM", "ROSTER"].map(function (h) {
    return html`<th scope="col" key=${h} style=${{
      padding: "10px 12px",
      fontSize: 11,
      fontWeight: 800,
      color: INK,
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      textAlign: h === "MGR" || h === "ROSTER" ? "left" : "center"
    }}>${h}</th>`;
  })}
              </tr></thead>
              <tbody>
                ${[{
    rk: 1,
    name: "Rippe",
    w: 603,
    best: "Phillies (96W)",
    teams: "Phillies 96, Cubs 92, Red Sox 89, Tigers 87, Reds 83, Marlins 79, Rays 77",
    color: LG
  }, {
    rk: 2,
    name: "G$",
    w: 587,
    best: "Blue Jays (94W)",
    teams: "Blue Jays 94, Dodgers 93, Padres 90, Royals 82, Rangers 81, Athletics 76, Pirates 71",
    color: "#FAFAFA"
  }, {
    rk: 3,
    name: "Swaggy",
    w: 573,
    best: "Brewers (97W)",
    teams: "Brewers 97, Yankees 94, Astros 87, Cardinals 78, Orioles 75, Angels 72, Twins 70",
    color: "#fff"
  }, {
    rk: 4,
    name: "Schoen",
    w: 564,
    best: "Mariners (90W)",
    teams: "Mariners 90, Guardians 88, Mets 83, Giants 81, Diamondbacks 80, Braves 76, Nationals 66",
    color: "#FAFAFA"
  }].map(function (m) {
    return html`<tr key=${m.rk} style=${{
      background: m.color
    }}>
                  <td style=${{
      padding: "12px 16px",
      textAlign: "center",
      fontWeight: 800,
      fontSize: 18,
      color: m.rk === 1 ? N : INK,
      fontFamily: "'Playfair Display',serif"
    }}>${m.rk}</td>
                  <td style=${{
      padding: "12px 16px",
      fontWeight: 700,
      fontSize: 15,
      color: INK
    }}>${m.name}${m.rk === 1 ? " \uD83C\uDFC6" : ""}</td>
                  <td style=${{
      textAlign: "center",
      fontWeight: 900,
      fontSize: 20,
      color: GR,
      fontFamily: "'Playfair Display',serif"
    }}>${m.w}</td>
                  <td style=${{
      textAlign: "center",
      fontSize: 12,
      fontWeight: 600,
      color: INK
    }}>${m.best}</td>
                  <td style=${{
      padding: "12px 16px",
      fontSize: 11,
      color: GY
    }}>${m.teams}</td>
                </tr>`;
  })}
              </tbody>
            </table>
            <div style=${{
    padding: "12px 24px",
    background: LN,
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 8
  }}>
              <span style=${{
    fontSize: 11,
    color: INK,
    fontWeight: 600
  }}>Undrafted: White Sox (60W), Rockies (43W)</span>
              <span style=${{
    fontSize: 11,
    color: GY
  }}>Margin of Victory: 16 wins</span>
            </div>
          </div>

          
          <div style=${{
    marginTop: 24,
    background: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    border: "1px solid #e7e1d4"
  }}>
            <div style=${{
    background: N,
    padding: "10px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  }}>
              <span style=${{
    color: "#fff",
    fontSize: 12,
    fontWeight: 700
  }}>TRASH TALK</span>
              <span style=${{
    color: G,
    fontSize: 9
  }}>${chatMsgs.length} msgs</span>
            </div>
            <div ref=${chatRef} style=${{
    height: 220,
    overflowY: "auto",
    padding: "10px 16px",
    background: "#FAFAFA"
  }}>
              ${chatMsgs.length === 0 && html`<div style=${{
    textAlign: "center",
    padding: 30,
    color: GY,
    fontSize: 12
  }}>No messages yet.</div>`}
              ${chatMsgs.map(function (m, i) {
    var t = new Date(m.ts);
    var time = t.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    });
    var date = t.toLocaleDateString([], {
      month: "short",
      day: "numeric"
    });
    return html`<div key=${i} style=${{
      marginBottom: 10
    }}>
                  <div style=${{
      display: "flex",
      alignItems: "baseline",
      gap: 8
    }}>
                    <span style=${{
      fontSize: 13,
      fontWeight: 700,
      color: INK
    }}>${m.name}</span>
                    <span style=${{
      fontSize: 9,
      color: GY
    }}>${date} ${time}</span>
                  </div>
                  <div style=${{
      fontSize: 12,
      color: GY,
      marginTop: 2
    }}>${m.msg}</div>
                </div>`;
  })}
            </div>
            ${isAdmin && html`<div style=${{
    padding: "10px 16px",
    borderTop: "1px solid #e7e1d4"
  }}>
              ${!chatName.trim() ? html`<div style=${{
    display: "flex",
    gap: 8
  }}>
                  <input value=${chatName} onChange=${function (e) {
    setChatName(e.target.value);
  }} placeholder="Enter your name to chat..." style=${{
    flex: 1,
    padding: "8px 12px",
    border: "1px solid #DDD",
    borderRadius: 6,
    fontSize: 12,
    fontFamily: "'Libre Franklin',sans-serif"
  }} />
                </div>` : html`<div style=${{
    display: "flex",
    gap: 8,
    alignItems: "center"
  }}>
                  <span style=${{
    fontSize: 10,
    fontWeight: 700,
    color: G
  }}>${chatName}</span>
                  <input value=${chatInput} onChange=${function (e) {
    setChatInput(e.target.value);
  }} onKeyDown=${function (e) {
    if (e.key === "Enter") sendChat();
  }} placeholder="Talk trash..." style=${{
    flex: 1,
    padding: "8px 12px",
    border: "1px solid #DDD",
    borderRadius: 6,
    fontSize: 12,
    fontFamily: "'Libre Franklin',sans-serif"
  }} />
                  <button onClick=${sendChat} style=${{
    background: G,
    color: INK,
    border: "none",
    borderRadius: 6,
    padding: "8px 16px",
    fontSize: 11,
    fontWeight: 700,
    fontFamily: "'Libre Franklin',sans-serif"
  }}>SEND</button>
                </div>`}
            </div>`}
          </div>
        </div>`}

        ${tab === "rosters" && html`<div>
          
          <div className="roster-grid" style=${{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 12,
    marginBottom: 20
  }}>
            ${dR.map(function (m, mi) {
    var mColor = MGR_COLORS[m.name] || GY;
    return html`<div key=${m.name || mi} style=${{
      background: "#fff",
      borderRadius: 10,
      overflow: "hidden",
      border: "1px solid #e7e1d4",
      borderTop: "3px solid " + mColor
    }}>
              <div style=${{
      background: N,
      padding: "10px 14px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
                <span style=${{
      display: "inline-flex",
      alignItems: "center",
      gap: 8
    }}>
                      <${Crest} name=${m.name} sz=${20} />
                  <span style=${{
      color: "#fff",
      fontWeight: 700,
      fontSize: 14
    }}>${m.name || "-"}</span>
                </span>
                <span style=${{
      color: G,
      fontWeight: 900,
      fontSize: 20,
      fontFamily: "'Playfair Display',serif"
    }}>${m.s.tw}<span style=${{
      fontSize: 10,
      fontWeight: 600,
      marginLeft: 2
    }}>W</span></span>
              </div>
              <table style=${{
      width: "100%",
      borderCollapse: "collapse"
    }}>
                <thead><tr style=${{
      background: LN
    }}><th scope="col" style=${{
      padding: "6px 12px",
      fontSize: 9,
      fontWeight: 700,
      color: INK,
      textAlign: "left"
    }}>TEAM</th><th scope="col" style=${{
      padding: "6px 8px",
      fontSize: 10,
      fontWeight: 800,
      color: GR,
      textAlign: "center"
    }}>WINS</th></tr></thead>
                <tbody>${[].concat(m.teams || []).sort(function (a, b) {
      return (rc[b] ? rc[b].w : 0) - (rc[a] ? rc[a].w : 0);
    }).map(function (t, ti) {
      var r = rc[t] || {
        w: 0,
        l: 0
      };
      var tc = TEAM_COLORS[t] || "transparent";
      return html`<tr key=${t} style=${{
        background: ti % 2 === 0 ? "#FAFAFA" : "#fff",
        borderLeft: "3px solid " + tc
      }}><td style=${{
        padding: "7px 12px",
        fontSize: 12,
        color: INK
      }}>${teamL(t, 16)}</td><td style=${{
        textAlign: "center",
        fontSize: 15,
        fontWeight: 800,
        color: GR
      }}>${r.w}</td></tr>`;
    })}</tbody>
                <tfoot><tr style=${{
      background: LG
    }}><td style=${{
      padding: "8px 12px",
      fontWeight: 700,
      fontSize: 11,
      color: INK
    }}>TOTAL WINS</td><td style=${{
      textAlign: "center",
      fontWeight: 900,
      fontSize: 18,
      color: GR,
      fontFamily: "'Playfair Display',serif"
    }}>${m.s.tw}</td></tr></tfoot>
              </table>
            </div>`;
  })}
          </div>

          
          <div style=${{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12
  }}>
            <div style=${{
    fontSize: 11,
    fontWeight: 700,
    color: INK,
    letterSpacing: 1.5
  }}>MLB STANDINGS BY DIVISION</div>
            <div style=${{
    display: "flex",
    alignItems: "center",
    gap: 8
  }}>
              ${isAdmin ? html`<button onClick=${function () {
    setEditRec(!editRec);
  }} style=${{
    background: editRec ? GR : N,
    color: "#fff",
    border: "none",
    padding: "6px 16px",
    fontSize: 11,
    fontWeight: 700,
    borderRadius: 6,
    fontFamily: "'Libre Franklin',sans-serif"
  }}>${editRec ? "Done" : "Edit"}</button>` : null}
            </div>
          </div>
          <div className="division-grid" style=${{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: 12
  }}>
            ${[{
    name: "AL East",
    teams: ["Yankees", "Red Sox", "Blue Jays", "Orioles", "Rays"]
  }, {
    name: "AL Central",
    teams: ["Guardians", "Tigers", "Twins", "Royals", "White Sox"]
  }, {
    name: "AL West",
    teams: ["Astros", "Mariners", "Rangers", "Angels", "Athletics"]
  }, {
    name: "NL East",
    teams: ["Mets", "Braves", "Phillies", "Nationals", "Marlins"]
  }, {
    name: "NL Central",
    teams: ["Cubs", "Brewers", "Cardinals", "Pirates", "Reds"]
  }, {
    name: "NL West",
    teams: ["Dodgers", "Padres", "Diamondbacks", "Giants", "Rockies"]
  }].map(function (div) {
    return html`<div key=${div.name} style=${{
      background: "#fff",
      borderRadius: 10,
      overflow: "hidden",
      border: "1px solid #e7e1d4"
    }}>
                <div style=${{
      background: N,
      padding: "8px 14px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
                  <span style=${{
      color: "#fff",
      fontSize: 11,
      fontWeight: 700
    }}>${div.name}</span>
                  <span style=${{
      color: G,
      fontSize: 9
    }}>${div.name.startsWith("AL") ? "American" : "National"}</span>
                </div>
                <table style=${{
      width: "100%",
      borderCollapse: "collapse"
    }}>
                  <thead><tr style=${{
      background: LN
    }}>
                    <th scope="col" style=${{
      padding: "6px 10px",
      fontSize: 8,
      fontWeight: 700,
      color: INK,
      textAlign: "left",
      letterSpacing: 1
    }}>TEAM</th>
                    <th scope="col" style=${{
      padding: "6px 6px",
      fontSize: 9,
      fontWeight: 800,
      color: GR,
      textAlign: "center"
    }}>W</th>
                    <th scope="col" style=${{
      padding: "6px 6px",
      fontSize: 8,
      fontWeight: 600,
      color: GY,
      textAlign: "center"
    }}>L</th>
                    <th scope="col" style=${{
      padding: "6px 10px",
      fontSize: 8,
      fontWeight: 700,
      color: INK,
      textAlign: "left"
    }}>OWNER</th>
                  </tr></thead>
                  <tbody>
                    ${[].concat(div.teams).sort(function (a, b) {
      return (rc[b] ? rc[b].w : 0) - (rc[a] ? rc[a].w : 0);
    }).map(function (t, i) {
      var r = rc[t] || {
        w: 0,
        l: 0
      };
      var owner = "-";
      dM.forEach(function (m) {
        if ((m.teams || []).includes(t)) owner = m.name;
      });
      return html`<tr key=${t} style=${{
        background: i % 2 === 0 ? "#FAFAFA" : "#fff"
      }}>
                        <td style=${{
        padding: "6px 10px",
        fontWeight: 600,
        fontSize: 11,
        color: INK
      }}>${teamL(t, 14)}</td>
                        <td style=${{
        textAlign: "center",
        padding: "6px 4px"
      }}>${editRec ? html`<input type="number" value=${r.w} onChange=${function (e) {
        setRc(t, "w", e.target.value);
      }} style=${{
        width: 44,
        textAlign: "center",
        border: "2px solid " + GR,
        borderRadius: 3,
        padding: 2,
        fontSize: 12,
        fontWeight: 800,
        color: GR,
        fontFamily: "'Libre Franklin'"
      }} />` : html`<span style=${{
        fontWeight: 800,
        color: GR,
        fontSize: 13
      }}>${r.w}</span>`}</td>
                        <td style=${{
        textAlign: "center",
        padding: "6px 4px"
      }}>${editRec ? html`<input type="number" value=${r.l} onChange=${function (e) {
        setRc(t, "l", e.target.value);
      }} style=${{
        width: 40,
        textAlign: "center",
        border: "1px solid #DDD",
        borderRadius: 3,
        padding: 2,
        fontSize: 9,
        color: GY,
        fontFamily: "'Libre Franklin'"
      }} />` : html`<span style=${{
        color: GY,
        fontSize: 9
      }}>${r.l}</span>`}</td>
                        <td style=${{
        padding: "6px 10px",
        fontSize: 10,
        color: owner === "-" ? GY : G,
        fontWeight: 600
      }}>${owner}</td>
                      </tr>`;
    })}
                  </tbody>
                </table>
              </div>`;
  })}
          </div>
        </div>`}

        ${tab === "draft" && html`<div>
          ${isAdmin && html`<div style=${{
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: 8
  }}>
            <div style=${{
    display: "flex",
    gap: 6
  }}>
              <button onClick=${undo} style=${{
    background: RD,
    color: "#fff",
    border: "none",
    borderRadius: 6,
    padding: "8px 16px",
    fontSize: 12,
    fontWeight: 700,
    fontFamily: "'Libre Franklin',sans-serif"
  }}>UNDO PICK</button>
              <button onClick=${saveWeek} style=${{
    background: N,
    color: "#fff",
    border: "none",
    borderRadius: 6,
    padding: "8px 16px",
    fontSize: 12,
    fontWeight: 700,
    fontFamily: "'Libre Franklin',sans-serif"
  }}>SAVE WEEK</button>
            </div>
          </div>`}

          <div className="draft-layout" style=${{
    display: "flex",
    gap: 12,
    alignItems: "stretch"
  }}>
            
            <div style=${{
    flex: 1,
    minWidth: 0
  }}>
          ${!dm && !dlk ? html`<div style=${{
    textAlign: "center",
    padding: 40
  }}>
            <div style=${{
    fontSize: 18,
    fontWeight: 700,
    color: INK,
    marginBottom: 12
  }}>2026 draft</div>
            <div style=${{
    fontSize: 15,
    fontWeight: 700,
    color: G,
    marginBottom: 8
  }}>DRAFT DAY: March 16, 2026</div>
            <div style=${{
    fontSize: 13,
    color: GY,
    marginBottom: 24
  }}>Snake · 7 rounds · 4 managers · 28 picks</div>
            <button onClick=${startDraft} style=${{
    background: G,
    color: INK,
    border: "none",
    padding: "14px 36px",
    fontSize: 14,
    fontWeight: 800,
    borderRadius: 8,
    fontFamily: "'Libre Franklin',sans-serif"
  }}>START DRAFT</button>
          </div>` : dlk ? html`<div>
            
            <div ref=${draftResultsRef} style=${{
    background: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    border: "1px solid #e7e1d4"
  }}>
              <div style=${{
    background: N,
    padding: "10px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  }}>
                <div style=${{
    display: "flex",
    alignItems: "center",
    gap: 10
  }}>
                  <span style=${{
    color: "#fff",
    fontSize: 13,
    fontWeight: 700
  }}>2026 DRAFT RESULTS</span>
                  <span style=${{
    background: RD,
    color: "#fff",
    padding: "2px 8px",
    borderRadius: 10,
    fontSize: 9,
    fontWeight: 700
  }}>LOCKED</span>
                </div>
                <span style=${{
    color: G,
    fontSize: 10
  }}>Snake Draft - 7 Rounds</span>
              </div>
              ${dor && html`<table style=${{
    width: "100%",
    borderCollapse: "collapse"
  }}>
                <thead><tr style=${{
    background: LN
  }}><th scope="col" style=${{
    padding: "8px",
    fontSize: 9,
    fontWeight: 700,
    color: INK,
    width: 36
  }}>RD</th>${dor.map(function (mIdx, pos) {
    return html`<th scope="col" key=${pos} style=${{
      padding: "8px 12px",
      fontSize: 11,
      fontWeight: 700,
      color: INK
    }}>${mg[mIdx] ? mg[mIdx].name : dmg[mIdx] || "Mgr " + (mIdx + 1)}<div style=${{
      fontSize: 8,
      color: G,
      marginTop: 1
    }}>Pick #${pos + 1}</div></th>`;
  })}</tr></thead>
                <tbody>${function () {
    var board = {};
    dor.forEach(function (mIdx) {
      board[mIdx] = columnPicks(mIdx);
    });
    return [0, 1, 2, 3, 4, 5, 6].map(function (rd) {
      return html`<tr key=${rd} style=${{
        background: rd % 2 === 0 ? "#FAFAFA" : "#fff"
      }}>
                      <td style=${{
        textAlign: "center",
        fontWeight: 800,
        color: INK,
        fontSize: 12,
        padding: 8,
        background: LN
      }}>${rd + 1}</td>
                      ${dor.map(function (mIdx, col) {
        var tp = (board[mIdx] || [])[rd] || "";
        return html`<td key=${col} style=${{
          padding: "8px 10px",
          textAlign: "center",
          fontSize: 12,
          fontWeight: 600,
          color: tp ? N : GY
        }}>${tp ? teamL(tp, 14) : "-"}</td>`;
      })}
                    </tr>`;
    });
  }()}</tbody>
              </table>`}
              <div style=${{
    padding: "10px 20px",
    background: LG,
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 6
  }}>
                <span style=${{
    fontSize: 11,
    color: INK,
    fontWeight: 600
  }}>Undrafted: ${ALL_TEAMS.filter(function (t) {
    return !taken.includes(t);
  }).join(", ") || "None"}</span>
                <span style=${{
    fontSize: 11,
    color: GY
  }}>Draft Day: March 16, 2026</span>
              </div>
              ${shareCaption !== null && html`<div style=${{
    padding: "10px 20px",
    background: "#fff",
    borderTop: "1px solid #e7e1d4",
    textAlign: "center"
  }}>
                <div style=${{
    fontSize: 13,
    fontWeight: 700,
    color: INK,
    fontStyle: "italic"
  }}>${shareCaption || ""}</div>
              </div>`}
            </div>

            
            <div style=${{
    marginTop: 12,
    display: "flex",
    gap: 8,
    alignItems: "center",
    flexWrap: "wrap"
  }}>
              <input value=${shareCaption === null ? "" : shareCaption} onChange=${function (e) {
    setShareCaption(e.target.value);
  }} placeholder="Add a caption..." style=${{
    flex: 1,
    padding: "8px 12px",
    border: "1px solid #DDD",
    borderRadius: 6,
    fontSize: 12,
    fontFamily: "'Libre Franklin',sans-serif",
    minWidth: 200
  }} />
              <button className="share-btn" onClick=${shareDraftResults}>SHARE DRAFT</button>
            </div>
          </div>` : html`<div>
            <div className="draft-mgr-grid" style=${{
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    gap: 8,
    marginBottom: 12
  }}>
              ${dmg.map(function (name, i) {
    return html`<div key=${i}><div style=${{
      fontSize: 9,
      fontWeight: 700,
      color: GY,
      letterSpacing: 1,
      marginBottom: 3
    }}>MGR ${i + 1}</div><input value=${name || ""} onChange=${function (e) {
      setDMgr(i, e.target.value);
    }} placeholder=${"Manager " + (i + 1)} disabled=${nlk} style=${{
      width: "100%",
      padding: "8px 10px",
      border: cur === i && dor ? "2px solid " + G : "1px solid #DDD",
      borderRadius: 6,
      fontSize: 13,
      fontWeight: 600,
      color: INK,
      boxSizing: "border-box",
      background: nlk ? "#F3F3F3" : cur === i && dor ? LG : "#fff",
      fontFamily: "'Libre Franklin',sans-serif",
      opacity: nlk ? 0.8 : 1
    }} /></div>`;
  })}
            </div>
            ${!dor && html`<div style=${{
    textAlign: "center",
    padding: 32,
    background: "#fff",
    borderRadius: 8,
    border: "1px solid #e7e1d4",
    marginBottom: 20
  }}>
              ${shuffled ? html`<div style=${{
    marginBottom: 24
  }}><div style=${{
    fontSize: 11,
    fontWeight: 700,
    color: GY,
    letterSpacing: 2,
    marginBottom: 16
  }}>${anim ? "RANDOMIZING..." : "DRAFT ORDER SET"}</div><div style=${{
    display: "flex",
    justifyContent: "center",
    gap: 16,
    flexWrap: "wrap"
  }}>${shuffled.map(function (mIdx, pos) {
    return html`<div key=${pos} style=${{
      background: anim ? N + "10" : N,
      borderRadius: 10,
      padding: "16px 20px",
      minWidth: 100,
      border: "2px solid " + (anim ? G + "50" : G)
    }}><div style=${{
      fontSize: 28,
      fontWeight: 900,
      color: anim ? N : G,
      fontFamily: "'Playfair Display',serif"
    }}>#${pos + 1}</div><div style=${{
      fontSize: 13,
      fontWeight: 700,
      marginTop: 4,
      color: anim ? GY : "#fff"
    }}>${dmg[mIdx] || "Mgr " + (mIdx + 1)}</div></div>`;
  })}</div></div>` : html`<div><div style=${{
    fontSize: 22,
    marginBottom: 8
  }}>${"🎲"}</div><div style=${{
    fontSize: 16,
    fontWeight: 700,
    color: INK,
    marginBottom: 4
  }}>Draft Order Randomizer</div><div style=${{
    fontSize: 12,
    color: GY,
    marginBottom: 20
  }}>Enter all 4 manager names, then click below.<br /><span style=${{
    fontWeight: 700,
    color: RD
  }}>One time only - result is final.</span></div></div>`}
              <button onClick=${doRandom} disabled=${anim || !named} style=${{
    background: named && !anim ? G : MG,
    color: named ? N : "#999",
    border: "none",
    padding: "14px 40px",
    fontSize: 14,
    fontWeight: 800,
    borderRadius: 8,
    cursor: named && !anim ? "pointer" : "not-allowed",
    fontFamily: "'Libre Franklin',sans-serif"
  }}>${anim ? "RANDOMIZING..." : shuffled ? "ORDER LOCKED" : "RANDOMIZE DRAFT ORDER"}</button>
              ${!named && !shuffled && html`<div style=${{
    fontSize: 11,
    color: RD,
    marginTop: 8
  }}>Enter all 4 manager names first</div>`}
            </div>`}
            ${dor && html`<div style=${{
    background: N,
    borderRadius: 8,
    padding: "10px 20px",
    marginBottom: 10,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    flexWrap: "wrap"
  }}>
              <span style=${{
    fontSize: 11,
    fontWeight: 700,
    color: G,
    letterSpacing: 2
  }}>DRAFT ORDER</span>
              ${dor.map(function (mIdx, pos) {
    return html`<div key=${pos} style=${{
      display: "flex",
      alignItems: "center",
      gap: 6
    }}><span style=${{
      fontSize: 16,
      fontWeight: 900,
      color: G,
      fontFamily: "'Playfair Display',serif"
    }}>${pos + 1}.</span><span style=${{
      fontSize: 13,
      fontWeight: 600,
      color: "#fff"
    }}>${dmg[mIdx]}</span></div>`;
  })}
              <span style=${{
    fontSize: 10,
    color: "#ffffff50"
  }}>LOCKED</span>
            </div>`}
            ${dor && dr < 7 && html`<div style=${{
    background: LG,
    borderRadius: 6,
    padding: "8px 16px",
    marginBottom: 10,
    border: "1px solid " + G + "60",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6
  }}>
              <div><span style=${{
    fontWeight: 800,
    color: INK,
    fontSize: 13
  }}>Round ${dr + 1}</span><span style=${{
    color: GY,
    margin: "0 6px"
  }}>-</span><span style=${{
    fontWeight: 600,
    color: G,
    fontSize: 13
  }}>${dmg[cur] || "Manager " + (cur + 1)} is on the clock</span></div>
              <span style=${{
    fontSize: 11,
    color: GY
  }}>Pick #${dr * 4 + dp + 1} of 28</span>
            </div>`}
            ${dor && html`<div style=${{
    background: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    border: "1px solid #e7e1d4",
    marginBottom: 12,
    overflowX: "auto"
  }}>
              <table style=${{
    width: "100%",
    borderCollapse: "collapse",
    minWidth: 480
  }}>
                <thead><tr style=${{
    background: N
  }}><th scope="col" style=${{
    padding: "8px",
    color: "#fff",
    fontSize: 9,
    fontWeight: 700,
    width: 36
  }}>RD</th>${dor.map(function (mIdx, pos) {
    return html`<th scope="col" key=${pos} style=${{
      padding: "8px 12px",
      color: "#fff",
      fontSize: 11,
      fontWeight: 700
    }}>${dmg[mIdx] || "Mgr " + (mIdx + 1)}<div style=${{
      fontSize: 8,
      color: G,
      marginTop: 1
    }}>#${pos + 1}</div></th>`;
  })}</tr></thead>
                <tbody>${[0, 1, 2, 3, 4, 5, 6].map(function (rd) {
    return html`<tr key=${rd} style=${{
      background: rd % 2 === 0 ? "#FAFAFA" : "#fff"
    }}><td style=${{
      textAlign: "center",
      fontWeight: 800,
      color: INK,
      fontSize: 12,
      padding: 8,
      background: LN
    }}>${rd + 1}</td>${dor.map(function (mIdx, col) {
      var tp = (dpk[mIdx] || [])[rd] || "";
      var ic = dr === rd && cur === mIdx && !tp;
      return html`<td key=${col} style=${{
        padding: "8px 10px",
        textAlign: "center",
        fontSize: 12,
        fontWeight: tp ? 600 : 400,
        color: tp ? N : GY,
        background: ic ? G + "25" : "inherit",
        border: ic ? "2px solid " + G : "none"
      }}>${tp ? teamL(tp, 14) : ic ? "..." : "-"}</td>`;
    })}</tr>`;
  })}</tbody>
              </table>
            </div>`}
            ${dor && dr < 7 && html`<div><div style=${{
    fontSize: 10,
    fontWeight: 700,
    color: INK,
    letterSpacing: 1.5,
    marginBottom: 8
  }}>AVAILABLE (${avail.length})</div><div style=${{
    display: "flex",
    flexWrap: "wrap",
    gap: 6
  }}>${avail.map(function (t) {
    return html`<button key=${t} onClick=${function () {
      doPick(t);
    }} style=${{
      background: "#fff",
      border: "1px solid #DDD",
      borderRadius: 6,
      padding: "6px 12px",
      fontSize: 12,
      fontWeight: 500,
      color: INK,
      fontFamily: "'Libre Franklin',sans-serif"
    }} onMouseEnter=${function (e) {
      e.currentTarget.style.background = LG;
      e.currentTarget.style.borderColor = G;
    }} onMouseLeave=${function (e) {
      e.currentTarget.style.background = "#fff";
      e.currentTarget.style.borderColor = "#DDD";
    }}>${teamL(t, 14)}</button>`;
  })}</div></div>`}
            ${dr >= 7 && html`<div style=${{
    textAlign: "center",
    padding: 20,
    background: LG,
    borderRadius: 10,
    border: "1px solid " + G
  }}><div style=${{
    fontSize: 24,
    marginBottom: 4
  }}>${"🎉"}</div><div style=${{
    fontSize: 16,
    fontWeight: 800,
    color: INK
  }}>Draft complete. Rosters locked.</div><div style=${{
    fontSize: 13,
    color: GY,
    marginTop: 4
  }}>Picks are final. See Standings and Rosters.</div><div style=${{
    marginTop: 8,
    fontSize: 12,
    color: GY
  }}>Undrafted: ${ALL_TEAMS.filter(function (t) {
    return !taken.includes(t);
  }).join(", ") || "None"}</div></div>`}
          </div>`}
            </div>
          </div>
        </div>`}


        
        ${tab === "rules" && html`<div>
          
          <div style=${{
    background: N,
    borderRadius: 8,
    padding: "32px 24px",
    textAlign: "center",
    marginBottom: 24,
    position: "relative",
    overflow: "hidden"
  }}>
            <div style=${{
    position: "absolute",
    top: 0,
    right: 0,
    width: 300,
    height: "100%",
    background: "linear-gradient(135deg,transparent 30%," + G + "10)",
    pointerEvents: "none"
  }} />
            <div style=${{
    position: "relative"
  }}>
              <div style=${{
    fontSize: 10,
    color: G,
    fontWeight: 700,
    letterSpacing: 4,
    marginBottom: 8
  }}>RULES</div>
              <div style=${{
    fontSize: 26,
    fontWeight: 900,
    color: "#fff",
    fontFamily: "'Playfair Display',serif",
    marginBottom: 6
  }}>MLB Team League 2026</div>
              <div style=${{
    fontSize: 13,
    color: "#ffffff70"
  }}>Season 12 · Est. 2015 · 4 managers · 7 teams</div>
            </div>
          </div>

          
          <div style=${{
    background: LG,
    borderRadius: 10,
    padding: "20px 24px",
    marginBottom: 24,
    border: "1px solid " + G + "40",
    textAlign: "center"
  }}>
            <div style=${{
    fontSize: 22,
    fontWeight: 900,
    color: INK,
    fontFamily: "'Playfair Display',serif"
  }}>WINS ARE ALL THAT MATTER</div>
            <div style=${{
    fontSize: 12,
    color: GY,
    marginTop: 6
  }}>No points. No stats. No playoffs. Most regular season wins across 7 teams takes it.</div>
          </div>

          
          <div style=${{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
    gap: 16,
    marginBottom: 24
  }}>
            ${[{
    icon: "01",
    title: "THE GAME",
    items: ["4 managers draft MLB teams. Most regular season wins takes the league.", "Each manager drafts 7 MLB teams in a live snake draft.", "Opening Day (Mar 25) through the last regular season game (Sep 27), every win counts.", "Most combined wins is the champion.", "Season 12. Est. 2015."]
  }, {
    icon: "02",
    title: "THE DRAFT",
    items: ["Snake draft. 7 rounds, 4 managers, 28 teams.", "2 of 30 MLB teams go undrafted.", "Order is a one-time randomizer on draft night, then locked.", "Odd rounds follow the order. Even rounds reverse it.", "Picks are final. No trades, drops, or substitutions.", "Enter manager names before the order is set.", "2026 draft: March 16, 2026."]
  }, {
    icon: "03",
    title: "SCORING & STANDINGS",
    items: ["Only regular season wins count. Losses, win percentage, and the postseason do not.", "Each manager's 7 team wins are totaled and ranked.", "Standings update through the season.", "Weekly arrows show who rose or fell.", "Badges include Century Club, Sharpshooter, and Clean Sweep."]
  }, {
    icon: "04",
    title: "TIEBREAKER",
    items: ["Tied on total wins: the manager whose best team has the most wins takes it.", "Example: both at 580. Best teams 95 and 91. The 95 wins."]
  }, {
    icon: "05",
    title: "FREE TO PLAY",
    items: ["No entry fee.", "No prizes.", "The regular season champ takes the league title.", "The manager who drafted the World Series winner takes that side contest.", "Best single team: bragging rights and the Sharpshooter badge."]
  }, {
    icon: "06",
    title: "WORLD SERIES",
    items: ["Draft the 2026 World Series winner.", "No extra pick. A drafted team winning is enough.", "If an undrafted team wins the World Series, everyone is banned. No appeals."]
  }, {
    icon: "07",
    title: "COMMISSIONER",
    items: ["The commissioner runs the league, updates records, and settles disputes.", "Admin can edit records, undo picks, and save weekly snapshots.", "Admin actions need the commissioner's Google sign-in.", "Commissioner: Mike Rippe (@michaelrippe)"]
  }, {
    icon: "08",
    title: "LEAGUE HISTORY",
    items: ["2025 champ: Rippe (Ripcity), 603 wins.", "2025 runner-up: G$, 587 wins. Margin: 16.", "2025 third: Swaggy, 573 wins.", "2025 fourth: Schoen, 564 wins.", "A champion every year since 2015."]
  }].map(function (section) {
    return html`<div key=${section.title} style=${{
      background: "#fff",
      borderRadius: 8,
      overflow: "hidden",
      border: "1px solid #e7e1d4"
    }}>
              <div style=${{
      background: N,
      padding: "12px 20px",
      display: "flex",
      alignItems: "center",
      gap: 12
    }}>
                <span style=${{
      color: G,
      fontSize: 16,
      fontWeight: 900,
      fontFamily: "'Playfair Display',serif"
    }}>${section.icon}</span>
                <span style=${{
      color: "#fff",
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: 1
    }}>${section.title}</span>
              </div>
              <div style=${{
      padding: "16px 20px"
    }}>
                ${section.items.map(function (item, i) {
      return html`<div key=${i} style=${{
        fontSize: 12,
        color: GY,
        lineHeight: 1.7,
        marginBottom: 6,
        paddingLeft: 10,
        borderLeft: "2px solid " + (i === 0 ? G : "transparent")
      }}>
                  ${item}
                </div>`;
    })}
              </div>
            </div>`;
  })}
          </div>

          
          <div style=${{
    background: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    border: "1px solid #e7e1d4",
    marginBottom: 24
  }}>
            <div style=${{
    background: N,
    padding: "12px 20px"
  }}><span style=${{
    color: "#fff",
    fontSize: 12,
    fontWeight: 700
  }}>2026 DATES</span></div>
            <div style=${{
    padding: "16px 20px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 12
  }}>
              ${[{
    date: "Mar 16",
    label: "Draft Night",
    status: "COMPLETE"
  }, {
    date: "Mar 25",
    label: "Opening Day - NYY @ SF",
    status: "3 DAYS"
  }, {
    date: "Jul 14",
    label: "All-Star Break",
    status: "UPCOMING"
  }, {
    date: "Jul 31",
    label: "Trade Deadline",
    status: "UPCOMING"
  }, {
    date: "Sep 27",
    label: "Regular Season Ends",
    status: "UPCOMING"
  }, {
    date: "Oct",
    label: "World Series",
    status: "UPCOMING"
  }].map(function (d) {
    return html`<div key=${d.label} style=${{
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "8px 0"
    }}>
                <div style=${{
      minWidth: 50,
      fontSize: 13,
      fontWeight: 800,
      color: INK
    }}>${d.date}</div>
                <div style=${{
      flex: 1
    }}>
                  <div style=${{
      fontSize: 12,
      fontWeight: 600,
      color: INK
    }}>${d.label}</div>
                </div>
                <span style=${{
      fontSize: 9,
      fontWeight: 700,
      color: d.status === "COMPLETE" ? GR : d.status === "3 DAYS" ? G : GY,
      letterSpacing: 1
    }}>${d.status}</span>
              </div>`;
  })}
            </div>
          </div>

          
          <div style=${{
    marginTop: 24,
    background: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    border: "1px solid #e7e1d4",
    marginBottom: 24
  }}>
            <div style=${{
    background: N,
    padding: "12px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  }}>
              <span style=${{
    color: "#fff",
    fontSize: 12,
    fontWeight: 700
  }}>MORE LEAGUES</span>
              ${isAdmin && html`<span style=${{
    color: G,
    fontSize: 9
  }}>EARLY ACCESS</span>`}
            </div>
            <div style=${{
    padding: "16px 20px"
  }}>
              <div style=${{
    display: "flex",
    gap: 12,
    marginBottom: 16,
    flexWrap: "wrap",
    justifyContent: "center"
  }}>
                ${[{
    name: "NFL",
    logo: "https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/nfl.png&w=100",
    when: "Fall 2026"
  }, {
    name: "NBA",
    logo: "https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/nba.png&w=100",
    when: "Fall 2026"
  }, {
    name: "World Cup",
    logo: "",
    when: "Summer 2026"
  }, {
    name: "NHL",
    logo: "https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/nhl.png&w=100",
    when: "2027"
  }].map(function (lg) {
    var sel = signLeagues.includes(lg.name);
    return html`<div key=${lg.name} onClick=${isAdmin ? function () {
      toggleLeague(lg.name);
    } : undefined} style=${{
      textAlign: "center",
      padding: "12px 16px",
      borderRadius: 10,
      border: sel ? "2px solid " + G : "1px solid #e7e1d4",
      cursor: isAdmin ? "pointer" : "default",
      minWidth: 80
    }}>
                    ${lg.logo ? html`<img src=${lg.logo} alt=${lg.name} width=${36} height=${36} loading="lazy" decoding="async" style=${{
      width: 36,
      height: 36,
      objectFit: "contain",
      marginBottom: 4
    }} onError=${function (e) {
      e.target.style.display = "none";
    }} />` : html`<div style=${{
      fontSize: 22,
      marginBottom: 4
    }}>${"\u26BD"}</div>`}
                    <div style=${{
      fontSize: 11,
      fontWeight: 700,
      color: INK
    }}>${lg.name}</div>
                    <div style=${{
      fontSize: 8,
      color: sel ? GR : GY
    }}>${sel ? "SELECTED" : lg.when}</div>
                  </div>`;
  })}
              </div>
              ${isAdmin && (signSent ? html`<div style=${{
    textAlign: "center",
    padding: "12px",
    fontSize: 13,
    color: GR,
    fontWeight: 600
  }}>You're on the list!</div>` : html`<div style=${{
    display: "flex",
    gap: 8,
    flexWrap: "wrap"
  }}>
                <input value=${signName} onChange=${function (e) {
    setSignName(e.target.value);
  }} placeholder="Name" style=${{
    flex: 1,
    minWidth: 100,
    padding: "8px 12px",
    border: "1px solid #DDD",
    borderRadius: 6,
    fontSize: 12,
    fontFamily: "'Libre Franklin',sans-serif"
  }} />
                <input value=${signEmail} onChange=${function (e) {
    setSignEmail(e.target.value);
  }} placeholder="Email" type="email" style=${{
    flex: 2,
    minWidth: 150,
    padding: "8px 12px",
    border: "1px solid #DDD",
    borderRadius: 6,
    fontSize: 12,
    fontFamily: "'Libre Franklin',sans-serif"
  }} />
                <button onClick=${submitSignup} disabled=${!signName.trim() || !signEmail.trim()} style=${{
    background: signName.trim() && signEmail.trim() ? G : MG,
    color: signName.trim() && signEmail.trim() ? N : "#999",
    border: "none",
    borderRadius: 6,
    padding: "8px 20px",
    fontSize: 11,
    fontWeight: 700,
    fontFamily: "'Libre Franklin',sans-serif"
  }}>SIGN UP</button>
              </div>`)}
            </div>
          </div>

          
          <div style=${{
    background: N,
    borderRadius: 8,
    padding: "24px",
    textAlign: "center"
  }}>
            <div style=${{
    fontSize: 11,
    color: G,
    fontWeight: 700,
    letterSpacing: 3,
    marginBottom: 6
  }}>SUPPORT THE LEAGUE</div>
            <div style=${{
    fontSize: 18,
    fontWeight: 900,
    color: "#fff",
    fontFamily: "'Playfair Display',serif",
    marginBottom: 6
  }}>Coffee for the commissioner</div>
            <a href="https://venmo.com/michaelrippe?txn=pay&amount=1&note=MLB%20Team%20League%20Support" target="_blank" rel="noopener noreferrer" style=${{
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background: "#008CFF",
    color: "#fff",
    textDecoration: "none",
    padding: "10px 28px",
    borderRadius: 24,
    fontSize: 13,
    fontWeight: 700,
    fontFamily: "'Libre Franklin',sans-serif"
  }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M19.5 3.5c.8 1.1 1.2 2.3 1.2 3.8 0 4.7-4 10.8-7.2 15.1H6.8L4 3.8l5.4-.5 1.6 12.8c1.5-2.4 3.3-6.2 3.3-8.8 0-1.3-.2-2.2-.6-3l5.8-.8z" /></svg>
              $1 via Venmo
            </a>
            <div style=${{
    fontSize: 9,
    color: "#ffffff40",
    marginTop: 8
  }}>@michaelrippe</div>
          </div>
        </div>`}

      </div>

      <div className="site-footer">Team League · playteamleague.com · Live via ESPN</div>
      ${toast ? html`<div className="share-toast" role="status">${toast}</div>` : null}
    </div>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
