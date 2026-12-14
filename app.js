var KEY = 'midoo_notes_v1';
var list = document.getElementById('list');
var empty = document.getElementById('empty');
var input = document.getElementById('txt');

function load() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
}
function save(items) {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
}
function render() {
  var items = load();
  list.innerHTML = '';
  empty.style.display = items.length ? 'none' : 'block';
  items.forEach(function (text, i) {
    var li = document.createElement('li');
    var span = document.createElement('span');
    span.textContent = text;
    var del = document.createElement('button');
    del.textContent = 'امسح';
    del.onclick = function () {
      var next = load();
      next.splice(i, 1);
      save(next);
      render();
    };
    li.appendChild(span);
    li.appendChild(del);
    list.appendChild(li);
  });
}
document.getElementById('add').onclick = function () {
  var v = input.value.trim();
  if (!v) return;
  var items = load();
  items.unshift(v);
  save(items);
  input.value = '';
  render();
};
input.addEventListener('keydown', function (e) { if (e.key === 'Enter') document.getElementById('add').click(); });
render();
