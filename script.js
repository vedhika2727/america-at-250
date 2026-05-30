// ── SCENARIO DATA ──
const scenarios=[
  {
    era:'Colonial America · 1765',
    title:'Taxed Without a Vote',
    situation:'The British Parliament has just passed the Stamp Act, placing a direct tax on every newspaper, pamphlet, and legal document in the colonies. You are a Boston merchant. Your local assembly had no say in this law. No colonial representative sits in Parliament. The tax collectors are arriving next week.',
    prompt:'What is the most powerful argument against this tax?',
    choices:[
      {letter:'A',text:'The tax is too expensive and will hurt trade.',correct:false},
      {letter:'B',text:'We never agreed to be governed by Parliament — they have no right to tax us without our consent.',correct:true},
      {letter:'C',text:'We should pay the tax and petition politely for a refund.',correct:false},
    ],
    verdict:'Correct — this is the consent of the governed argument.',
    wrongVerdict:'Not quite — the deeper issue is one of consent, not just cost.',
    explanation:'The colonists\' most powerful argument wasn\'t economic — it was philosophical. A government\'s authority to tax derives from the consent of the governed. Since colonists had no representatives in Parliament, Parliament had no legitimate authority over them. This reasoning, "No taxation without representation," became the seed of the Declaration\'s central claim.',
    quote:'"Governments are instituted among Men, deriving their just powers from the <mark>consent of the governed</mark>."',
    quoteSource:'Declaration of Independence, 1776'
  },
  {
    era:'Early Republic · 1798',
    title:'The Sedition Act',
    situation:'Congress has passed the Alien and Sedition Acts, making it illegal to criticize the President or Congress in print. A newspaper editor in Philadelphia has been arrested for writing that President Adams\' policies are harmful to the republic. He sits in jail awaiting trial.',
    prompt:'Which founding principle does this law most directly violate?',
    choices:[
      {letter:'A',text:'It violates the right to bear arms.',correct:false},
      {letter:'B',text:'It violates freedom of speech and press — core to holding government accountable.',correct:true},
      {letter:'C',text:'It is fine — the government must protect itself from false criticism.',correct:false},
    ],
    verdict:'Exactly right — free speech protects the governed from government.',
    wrongVerdict:'Think about what right is directly being suppressed here.',
    explanation:'Silencing critics of the government is precisely the kind of tyranny the Declaration warned against. If citizens cannot speak, write, or protest — they cannot meaningfully give or withdraw consent. The First Amendment exists because the Founders understood that free expression is how the people hold power accountable. The Sedition Acts were widely condemned and eventually allowed to expire.',
    quote:'"Whenever any Form of Government becomes destructive of these ends, it is the <mark>Right of the People to alter or to abolish it</mark>."',
    quoteSource:'Declaration of Independence, 1776'
  },
  {
    era:'Civil War Era · 1857',
    title:'Dred Scott\'s Case',
    situation:'The Supreme Court has ruled in Dred Scott v. Sandford that enslaved people are not citizens, have no legal standing to sue, and that Congress cannot prohibit slavery in new territories. The decision declares that the Declaration\'s phrase "all men are created equal" was never meant to apply to Black Americans.',
    prompt:'How does Abraham Lincoln most powerfully respond to this logic?',
    choices:[
      {letter:'A',text:'He accepts the ruling and focuses on other issues.',correct:false},
      {letter:'B',text:'He argues the Declaration\'s promises were aspirational — meant to expand over time to include everyone.',correct:true},
      {letter:'C',text:'He argues the Constitution alone determines rights, not the Declaration.',correct:false},
    ],
    verdict:'Right — Lincoln treated the Declaration as a living promise, not a closed contract.',
    wrongVerdict:'Lincoln actually confronted this head-on using the Declaration itself.',
    explanation:'Lincoln argued that the Founders knew they weren\'t perfectly living up to "all men are created equal" — but they enshrined it as a standard to strive toward. The Declaration wasn\'t a description of present reality in 1776; it was a promise about what America must become. This framing became the moral engine of the antislavery movement and later the Civil Rights Movement.',
    quote:'"We hold these truths to be self-evident, that <mark>all men are created equal</mark>, that they are endowed by their Creator with certain unalienable Rights."',
    quoteSource:'Declaration of Independence, 1776'
  },
  {
    era:'Civil Rights Era · 1963',
    title:'Letter from Birmingham Jail',
    situation:'Dr. Martin Luther King Jr. has been arrested for leading peaceful protests in Birmingham, Alabama. White clergymen publish an open letter calling his protests "unwise and untimely." They argue he should wait for change to happen through courts and legislatures rather than taking direct action in the streets.',
    prompt:'How does Dr. King justify the right to nonviolent protest?',
    choices:[
      {letter:'A',text:'He argues that protest is necessary because waiting relies on the consent of those who benefit from injustice.',correct:true},
      {letter:'B',text:'He argues that protest is faster than going to court.',correct:false},
      {letter:'C',text:'He argues that the clergymen are wrong to have opinions on politics.',correct:false},
    ],
    verdict:'Precisely — King invoked the Declaration\'s own logic against those asking him to wait.',
    wrongVerdict:'King\'s argument went much deeper than efficiency.',
    explanation:'In his Letter from Birmingham Jail, King argued that asking oppressed people to wait for their oppressors to willingly grant rights is a contradiction in terms. The Declaration says government\'s legitimacy comes from the consent of the governed — and the governed had been systematically denied the right to vote, to speak, and to be heard. Direct action was how consent was asserted when all other channels were closed.',
    quote:'"To secure these rights, Governments are instituted among Men, deriving their just powers from the <mark>consent of the governed</mark>."',
    quoteSource:'Declaration of Independence, 1776'
  },
  {
    era:'Modern Day · 2026',
    title:'A Mayor Ignores a Referendum',
    situation:'The citizens of a major city vote in a referendum to change a local zoning law. The vote passes 64% to 36%. The mayor announces he will ignore the results because he personally believes the policy change is a mistake. He says elected officials know better than voters on technical issues.',
    prompt:'What founding principle does the mayor\'s action violate?',
    choices:[
      {letter:'A',text:'The mayor is allowed to use his judgment — he was elected to lead.',correct:false},
      {letter:'B',text:'He violates the principle that government power comes from the consent of the governed — ignoring a direct vote is ignoring consent itself.',correct:true},
      {letter:'C',text:'He only violates the principle if the policy change was about rights.',correct:false},
    ],
    verdict:'Correct — this is consent of the governed in its most direct form.',
    wrongVerdict:'Think about what a direct referendum represents in terms of consent.',
    explanation:'A referendum is one of the purest expressions of consent of the governed — citizens directly expressing their will. When an official ignores it, they are claiming their judgment supersedes the people\'s authority. The Declaration is explicit: governments derive their just powers from the consent of the governed, not the other way around. Town halls, elections, and referendums are the mechanisms by which that consent is exercised and withdrawn.',
    quote:'"Governments are instituted among Men, deriving their just powers from the <mark>consent of the governed</mark> — That whenever any Form of Government becomes destructive of these ends, it is the <mark>Right of the People to alter or to abolish it</mark>."',
    quoteSource:'Declaration of Independence, 1776'
  }
];

let scIndex=0,scScore=0,scAnswered=false,scStarted=false;

// add concept + context fields to each scenario
const scConcepts=[
  {concept:'Consent of the Governed',context:'This scenario is about <strong>who has the authority to make laws</strong>. The key question: can a government impose rules on people who never agreed to be governed by it? Think about where a government\'s power actually comes from.'},
  {concept:'Unalienable Rights',context:'This scenario tests <strong>the limits of government power over speech and press</strong>. The Declaration says rights exist before government — meaning government can\'t simply take them away, even if it passes a law saying so.'},
  {concept:'All Men Are Created Equal',context:'This scenario is about <strong>who the Declaration\'s promises apply to</strong>. The Founders wrote aspirational ideals — but didn\'t fully live up to them. The question is: what do we do with a promise that was written but not kept?'},
  {concept:'Consent of the Governed',context:'This scenario asks <strong>what happens when the normal channels for expressing consent are blocked</strong>. If people can\'t vote, speak freely, or petition — how do they make their consent (or lack of it) known?'},
  {concept:'Consent of the Governed',context:'This scenario brings the Declaration into the <strong>present day</strong>. A referendum is citizens directly expressing their will. Think about what it means when an elected official overrides that direct expression of consent.'},
];
scenarios.forEach((sc,i)=>{sc.concept=scConcepts[i].concept;sc.context=scConcepts[i].context;});

const introConcepts=[
  {
    icon:'⚖️',
    title:'Unalienable Rights',
    short:'Basic rights people are born with.',
    long:'The Declaration says people have rights like life, liberty, and the pursuit of happiness. These rights do not come from the government, so the government should not be able to take them away.'
  },
  {
    icon:'🗳️',
    title:'Consent of the Governed',
    short:'Government gets its power from the people.',
    long:'This means a government is only fair when people have a voice in it. Voting, speaking up, protesting, and participating in government are all ways people show consent.'
  },
  {
    icon:'✊',
    title:'Right to Alter or Abolish',
    short:'People can change a government that fails them.',
    long:'The Declaration says that if a government stops protecting people’s rights, the people have the right to change it or replace it. This idea helped justify the American Revolution.'
  },
];

function showIntroScreen(){
  document.getElementById('sc-counter').textContent='';
  document.getElementById('sc-progress').style.width='0%';
  document.getElementById('sc-container').innerHTML=`
    <div class="sc-intro">
      <h2 class="sc-intro-heading">Before You Begin</h2>
<p class="sc-intro-sub">Before you start, learn the main ideas from the Declaration. Then use them to make choices in real moments from American history!</p>      <div class="sc-concept-cards">
        ${introConcepts.map((c,i)=>`
          <div class="sc-concept-card" id="icard-${i}" onclick="toggleIntroCard(${i})">
            <div class="sc-concept-icon">${c.icon}</div>
            <div style="flex:1;">
              <div class="sc-concept-card-title">${c.title}</div>
              <div class="sc-concept-card-short">${c.short}</div>
              <div class="sc-concept-card-long" id="icard-long-${i}">${c.long}</div>
              <span class="sc-concept-expand" id="icard-expand-${i}">+ Read more</span>
            </div>
          </div>`).join('')}
      </div>
      <button class="sc-start-btn" onclick="startScenarios()">I'm Ready — Start the Scenarios →</button>
    </div>`;
  scStarted=false;
}

function toggleIntroCard(i){
  const card=document.getElementById('icard-'+i);
  const long=document.getElementById('icard-long-'+i);
  const exp=document.getElementById('icard-expand-'+i);
  const isOpen=card.classList.contains('expanded');
  card.classList.toggle('expanded',!isOpen);
  long.style.display=isOpen?'none':'block';
  exp.textContent=isOpen?'+ Read more':'− Show less';
}

function startScenarios(){scStarted=true;scIndex=0;scScore=0;renderScenario();}

function renderScenario(){
  const total=scenarios.length;
  document.getElementById('sc-counter').textContent=`Scenario ${scIndex+1} of ${total}`;
  document.getElementById('sc-progress').style.width=((scIndex/total)*100)+'%';
  const sc=scenarios[scIndex];
  document.getElementById('sc-container').innerHTML=`
    <div class="sc-context-banner">
      <div class="sc-context-concept">
        <div class="sc-context-concept-label">Concept being tested</div>
        <div class="sc-context-concept-name">${sc.concept}</div>
      </div>
      <div class="sc-context-divider"></div>
      <div class="sc-context-text">${sc.context}</div>
    </div>
    <div class="sc-card">
      <p class="sc-era">${sc.era}</p>
      <h2 class="sc-title">${sc.title}</h2>
      <div class="sc-situation">${sc.situation}</div>
      <p class="sc-prompt">${sc.prompt}</p>
      <div class="sc-choices">
        ${sc.choices.map((c,i)=>`
          <button class="sc-choice" data-idx="${i}" onclick="chooseAnswer(${i})">
            <span class="sc-choice-letter">${c.letter}</span>
            <span>${c.text}</span>
          </button>`).join('')}
      </div>
      <div class="sc-reveal" id="sc-reveal"></div>
    </div>`;
  scAnswered=false;
}

function chooseAnswer(idx){
  if(scAnswered)return;
  scAnswered=true;
  const sc=scenarios[scIndex];
  const chosen=sc.choices[idx];
  const btns=document.querySelectorAll('.sc-choice');
  btns.forEach((btn,i)=>{
    btn.disabled=true;
    if(sc.choices[i].correct)btn.classList.add('correct');
    else if(i===idx&&!chosen.correct)btn.classList.add('wrong');
  });
  if(chosen.correct)scScore++;
  const isLast=scIndex===scenarios.length-1;
  const reveal=document.getElementById('sc-reveal');
  reveal.innerHTML=`
    <div class="sc-verdict ${chosen.correct?'right':'wrong-v'}">
      <span class="sc-verdict-icon">${chosen.correct?'✓':'✗'}</span>
      <span>${chosen.correct?sc.verdict:sc.wrongVerdict}</span>
    </div>
    <p class="sc-explanation">${sc.explanation}</p>
    <div class="sc-quote-block">
      <p class="sc-quote-label">${sc.quoteSource}</p>
      <p class="sc-quote-text">${sc.quote}</p>
    </div>
    <button class="sc-next-btn" onclick="${isLast?'showResults()':'nextScenario()'}">${isLast?'See My Results →':'Next Scenario →'}</button>`;
  reveal.classList.add('show');
  setTimeout(()=>reveal.scrollIntoView({behavior:'smooth',block:'nearest'}),80);
}

function nextScenario(){
  scIndex++;
  renderScenario();
  document.getElementById('sc-container').scrollIntoView({behavior:'smooth',block:'start'});
}

function showResults(){
  const total=scenarios.length;
  document.getElementById('sc-progress').style.width='100%';
  document.getElementById('sc-counter').textContent=`Complete!`;
  let title,msg;
  if(scScore===total){title='Founding Father Material';msg='Perfect score. You understand the Declaration\'s principles deeply — and can apply them across history. Jefferson would be impressed.';}
  else if(scScore>=total-1){title='Sharp Civic Mind';msg='You grasp the core ideas of consent, rights, and self-governance. One scenario slipped by, but your instincts are strong.';}
  else if(scScore>=total-2){title='A Good Start';msg='You\'re thinking along the right lines. Review the Declaration Explorer to sharpen your understanding of consent and unalienable rights.';}
  else{title='Keep Digging';msg='These are genuinely hard questions. Explore the Timeline and Declaration Explorer pages — the answers live there.';}
  document.getElementById('sc-container').innerHTML=`
    <div class="sc-results">
      <div><span class="sc-results-score">${scScore}</span><span class="sc-results-denom"> / ${total}</span></div>
      <h2 class="sc-results-title">${title}</h2>
      <p class="sc-results-msg">${msg}</p>
      <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
        <button class="sc-restart" onclick="restartScenarios()">Try Again</button>
        <button class="btn-ghost" onclick="showPage('explorer')">Explore the Declaration</button>
      </div>
    </div>`; 
}

function toggleSidebar(){
  const body=document.getElementById('sc-sidebar-body');
  const arrow=document.getElementById('sidebar-arrow');
  const open=body.style.display==='none';
  body.style.display=open?'block':'none';
  arrow.textContent=open?'▲ Hide':'▼ Show';
}

function restartScenarios(){scIndex=0;scScore=0;showIntroScreen();}
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-links button').forEach(b=>b.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  document.getElementById('nav-'+id).classList.add('active');
  window.scrollTo(0,0);
  if(id==='scenarios'){scIndex=0;scScore=0;showIntroScreen();}
}

// ── TIMELINE DATA ──
const tlEvents=[
  {
    year:'1215',
    event:'Magna Carta',
    img:'images/magna-carta.jpg',
    imgCaption:'Original Magna Carta, 1215 · British Library',
    teaser:'The king was not above the law.',
    desc:`<p>The Magna Carta was an early document that limited the power of the king. It showed that even rulers had to follow laws.</p><p>This idea later influenced the belief that government power should have limits.</p>`,
    significance:'This helped begin the idea that leaders should not have unlimited power.'
  },
  {
    year:'1689',
    event:'English Bill of Rights',
    img:'images/english-bill-of-rights.jpg',
    imgCaption:'English Bill of Rights, 1689',
    teaser:'More rights were protected from government abuse.',
    desc:`<p>The English Bill of Rights limited the power of the king and gave more power to Parliament.</p><p>It also protected ideas like fair elections and protection from cruel punishment. These ideas later influenced America’s Bill of Rights.</p>`,
    significance:'This helped shape the idea that people should have rights government must respect.'
  },
  {
    year:'1765',
    event:'Stamp Act & Protests',
    img:'images/stamp-act-protests.jpg',
    imgCaption:'Paul Revere’s engraving of the Boston Massacre, 1770',
    teaser:'The colonies protested being taxed without a voice.',
    desc:`<p>Britain taxed the colonies, but the colonists had no representatives in Parliament.</p><p>Many colonists believed this was unfair because they had no say in the laws being made for them.</p>`,
    significance:'This helped grow the idea of “no taxation without representation.”'
  },
  {
    year:'1776',
    event:'Declaration of Independence',
    img:'images/declaration-independence.jpg',
    imgCaption:'Original Declaration of Independence · National Archives',
    teaser:'America explained why it wanted independence.',
    desc:`<p>The Declaration of Independence announced that the colonies were separating from Britain.</p><p>It also explained America’s founding ideas: equality, rights, liberty, and government by the people.</p>`,
    significance:'The Declaration gave America its founding promises and ideals.'
  },
  {
    year:'1781',
    event:'Articles of Confederation',
    img:'images/articles-confederation.jpg',
    imgCaption:'Articles of Confederation, ratified 1781',
    teaser:'America’s first government was too weak.',
    desc:`<p>The Articles of Confederation were America’s first plan for government.</p><p>They gave most power to the states, so the national government could not do enough to solve big problems.</p>`,
    significance:'This showed that America needed a stronger government structure.'
  },
  {
    year:'1787',
    event:'Constitutional Convention',
    img:'images/constitutional-convention.jpg',
    imgCaption:'Howard Chandler Christy, “Scene at the Signing of the Constitution,” 1940',
    teaser:'Leaders created a new plan for government.',
    desc:`<p>Delegates met in Philadelphia to fix the Articles of Confederation.</p><p>Instead, they wrote a new Constitution that created three branches of government and a system of checks and balances.</p>`,
    significance:'The Constitution turned America’s ideals into a working system of government.'
  },
  {
    year:'1791',
    event:'Bill of Rights',
    img:'images/bill-of-rights.jpg',
    imgCaption:'Original Bill of Rights, 1791 · National Archives',
    teaser:'Individual freedoms were added to the Constitution.',
    desc:`<p>The Bill of Rights is the first ten amendments to the Constitution.</p><p>It protects important freedoms like speech, religion, press, fair trials, and protection from unfair searches.</p>`,
    significance:'The Bill of Rights helped protect the freedoms America had promised.'
  },
  {
    year:'1863',
    event:'Emancipation Proclamation',
    img:'images/emancipation-proclamation.jpg',
    imgCaption:'Emancipation Proclamation, signed January 1, 1863',
    teaser:'The promise of freedom was pushed forward.',
    desc:`<p>The Emancipation Proclamation declared enslaved people in Confederate states to be free.</p><p>It connected the Civil War to the larger goal of freedom and equality.</p>`,
    significance:'This was an important step toward making the Declaration’s promise of equality more real.'
  },
  {
    year:'1920',
    event:"Women's Suffrage",
    img:'images/womens-suffrage.jpg',
    imgCaption:"Women’s suffrage parade, New York City, 1917",
    teaser:'Women won the right to vote.',
    desc:`<p>The 19th Amendment gave women the constitutional right to vote.</p><p>This expanded the meaning of democracy because more Americans could finally have a voice in government.</p>`,
    significance:'This made “consent of the governed” more complete.'
  },
  {
    year:'1965',
    event:'Voting Rights Act',
    img:'images/voting-rights-act.jpg',
    imgCaption:'Selma to Montgomery march, 1965',
    teaser:'Voting rights were better protected.',
    desc:`<p>The Voting Rights Act helped protect Black Americans from unfair voting barriers.</p><p>It made it harder for states to block people from voting because of race.</p>`,
    significance:'This helped America move closer to equal participation in democracy.'
  },
  {
    year:'2026',
    event:"America's 250th Birthday",
    img:'images/america-250-flag.png',
    imgCaption:'The United States of America · 250 years',
    teaser:'America looks back 250 years later.',
    desc:`<p>In 2026, America turns 250 years old.</p><p>This anniversary is a chance to look back at the Declaration, the Constitution, and the ideas that still shape the country today.</p>`,
    significance:'America’s founding ideas are still important 250 years later.'
  }
];
let activeCard=null;

function buildTimeline(){
  const track=document.getElementById('tl-track');
  tlEvents.forEach((ev,i)=>{
    const isDown=i%2===1;
    const card=document.createElement('div');
    card.className='tl-card'+(isDown?' down':'');
    const imgBlock=`<div class="tl-img-wrap"><img src="${ev.img}" alt="${ev.event}" loading="lazy"><div class="tl-img-label">${ev.imgCaption}</div></div>`;
    const textBlock=`<div class="tl-year-badge">${ev.year}</div><div class="tl-event-name">${ev.event}</div><div class="tl-teaser">${ev.teaser}</div>`;
    card.innerHTML=`
      <div class="tl-upper">${isDown ? imgBlock : textBlock}</div>
      <div class="tl-dot-wrap"><div class="tl-dot"></div></div>
      <div class="tl-lower">${isDown ? textBlock : imgBlock}</div>`;
    card.addEventListener('click',()=>openDetail(ev,card,i));
    track.appendChild(card);
  });

  // drag to scroll
  const outer=document.getElementById('tl-track-outer');
  let isDown2=false,startX,scrollLeft;
  outer.addEventListener('mousedown',e=>{isDown2=true;startX=e.pageX-outer.offsetLeft;scrollLeft=outer.scrollLeft;});
  outer.addEventListener('mouseleave',()=>isDown2=false);
  outer.addEventListener('mouseup',()=>isDown2=false);
  outer.addEventListener('mousemove',e=>{if(!isDown2)return;e.preventDefault();const x=e.pageX-outer.offsetLeft;const walk=(x-startX)*1.5;outer.scrollLeft=scrollLeft-walk;});
}

function openDetail(ev,cardEl,idx){
  const detail=document.getElementById('tl-detail');
  // if same card, close
  if(activeCard===cardEl){
    activeCard.classList.remove('active');
    activeCard=null;
    detail.style.display='none';
    return;
  }
  if(activeCard)activeCard.classList.remove('active');
  activeCard=cardEl;
  cardEl.classList.add('active');

  detail.style.display='block';
  detail.innerHTML=`
    <div class="tl-detail">
      <div class="tl-detail-inner">
        <div>
          <div class="tl-detail-year">${ev.year}</div>
          <div class="tl-detail-event">${ev.event}</div>
          <div class="tl-detail-desc">${ev.desc}</div>
          <div class="tl-detail-sig-label">Why it matters</div>
          <div class="tl-detail-sig">${ev.significance}</div>
          <button class="tl-detail-close" onclick="closeDetail()">✕ Close</button>
        </div>
        <div>
          <img class="tl-detail-img" src="${ev.img}" alt="${ev.event}">
          <p style="font-size:0.68rem;color:#6b5d4f;margin-top:0.5rem;font-style:italic;">${ev.imgCaption}</p>
        </div>
      </div>
    </div>`;

  // scroll into view smoothly
  setTimeout(()=>detail.scrollIntoView({behavior:'smooth',block:'nearest'}),50);
}

function closeDetail(){
  if(activeCard)activeCard.classList.remove('active');
  activeCard=null;
  document.getElementById('tl-detail').style.display='none';
}


// ── DECLARATION EXPLORER ──
const phrases=[
  {
    id:'p1',
    text:'We hold these truths to be self-evident',
    y1776:'This means the writers believed these ideas were clearly true. They were saying that rights and equality did not need to be approved by a king or government.',
    today:'This still matters because it reminds us that some basic rights should belong to people simply because they are human.'
  },
  {
    id:'p2',
    text:'that all men are created equal',
    y1776:'This phrase said that people are not born better than others because of family, wealth, or title. At the same time, America did not fully live up to this idea because slavery still existed and many people were left out.',
    today:'This line became important for later movements for freedom, civil rights, and equality. It reminds America to keep working toward the promise it made.'
  },
  {
    id:'p3',
    text:'endowed by their Creator with certain unalienable Rights',
    y1776:'This means rights are not given by government. The Declaration says people are born with certain rights, so a ruler should not be able to simply take them away.',
    today:'This idea still shapes how Americans think about freedom. Rights are not supposed to be treated like privileges that can disappear whenever the government chooses.'
  },
  {
    id:'p4',
    text:'Life, Liberty and the pursuit of Happiness',
    y1776:'These were the basic rights the Declaration named. Life means safety, liberty means freedom, and the pursuit of happiness means people should be able to build a meaningful life.',
    today:'These words still matter because they connect freedom to everyday life. They ask whether people have the chance to live freely and make choices for themselves.'
  },
  {
    id:'p5',
    text:'Governments are instituted among Men',
    y1776:'This means government is created by people. It is not supposed to exist just to protect rulers or give power to one person.',
    today:'This still matters because government should serve the people. Leaders are supposed to be responsible to the citizens they represent.'
  },
  {
    id:'p6',
    text:'deriving their just powers from the consent of the governed',
    y1776:'This means government gets its power from the people. A government is only fair when the people have a voice in it.',
    today:'This idea is still important in voting, protest, public opinion, and civic participation. Democracy depends on people being able to have a say.'
  }
];
const declarationHTML=`<span class="phrase" data-id="p1">We hold these truths to be self-evident</span>, <span class="phrase" data-id="p2">that all men are created equal</span>, that they are <span class="phrase" data-id="p3">endowed by their Creator with certain unalienable Rights</span>, that among these are <span class="phrase" data-id="p4">Life, Liberty and the pursuit of Happiness</span>. — That to secure these rights, <span class="phrase" data-id="p5">Governments are instituted among Men</span>, <span class="phrase" data-id="p6">deriving their just powers from the consent of the governed</span>, — That whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it, and to institute new Government, laying its foundation on such principles and organizing its powers in such form, as to them shall seem most likely to effect their Safety and Happiness.`;

function buildExplorer(){
  document.getElementById('dec-text').innerHTML=declarationHTML;
  document.querySelectorAll('.phrase').forEach(el=>{
    el.addEventListener('click',()=>{
      const data=phrases.find(p=>p.id===el.dataset.id);
      document.querySelectorAll('.phrase').forEach(p=>p.classList.remove('active'));
      el.classList.add('active');
      document.getElementById('panel-phrase').textContent='\u201C'+data.text+'\u201D';
      document.getElementById('panel-1776').textContent=data.y1776;
      document.getElementById('panel-today').textContent=data.today;
      document.getElementById('panel-idle').classList.add('hidden');
      document.getElementById('panel-content').classList.add('visible');
    });
  });
}

buildTimeline();
buildExplorer();