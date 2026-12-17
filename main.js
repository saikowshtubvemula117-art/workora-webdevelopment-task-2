// main.js: the page. It puts the open-or-closed sign at the top, marks today in the hours table, and runs
// the Menu button that shows the links on phones. TODO 8 is here; the sign's words come from hours.js.
import { HOURS, isOpen, statusText } from './hours.js';

const $ = (selector) => document.querySelector(selector);

// Add ?now=2026-12-07T20:45 to the address to see the sign at another moment (that one is a Monday evening).
const params = new URLSearchParams(location.search);
const now = params.has('now') ? new Date(params.get('now')) : new Date();

function showSign() {
  const sign = $('#status');
  try {
    sign.dataset.open = String(isOpen(HOURS, now));
    sign.textContent = statusText(HOURS, now);
  } catch (err) {
    sign.textContent = 'See the opening hours below';
    showProblem(err);
  }
  const today = $(`#hours-rows tr[data-day="${now.getDay()}"]`);
  if (today) {
    today.classList.add('today');
    const tag = document.createElement('span');
    tag.className = 'today-tag';
    tag.textContent = ' (today)';
    today.querySelector('th').append(tag);
  }
}

// TODO 8: the Menu button. Below 48rem (768 pixels) the links are hidden behind it, and style.css shows them
// when the button has aria-expanded="true". Write setMenu(open), then use it in three places:
//   setMenu(open): set the button's aria-expanded to 'true' or 'false' (String(open)); when it opens, move
//     the keyboard focus to the first link in the list ($('#site-nav a').focus()).
//   1. a click on the button: setMenu with the opposite of now (aria-expanded === 'true' means open);
//   2. a click on a link in the list: setMenu(false), so the menu closes as the page moves;
//   3. the Escape key while the menu is open: setMenu(false), and focus back on the button.
function setupMenu() {
  const button = $('.menu-button');
  const list = $('#site-nav');

  function setMenu(open) {
    button.setAttribute('aria-expanded', String(open));
    if (open) $('#site-nav a').focus();
  }

  button.addEventListener('click', () => {
    setMenu(button.getAttribute('aria-expanded') !== 'true');
  });

  list.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      button.focus();
    }
  });
}

// A TODO that is not written yet: say so at the bottom of the page. The note keeps the earliest TODO.
let shownTodo = Infinity;
function showProblem(err) {
  const box = $('#todo-note');
  const todo = /^TODO (\d+)/.exec(err.message);
  if (todo && Number(todo[1]) > shownTodo) return;
  if (todo) shownTodo = Number(todo[1]);
  box.textContent = todo
    ? `${err.message}. Write it, save, and reload the page. node check.mjs shows what it must do.`
    : `Something went wrong: ${err.message}. Press F12 and open the Console to see where.`;
  box.hidden = false;
}

showSign();
setupMenu();
window.kettleLane = { now };          // for trying things in the console
