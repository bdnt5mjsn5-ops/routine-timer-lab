// Pure deadline-based engine, shared by UI and automated tests.
(function(root){
  const names=['Stretch','Breathe','Relax'];
  function advance(s,now){
    const events=[];
    if(s.status!=='running')return {session:s,events};
    let n={...s};
    while(n.status==='running' && now>=n.deadline){
      const scheduled=n.deadline, completed=n.index;
      n.index++;
      if(n.index>=names.length){n.status='complete';n.deadline=null;}
      else n.deadline=scheduled+n.duration*1000;
      events.push({completed,scheduled,observed:now,next:n.status==='complete'?null:n.index});
    }
    return {session:n,events};
  }
  const api={names,advance};if(typeof module!=='undefined')module.exports=api;else root.TimerEngine=api;
})(globalThis);
