'use strict';
window.mountSignalArcade=root=>{
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const card=(name,desc)=>{const c=el('article','','panel half');c.append(el('h3',name),el('p',desc,'muted'));root.append(c);return c;};
const stat=(p)=>{const n=el('p','','mono');n.setAttribute('role','status');p.append(n);return n;};
const button=(parent,label,action)=>{const b=el('button',label);b.type='button';b.onclick=action;parent.append(b);return b;};
const best=(game,n)=>{try{const key='signal-best-'+game;let b=Number(localStorage.getItem(key))||0;if(n&&(!b||n<b)){b=n;localStorage.setItem(key,b);}return b?' · Best '+b:'';}catch{return '';}};
root.classList.add('grid');
const maze=card('Commit Maze','Collect the key and reach the branch gate. Focus the board for arrow keys or use the direction buttons.');
const map=['#########','#S..#..G#','#.#.#.#.#','#.#...#.#','#.###.#.#','#..K....#','#########'], dirs={Up:[0,-1],Down:[0,1],Left:[-1,0],Right:[1,0]};
const board=el('div','','arc-grid');board.tabIndex=0;board.setAttribute('aria-label','Maze board. Use arrow keys to move.');maze.append(board);
const mstat=stat(maze), mc=el('div','','controls');maze.append(mc);let M;
function mPaint(msg){board.replaceChildren(...map.flatMap((row,y)=>[...row].map((tile,x)=>{const kind=M.x===x&&M.y===y?'player':tile==='#'?'wall':tile==='K'&&!M.key?'key':tile==='G'?'goal':'';const n=el('span',({player:'●',key:'K',goal:'G'})[kind],'arc-cell'+(kind?' arc-'+kind:''));n.setAttribute('aria-hidden','true');return n;})));const open=Object.entries(dirs).filter(([, [dx,dy]])=>{const z=map[M.y+dy]?.[M.x+dx];return z&&z!=='#'&&(z!=='G'||M.key);}).map(([d])=>d);mstat.textContent=msg+' · Moves '+M.steps+best('maze')+(M.done?'':' · Row '+(M.y+1)+', column '+(M.x+1)+' · Open: '+open.join(', '));}
function mReset(){M={x:1,y:1,key:false,steps:0,done:false};mPaint('Maze ready');}
function move(dir){if(M.done)return;const [dx,dy]=dirs[dir],x=M.x+dx,y=M.y+dy,v=map[y]?.[x];if(!v||v==='#'){mPaint('Wall');return;}if(v==='G'&&!M.key){mPaint('Gate locked');return;}Object.assign(M,{x,y,steps:M.steps+1});if(v==='G'){M.done=true;best('maze',M.steps);mPaint('Branch reached!');}else if(v==='K'&&!M.key){M.key=true;mPaint('Key collected!');}else mPaint('Moved '+dir.toLowerCase());}
for(const d of ['Up','Left','Down','Right'])button(mc,d,()=>move(d));button(mc,'Restart maze',mReset);
board.onkeydown=e=>{const dir=e.key.startsWith('Arrow')&&e.key.slice(5);if(dir&&Object.hasOwn(dirs,dir)){e.preventDefault();move(dir);}};mReset();
const relay=card('Packet Relay','Confirm four packets in eight turns with five sends or fewer. Read the channel forecast and decide when to send or wait.');
const slots=['clear','data','ack','clear','data','clear','ack','clear'], forecasts={clear:'Clear channel',data:'DATA will be lost',ack:'ACK will be lost'};
const track=el('div','','arc-clock');track.setAttribute('aria-hidden','true');relay.append(track,el('p','C = Clear · D = DATA lost · A = ACK lost','muted'));const rst=stat(relay), rc=el('div','','controls');relay.append(rc);let R;
const sb=button(rc,'Send packet',()=>turn(true)), wb=button(rc,'Wait one turn',()=>turn(false));button(rc,'Restart relay',rReset);
function rPaint(msg){track.replaceChildren(...slots.map((z,i)=>el('span',z[0].toUpperCase(),R.t===i&&!R.done?'arc-now':'')));sb.disabled=wb.disabled=R.done;rst.textContent=msg+' · '+R.acks+'/4 confirmed · '+R.sends+' sends left'+best('relay')+(R.done?'':' · Next: '+forecasts[slots[R.t]]);}
function rReset(){R={t:0,acks:0,sends:5,got:false,done:false};rPaint('Relay ready');}
function turn(send){if(R.done)return;const slot=slots[R.t++];let msg='Waited';if(send){R.sends--;if(slot==='data')msg='DATA lost';else if(slot==='ack'){msg=R.got?'Duplicate ignored; ACK lost':'DATA delivered; ACK lost';R.got=true;}else{msg=R.got?'Duplicate ignored; ACK received':'DATA delivered and confirmed';R.got=false;R.acks++;}}if(R.acks===4){R.done=true;best('relay',5-R.sends);msg+=' · Relay complete!';}else if(R.t===slots.length||R.sends===0){R.done=true;msg+=' · Out of turns or sends. Restart to retry.';}rPaint(msg);}
rReset();
};