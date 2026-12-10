// Run against the local Next.js preview. WhatsApp handoffs are intercepted before leaving the browser.
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

async function check() {
  const origin = 'http://127.0.0.1:' + (process.env.ADMIN_PREVIEW_PORT || '3000');
  const browser = await chromium.launch({channel:process.env.CHROME_CHANNEL || undefined});
  try {
    const context = await browser.newContext({viewport:{width:320,height:700}, isMobile:true, hasTouch:true});
    const page = await context.newPage();
    await page.goto(origin + '/admin/?demo=1&view=enquiries');
    const data = await (await context.request.get(origin + '/admin/enquiries/?demo=1')).json();
    const row = data.rows[0];
    Object.assign(row.details, {name:'Studio'.repeat(16), language:'ar', phone:'+٩٦٨ ٩٩٩٩ ٩٩٩٩'});
    await page.evaluate(rows => {
      const day = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Muscat'}).format(new Date());
      sessionStorage.setItem('portfolio-enquiries-demo-v3', JSON.stringify({day,rows}));
    }, data.rows);
    await page.goto(origin + '/admin/?view=enquiries&demo=1&receipt=' + row.id);
    const receipt = () => page.evaluate(id => JSON.parse(sessionStorage.getItem('portfolio-enquiries-demo-v3')).rows.find(r => r.id === id), row.id);
    await page.getByRole('button',{name:'Quick reply',exact:true}).click();
    const message = page.getByLabel('Message',{exact:true});
    assert.equal(await message.getAttribute('dir'), 'rtl');
    const edited = 'شكراً للتواصل.\nWhat suits you? A & B';
    await message.fill(edited);
    await page.getByLabel('Template').selectOption('quote');
    await page.getByLabel('Template').selectOption('brief');
    assert.equal(await message.inputValue(), edited);
    for (const selector of ['#quick-reply','#quick-person','#detail .person']) {
      assert.ok(await page.locator(selector).evaluate(el => el.scrollWidth <= el.clientWidth + 1), selector);
    }
    await page.getByLabel('Reply via').selectOption('WhatsApp');
    await context.route('https://wa.me/**', route => route.fulfill({contentType:'text/plain',body:'Local test'}));
    const opened = page.waitForEvent('popup');
    await page.getByRole('link',{name:'Open WhatsApp'}).click();
    const popup = await opened;
    await popup.waitForLoadState();
    const target = new URL(popup.url());
    assert.equal(target.pathname, '/96899999999');
    assert.equal(target.searchParams.get('text'), edited);
    await popup.close();
    await page.getByRole('button',{name:'Record sent reply'}).click();
    assert.equal(await page.getByLabel('Reply channel').inputValue(), 'WhatsApp');
    assert.equal((await receipt()).first_replied_at, row.first_replied_at);
    await page.getByRole('button',{name:'Log reply'}).click();
    await page.locator('#editor').waitFor({state:'hidden'});
    const saved = await receipt();
    assert.ok(saved.first_replied_at);
    assert.equal(saved.history.length, row.history.length + 1);
    console.log('Passed narrow layout, Arabic draft editing, WhatsApp handoff and explicit reply logging.');
  } finally {
    await browser.close();
  }
}
check().catch(error => { console.error(error); process.exitCode = 1; });
