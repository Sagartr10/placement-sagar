import puppeteer from 'puppeteer';
import * as fs from 'fs';

(async () => {
    const browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 1200 });

    try {
        console.log("Navigating to analyzer form...");
        await page.goto('http://localhost:5173/assessments');

        // Using generic input selectors by placeholder or position since we don't have explicit IDs
        const inputs = await page.$$('input[type="text"]');
        if (inputs.length >= 2) {
            console.log("Typing company and role...");
            await inputs[0].type('Google'); // Should trigger Enterprise Intel Mapping
            await inputs[1].type('Full Stack Developer');
        }

        console.log("Typing JD...");
        const textarea = await page.$('textarea');
        if (textarea) {
            await textarea.type('We need someone with React, Next.js, Node.js, SQL, and Docker experience. Strong algorithms and DSA are a plus.');
        }

        console.log("Submitting form...");
        const submitBtn = await page.$('button[type="submit"]');
        if (submitBtn) {
            await submitBtn.click();
        }

        console.log("Waiting for results page...");
        await page.waitForSelector('h1', { visible: true });
        await page.waitForFunction(() => {
            const h1 = Array.from(document.querySelectorAll('h1'));
            return h1.some(el => el.textContent.includes('Analysis Results'));
        });

        console.log("Waiting for Company Intel wrapper to mount...");
        await page.waitForTimeout(500); // give the UI a moment to paint the gradient

        console.log("Taking targeted screenshot...");
        await page.screenshot({
            path: 'verify_intel.png',
            fullPage: true
        });

        console.log("Verification script complete.");
    } catch (err) {
        console.error("Error during verification:", err);
    } finally {
        await browser.close();
    }
})();
