// ---------- credits: the one currency, earned in every game ----------
// Ranked play against people pays best, practice pays in full once a day, and trophies pay most of all.
const CR={melee:{join:5,hit:1,hitMax:40,top3:20,win:50},regatta:{finish:10,place:[40,25,15],practice:5,best:10},tennis:{win:20,loss:5},board:{win:20,draw:10,loss:5,bot:[2,4,7,12]},thief:3,trophy:[100,300,1000]};
const crTxt=n=>`${n} credit${n==1?'':'s'}`;
// practice rewards pay in full once a New York day each
function daily(key){const p=ME.p,d=nyDay();if(!p)return false;if(!Array.isArray(p.day)||p.day[0]!=d)p.day=[d,[]];if(p.day[1].includes(key))return false;p.day[1].push(key);p.day[1]=p.day[1].slice(-60);return true}
function creditInfo(){const b=openSheet('credits','How credits are earned'),p=ME.p;if(p)b.append(el('p','',`You have ${crTxt(p.eggs)}.`));
 for(const[h,L]of[['Egg melee',[`${CR.melee.join} for taking part`,`${CR.melee.hit} for each health point you knock off someone, up to ${CR.melee.hitMax} a melee`,`${CR.melee.top3} more for finishing in the top three`,`${CR.melee.win} more for being the last one standing`,'Practice melees pay nothing']],
  ['Regatta',[`Ranked race: ${CR.regatta.finish} for finishing, plus ${CR.regatta.place.join(', ')} for first, second and third in your heat`,`Practice sail: ${CR.regatta.practice} for finishing, three times a day, and ${CR.regatta.best} more, once a day, for beating your own best time of the month`]],
  ['Tennis',[`Ranked match: ${CR.tennis.win} for a win, ${CR.tennis.loss} for a loss you played out`,`Johnny Mac: ${LV.map(l=>`${l.win} on ${l.n}`).join(', ')}, in full once a day per level and 1 after that`,'Bets are extra: the winner takes both stakes']],
  ['Chess and Words',[`Ranked game: ${CR.board.win} for a win, ${CR.board.draw} for a draw, ${CR.board.loss} for a loss`,`Against the computer: ${CR.board.bot.join(', ')} by level, in full once a day per level and 1 after that`]],
  ['Around town',[`${CR.thief} for every car thief you stun`,`Trophies: ${CR.trophy[0]} for a weekly cup, ${CR.trophy[1]} for a monthly cup and ${CR.trophy[2]} for a yearly cup`]],
  ['Spending',[`Everyone starts with a bicycle. A Club cart costs ${VEH[1][2]} credits, and the Estate (${VEH[2][2]}) and Roadster (${VEH[3][2]}) are upgrades once you own it`,'You can stake credits on a tennis match']]]){b.append(el('h3','',h));const u=el('ul');for(const t of L)u.append(el('li','',t));b.append(u)}}
