(function () {
  var toast = document.getElementById('toast');
  function say(m){ if(!toast) return; toast.textContent=m; toast.classList.add('show'); clearTimeout(say._t); say._t=setTimeout(function(){toast.classList.remove('show')},1800); }
  var c = document.getElementById('copyhash');
  if (c) c.addEventListener('click', function () {
    var v = c.getAttribute('data-hash') || '';
    if (navigator.clipboard) navigator.clipboard.writeText(v).then(function(){ say('Checksum copied'); });
    else say('Select the text and copy');
  });
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
