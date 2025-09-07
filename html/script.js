(function(){
  let elH = document.getElementById('hours');
  let elM = document.getElementById('minutes');
  let elS = document.getElementById('seconds');

  function pad(n){ 
    return n.toString().padStart(2,'0'); 
  }

  function tick(){
    let now = new Date();
    elH.textContent = pad(now.getHours());
    elM.textContent = pad(now.getMinutes());
    elS.textContent = pad(now.getSeconds());

    let ms = now.getMilliseconds();
    setTimeout(tick, 1000 - ms + 5);
  }

  tick();
})();
