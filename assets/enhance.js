/* ==========================================================================
   enhance.js: shared additions for every page.
   Loaded at the end of <body>, after the page's own script that defines T.
   1. Adds translation keys for the new sections and form fields to T.
   2. Adds booking fields to the contact form.
   3. Adds an accessibility statement link to the footer.
   ========================================================================== */
(function () {
  'use strict';

  if (typeof T === 'undefined' || !T.he || !T.en) {
    throw new Error('enhance.js: the page translation table T is missing. Load this file after the page script.');
  }

  var isLight = /-light\.html$/.test(location.pathname) || document.documentElement.dataset.theme === 'light';
  var suffix = isLight ? '-light' : '';

  var X = {
    he: {
      // Home: hero and the two worlds
      heroCtaLec: 'הרצאות חוסן והשראה',
      heroCtaTech: 'הכשרות וייעוץ AI',
      worldsSub: 'שני עולמות, אותה אישיות',
      worldLecFor: 'למי זה מתאים',
      worldLecChips: '<li>ארגונים ו־HR</li><li>צוותי חינוך</li><li>אנשי ונשות טיפול</li><li>נשים וקהילות</li><li>בני ובנות נוער</li>',
      worldLecCta: 'לכל ההרצאות ›',
      worldTechBody: 'הכשרות AI, ייעוץ וליווי בהטמעה, ומיפוי ועיבוד נתונים מרחביים, לארגונים, לגופי תכנון ולחברות מיפוי.',
      worldTechFor: 'מה אפשר לקבל',
      worldTechChips: '<li>הרצאות AI</li><li>סדנאות מעשיות</li><li>הכשרה של 20 שעות אקדמיות</li><li>AI לתכנון עירוני</li><li>AI למיפוי</li><li>ליווי בהטמעה</li>',
      worldTechCta: 'להכשרות ולשירותים ›',

      // Technology: training section
      trEyebrow: 'הכשרות והרצאות AI',
      trH2: 'מהרצאה ועד הכשרה מלאה',
      trLead: 'שלוש דרכים להכניס בינה מלאכותית לעבודה של הצוות, לפי העומק שמתאים לארגון.',
      tr1Num: 'שלב 01', tr1Title: 'הרצאה', tr1M1: '60 עד 90 דקות', tr1M2: 'כל גודל קהל',
      tr1Text: 'היכרות עם מה שבינה מלאכותית יודעת לעשות היום, דוגמאות מהשטח ומענה לשאלות של הקהל.',
      tr1Out: '<b>תוצר:</b> תמונה ברורה של ההזדמנויות והמגבלות בארגון',
      tr2Num: 'שלב 02', tr2Title: 'סדנה מעשית', tr2M1: '3 עד 4 שעות', tr2M2: 'עד 25 משתתפים/ות',
      tr2Text: 'עבודה מעשית עם כלי AI על משימות אמיתיות של הצוות, עם ליווי צמוד בזמן הסדנה.',
      tr2Out: '<b>תוצר:</b> תהליך עבודה אחד שכבר עובד עם AI',
      tr3Num: 'שלב 03', tr3Title: 'הכשרה מלאה', tr3M1: '20 שעות אקדמיות', tr3M2: 'קבוצה קבועה',
      tr3Text: 'מפגשים מדורגים עם תרגול בין המפגשים, באחד משלושת המסלולים שלמטה.',
      tr3Out: '<b>תוצר:</b> צוות שעובד עם AI באופן עצמאי, עם תוצרים מהעבודה עצמה',
      trTracksH: 'מסלולי ההכשרה: 20 שעות אקדמיות',
      trForLbl: 'למי:',
      trk1Title: 'הכשרה בסיסית: AI לעבודה היומיומית',
      trk1For: 'צוותים מכל תחום, בלי ידע קודם',
      trk1Items: '<li>עבודה נכונה עם צ׳אטבוטים וניסוח הנחיות</li><li>כתיבה, סיכום וניתוח מסמכים</li><li>אוטומציה פשוטה של משימות חוזרות</li><li>פרטיות, אבטחת מידע ושיקול דעת</li>',
      trk2Title: 'AI לתכנון עירוני',
      trk2For: 'מתכננות ומתכננים, אדריכליות ואדריכלים, צוותי תכנון ברשויות ובמשרדים',
      trk2Items: '<li>ניתוח מסמכי תכנון ותקנונים בעזרת AI</li><li>עבודה עם נתונים מרחביים ושכבות מידע</li><li>ניתוחי תרחישים והצגת חלופות</li><li>הכנת חומרים לוועדות ולשיתוף ציבור</li>',
      trk3Title: 'AI למיפוי ולמערכות מידע גיאוגרפי',
      trk3For: 'חברות מיפוי, צוותי GIS, מודדות ומודדים',
      trk3Items: '<li>ראייה ממוחשבת לחילוץ מידע מתמונות ומצילומי 360 מעלות</li><li>עיבוד וניתוח נתונים מרחביים בעזרת AI</li><li>אוטומציה של תהליכי מיפוי</li><li>בקרת איכות של תוצרי מיפוי</li>',
      trkBtn: 'לפרטים על המסלול',
      trkSubject1: 'הכשרה: AI לעבודה היומיומית',
      trkSubject2: 'הכשרה: AI לתכנון עירוני',
      trkSubject3: 'הכשרה: AI למיפוי',
      svcHead: 'ייעוץ וליווי טכנולוגי',

      // Contact form: booking fields
      xLblType: 'נושא הפנייה',
      xLblFormat: 'פורמט',
      xLblDate: 'תאריך משוער',
      xLblSize: 'מספר משתתפים משוער',
      xOptChoose: 'בחירה',
      xOptLecture: 'הרצאה',
      xOptTraining: 'הכשרה או סדנת AI',
      xOptConsult: 'ייעוץ וליווי טכנולוגי',
      xOptOther: 'אחר',
      xOptInPerson: 'פרונטלי',
      xOptZoom: 'Zoom',
      xOptUndecided: 'עוד לא הוחלט',
      xFormNote: 'השדות האלה לא חובה, אבל עוזרים לי לחזור עם הצעה מדויקת.',

      // Footer
      xA11yLink: 'הצהרת נגישות'
    },
    en: {
      heroCtaLec: 'Resilience & Inspiration Talks',
      heroCtaTech: 'AI Training & Consulting',
      worldsSub: 'Two worlds, one personality',
      worldLecFor: 'Who it is for',
      worldLecChips: '<li>Organizations & HR</li><li>Education teams</li><li>Therapists & care staff</li><li>Women & communities</li><li>Youth</li>',
      worldLecCta: 'All talks ›',
      worldTechBody: 'AI training, implementation consulting, and spatial data mapping and processing, for organizations, planning bodies and mapping companies.',
      worldTechFor: 'What you can get',
      worldTechChips: '<li>AI talks</li><li>Hands-on workshops</li><li>20 academic-hour training</li><li>AI for urban planning</li><li>AI for mapping</li><li>Implementation support</li>',
      worldTechCta: 'Training & services ›',

      trEyebrow: 'AI Training & Talks',
      trH2: 'From a single talk to full training',
      trLead: 'Three ways to bring AI into your team\'s work, at the depth that fits your organization.',
      tr1Num: 'STEP 01', tr1Title: 'Talk', tr1M1: '60 to 90 minutes', tr1M2: 'Any audience size',
      tr1Text: 'What AI can actually do today, real-world examples, and answers to your audience\'s questions.',
      tr1Out: '<b>Outcome:</b> a clear picture of the opportunities and limits for your organization',
      tr2Num: 'STEP 02', tr2Title: 'Hands-on workshop', tr2M1: '3 to 4 hours', tr2M2: 'Up to 25 participants',
      tr2Text: 'Hands-on work with AI tools on your team\'s real tasks, with close guidance during the session.',
      tr2Out: '<b>Outcome:</b> one workflow that already runs with AI',
      tr3Num: 'STEP 03', tr3Title: 'Full training', tr3M1: '20 academic hours', tr3M2: 'Fixed group',
      tr3Text: 'Progressive sessions with practice between meetings, in one of the three tracks below.',
      tr3Out: '<b>Outcome:</b> a team that works with AI independently, with deliverables from its own work',
      trTracksH: 'Training tracks: 20 academic hours',
      trForLbl: 'For:',
      trk1Title: 'Foundations: AI for everyday work',
      trk1For: 'Teams from any field, no prior knowledge needed',
      trk1Items: '<li>Working well with chatbots and writing prompts</li><li>Writing, summarizing and analyzing documents</li><li>Simple automation of repetitive tasks</li><li>Privacy, data security and judgment</li>',
      trk2Title: 'AI for Urban Planning',
      trk2For: 'Planners, architects, and planning teams in municipalities and firms',
      trk2Items: '<li>Analyzing planning documents and regulations with AI</li><li>Working with spatial data and information layers</li><li>Scenario analysis and presenting alternatives</li><li>Preparing materials for committees and public participation</li>',
      trk3Title: 'AI for Mapping & GIS',
      trk3For: 'Mapping companies, GIS teams and surveyors',
      trk3Items: '<li>Computer vision for extracting information from images and 360° footage</li><li>Processing and analyzing spatial data with AI</li><li>Automating mapping workflows</li><li>Quality control of mapping outputs</li>',
      trkBtn: 'Track details',
      trkSubject1: 'Training: AI for everyday work',
      trkSubject2: 'Training: AI for urban planning',
      trkSubject3: 'Training: AI for mapping',
      svcHead: 'Consulting & technology services',

      xLblType: 'Inquiry type',
      xLblFormat: 'Format',
      xLblDate: 'Estimated date',
      xLblSize: 'Estimated participants',
      xOptChoose: 'Select',
      xOptLecture: 'Talk',
      xOptTraining: 'AI training or workshop',
      xOptConsult: 'Technology consulting',
      xOptOther: 'Other',
      xOptInPerson: 'In person',
      xOptZoom: 'Zoom',
      xOptUndecided: 'Not decided yet',
      xFormNote: 'These fields are optional, but they help me reply with an accurate proposal.',

      xA11yLink: 'Accessibility Statement'
    }
  };

  Object.keys(X.he).forEach(function (k) { if (!(k in T.he)) T.he[k] = X.he[k]; });
  Object.keys(X.en).forEach(function (k) { if (!(k in T.en)) T.en[k] = X.en[k]; });

  // ── Booking fields in the contact form ──
  var form = document.getElementById('contactForm');
  if (form && !form.querySelector('.x-form-extra')) {
    var msgGroup = form.querySelector('textarea[name="message"]');
    if (!msgGroup) throw new Error('enhance.js: contact form has no message field to anchor the booking fields.');
    msgGroup = msgGroup.closest('.form-group');
    var extra = document.createElement('div');
    extra.className = 'x-form-extra';
    extra.innerHTML =
      '<div class="form-row">' +
        '<div class="form-group"><label for="xType" data-i="xLblType">' + X.he.xLblType + '</label>' +
          '<select id="xType" name="נושא הפנייה">' +
            '<option value="" data-i="xOptChoose">' + X.he.xOptChoose + '</option>' +
            '<option data-i="xOptLecture">' + X.he.xOptLecture + '</option>' +
            '<option data-i="xOptTraining">' + X.he.xOptTraining + '</option>' +
            '<option data-i="xOptConsult">' + X.he.xOptConsult + '</option>' +
            '<option data-i="xOptOther">' + X.he.xOptOther + '</option>' +
          '</select></div>' +
        '<div class="form-group"><label for="xFormat" data-i="xLblFormat">' + X.he.xLblFormat + '</label>' +
          '<select id="xFormat" name="פורמט">' +
            '<option value="" data-i="xOptChoose">' + X.he.xOptChoose + '</option>' +
            '<option data-i="xOptInPerson">' + X.he.xOptInPerson + '</option>' +
            '<option data-i="xOptZoom">' + X.he.xOptZoom + '</option>' +
            '<option data-i="xOptUndecided">' + X.he.xOptUndecided + '</option>' +
          '</select></div>' +
      '</div>' +
      '<div class="form-row">' +
        '<div class="form-group"><label for="xDate" data-i="xLblDate">' + X.he.xLblDate + '</label>' +
          '<input type="date" id="xDate" name="תאריך משוער"></div>' +
        '<div class="form-group"><label for="xSize" data-i="xLblSize">' + X.he.xLblSize + '</label>' +
          '<input type="number" id="xSize" name="מספר משתתפים" min="1" inputmode="numeric"></div>' +
      '</div>' +
      '<p class="x-form-note" data-i="xFormNote">' + X.he.xFormNote + '</p>';
    msgGroup.parentNode.insertBefore(extra, msgGroup);
  }

  // ── Accessibility statement link in the footer ──
  var footer = document.querySelector('footer');
  if (footer && !footer.querySelector('.x-a11y-link')) {
    var sep = document.createElement('span');
    sep.textContent = ' · ';
    var link = document.createElement('a');
    link.className = 'x-a11y-link';
    link.href = 'accessibility' + suffix + '.html';
    link.setAttribute('data-i', 'xA11yLink');
    link.textContent = X.he.xA11yLink;
    footer.appendChild(sep);
    footer.appendChild(link);
  }

  // ── Track buttons on the technology page open the form with a subject ──
  document.querySelectorAll('[data-x-subject]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (typeof openModal !== 'function') throw new Error('enhance.js: openModal is not defined on this page.');
      var lang = localStorage.getItem('lang') || 'he';
      var subject = T[lang][btn.getAttribute('data-x-subject')];
      openModal(subject);
      var type = document.getElementById('xType');
      if (type) type.selectedIndex = 2;
    });
  });
})();
