/* Pawluxe Club — Holiday features 2026.
   Feature 1: Christmas shipping countdown banner (#xmasCountdown).
   Feature 2: Advent calendar (#adventCalendar) — Dec 1–25 doors reveal the
   real daily-deal product, discount and coupon code from the 2026 holiday
   campaign (codes DEC1–DEC25, each restricted to that day's product in
   Ecwid, valid that day only).
   All date logic in America/New_York. Both features hide themselves after
   Dec 31, 2026 (from Jan 1, 2027 ET). */
(function () {
  'use strict';

  var SEASON_END = Date.parse('2027-01-01T00:00:00-05:00'); /* Jan 1 2027, ET */
  var CHRISTMAS = Date.parse('2026-12-25T00:00:00-05:00'); /* Dec 25 2026, ET */
  var ORDER_BY_CUTOFF = Date.parse('2026-12-15T00:00:00-05:00'); /* after Dec 14, ET */

  function nowET() {
    /* Current calendar date in America/New_York: {y, m, d} */
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric'
    }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = parseInt(p.value, 10); });
    return { y: o.year, m: o.month, d: o.day };
  }

  function scrollToShop() {
    var shop = document.getElementById('shop');
    if (shop) shop.scrollIntoView({ behavior: 'smooth' });
  }

  /* Same on-page Ecwid pattern as bestsellers.js / collections.js (PR #12):
     never navigate away from pawluxe.club. */
  function openProduct(id) {
    scrollToShop();
    var tries = 0;
    (function attempt() {
      if (window.Ecwid && typeof window.Ecwid.openPage === 'function') {
        try { window.Ecwid.openPage('product', { id: id }); } catch (e) { /* stay on pawluxe.club */ }
        return;
      }
      tries++;
      if (tries <= 40) setTimeout(attempt, 250);
    })();
  }

  var seasonOver = Date.now() >= SEASON_END;

  /* ---------------- Feature 1: countdown banner ---------------- */
  var banner = document.getElementById('xmasCountdown');
  if (banner) {
    if (seasonOver) {
      banner.style.display = 'none';
    } else {
      var numD = document.getElementById('cdDays');
      var numH = document.getElementById('cdHours');
      var numM = document.getElementById('cdMins');
      var numS = document.getElementById('cdSecs');
      var orderBy = document.getElementById('cdOrderBy');
      var title = document.getElementById('cdTitle');
      if (orderBy) {
        if (Date.now() >= ORDER_BY_CUTOFF) {
          orderBy.innerHTML = 'The Christmas delivery window has passed for most shipped items — <strong>gift boxes still ship first from Maryland.</strong>';
        } else {
          orderBy.innerHTML = 'Order by <strong>Mon Dec 14</strong> for Christmas delivery on most items.';
        }
      }
      function pad(n) { return (n < 10 ? '0' : '') + n; }
      function tick() {
        var diff = CHRISTMAS - Date.now();
        if (diff <= 0) {
          if (title) title.textContent = '🎄 Merry Christmas from Pawluxe Club!';
          if (numD) numD.textContent = '0';
          if (numH) numH.textContent = '00';
          if (numM) numM.textContent = '00';
          if (numS) numS.textContent = '00';
          return;
        }
        var s = Math.floor(diff / 1000);
        if (numD) numD.textContent = Math.floor(s / 86400);
        if (numH) numH.textContent = pad(Math.floor(s % 86400 / 3600));
        if (numM) numM.textContent = pad(Math.floor(s % 3600 / 60));
        if (numS) numS.textContent = pad(s % 60);
        setTimeout(tick, 1000);
      }
      tick();
    }
  }

  /* ---------------- Feature 2: Advent calendar ---------------- */
  var IMG = 'https://d2j6dbq0eux0bg.cloudfront.net/images/140961751/products/';
  /* day, product id, display name, % off, code, regular price, deal price, image file */
  var DEALS = [
    [1, 857138777, 'Handmade Fuji Apple Rope Toy', 15, 'DEC1', 8.40, 7.14, '6126539177.jpg'],
    [2, 857138778, 'Handmade Banana Rope Toy', 25, 'DEC2', 7.35, 5.51, '6126538417.jpg'],
    [3, 878568993, 'Christmas Tree Pet Toy', 15, 'DEC3', 12.60, 10.71, '6419520211.jpg'],
    [4, 878580800, 'Poinsettia Blossom Snuffle Flower', 25, 'DEC4', 37.80, 28.35, '6419522443.jpg'],
    [5, 857138829, "Azea's Pick Grooming Powder", 10, 'DEC5', 39.38, 35.44, '6127023127.jpg'],
    [6, 878568994, 'Frankie Doxie Dachshund Pet Toy', 10, 'DEC6', 26.25, 23.63, '6419520185.jpg'],
    [7, 857142788, 'Golden Retriever Christmas House Flag', 25, 'DEC7', 43.49, 32.62, '6126564777.jpg'],
    [8, 878890873, 'Homemade Dog Treats — Chicken Treat 1/2lb', 15, 'DEC8', 10.49, 8.92, '6427874418.png'],
    [9, 878890879, 'Cherry Blossom Snuffle Flower', 25, 'DEC9', 37.80, 28.35, '6427912200.jpg'],
    [10, 857138776, 'Miss Yellow Daylily Tug Snuffle', 15, 'DEC10', 42.00, 35.70, '6126538423.jpg'],
    [11, 878568995, 'Lavender Blossom Snuffle Flower', 25, 'DEC11', 37.80, 28.35, '6419522437.jpg'],
    [12, 878580801, 'The Crab Dog Toy', 10, 'DEC12', 13.65, 12.29, '6419522449.jpg'],
    [13, 857138269, 'Monli Large Pineapple Rope Toy', 10, 'DEC13', 14.70, 13.23, '6126538429.jpg'],
    [14, 857138777, 'Handmade Fuji Apple Rope Toy', 25, 'DEC14', 8.40, 6.30, '6126539177.jpg'],
    [15, 857138778, 'Handmade Banana Rope Toy', 15, 'DEC15', 7.35, 6.25, '6126538417.jpg'],
    [16, 857138829, "Azea's Pick Grooming Powder", 25, 'DEC16', 39.38, 29.54, '6127023127.jpg'],
    [17, 878580800, 'Poinsettia Blossom Snuffle Flower', 15, 'DEC17', 37.80, 32.13, '6419522443.jpg'],
    [18, 857138829, "Azea's Pick Grooming Powder", 25, 'DEC18', 39.38, 29.54, '6127023127.jpg'],
    [19, 878568994, 'Frankie Doxie Dachshund Pet Toy', 10, 'DEC19', 26.25, 23.63, '6419520185.jpg'],
    [20, 857142788, 'Golden Retriever Christmas House Flag', 10, 'DEC20', 43.49, 39.14, '6126564777.jpg'],
    [21, 878890873, 'Homemade Dog Treats — Chicken Treat 1/2lb', 25, 'DEC21', 10.49, 7.87, '6427874418.png'],
    [22, 878890879, 'Cherry Blossom Snuffle Flower', 15, 'DEC22', 37.80, 32.13, '6427912200.jpg'],
    [23, 857138776, 'Miss Yellow Daylily Tug Snuffle', 25, 'DEC23', 42.00, 31.50, '6126538423.jpg'],
    [24, 878568993, 'Christmas Tree Pet Toy', 15, 'DEC24', 12.60, 10.71, '6419520211.jpg'],
    [25, 878580801, 'The Crab Dog Toy', 25, 'DEC25', 13.65, 10.24, '6419522449.jpg']
  ];

  var advSection = document.getElementById('adventCalendar');
  if (advSection) {
    if (seasonOver) {
      advSection.style.display = 'none';
    } else {
      var grid = document.getElementById('adventGrid');
      var panel = document.getElementById('adventPanel');
      var et = nowET();
      /* Effective "today" for the calendar: before Dec 1 nothing opens;
         Dec 1–25 that day; after Dec 25 everything is openable. */
      var todayDay = 0;
      if (et.y === 2026 && et.m === 12) todayDay = Math.min(et.d, 25);
      else if (et.y === 2026 && et.m === 11) todayDay = 0;
      else if (et.y === 2026) todayDay = 0;
      if (et.y === 2026 && et.m === 12 && et.d > 25) todayDay = 25;

      function money(n) { return '$' + Number(n).toFixed(2); }

      function showDeal(deal, doorBtn) {
        var day = deal[0], id = deal[1], name = deal[2], pct = deal[3],
            code = deal[4], was = deal[5], now = deal[6], img = deal[7];
        var state = day < todayDay ? 'past' : (day === todayDay ? 'today' : 'future');
        panel.innerHTML = '';
        var imgEl = document.createElement('img');
        imgEl.src = IMG + id + '/' + img;
        imgEl.alt = name;
        imgEl.loading = 'lazy';
        panel.appendChild(imgEl);
        var body = document.createElement('div');
        body.className = 'advPanelBody';
        var dayLab = document.createElement('span');
        dayLab.className = 'advPanelDay';
        dayLab.textContent = 'December ' + day + (state === 'today' ? " — today's treat!" : '');
        body.appendChild(dayLab);
        var nameEl = document.createElement('span');
        nameEl.className = 'advPanelName';
        nameEl.textContent = name;
        body.appendChild(nameEl);
        if (state === 'future') {
          var lockNote = document.createElement('p');
          lockNote.className = 'advPanelNote';
          lockNote.textContent = '🔒 Come back Dec ' + day + ' to open this door.';
          body.appendChild(lockNote);
        } else {
          var dealEl = document.createElement('span');
          dealEl.className = 'advPanelDeal';
          dealEl.innerHTML = '<strong>' + pct + '% off</strong> — <span class="advWas">' +
            money(was) + '</span> <span class="advNow">' + money(now) + '</span> with code:';
          body.appendChild(dealEl);
          var codeEl = document.createElement('span');
          codeEl.className = 'advCode';
          codeEl.textContent = code;
          body.appendChild(codeEl);
          var note = document.createElement('p');
          note.className = 'advPanelNote';
          note.textContent = state === 'today'
            ? 'Use this code at checkout — today only! Every order ships anywhere in the US for a flat $6.'
            : "That day's treat — code expired, but the product's still lovely. Every order ships anywhere in the US for a flat $6.";
          body.appendChild(note);
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'btn gold advShopBtn';
          btn.textContent = 'Shop Now';
          btn.setAttribute('aria-label', 'Shop ' + name + ' in the Pawluxe shop');
          btn.addEventListener('click', function () { openProduct(id); });
          body.appendChild(btn);
          if (doorBtn) doorBtn.classList.add('isOpened');
        }
        panel.appendChild(body);
        panel.hidden = false;
      }

      DEALS.forEach(function (deal, i) {
        var day = deal[0];
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'advDoor c' + (i % 7);
        var state = day < todayDay ? 'past' : (day === todayDay ? 'today' : 'future');
        if (state === 'today') b.classList.add('isToday');
        if (state === 'future') { b.classList.add('isLocked'); b.setAttribute('aria-disabled', 'true'); }
        b.setAttribute('aria-label',
          'December ' + day + (state === 'future' ? ' — locked, come back Dec ' + day :
          ' — open the door for ' + deal[2]));
        var num = document.createElement('span');
        num.className = 'advNum';
        num.textContent = day;
        b.appendChild(num);
        var lab = document.createElement('span');
        lab.className = 'advState';
        lab.textContent = state === 'today' ? '★ Today' : (state === 'future' ? '🔒 Locked' : 'Open');
        b.appendChild(lab);
        b.addEventListener('click', function () { showDeal(deal, b); });
        grid.appendChild(b);
        if (state === 'today') b.click();
      });
    }
  }
})();
