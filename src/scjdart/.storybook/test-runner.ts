import type { TestRunnerConfig } from '@storybook/test-runner';
import { toMatchImageSnapshot } from 'jest-image-snapshot';

const config: TestRunnerConfig = {
  tags: {
    // include: ['test-only'],
    exclude: ['no-tests'],
    // skip: ['skip-test'],
  },
  setup() {
    expect.extend({ toMatchImageSnapshot });
  },
  async getHttpHeaders(_url) {
    return {
      'x-vercel-protection-bypass': process.env.VERCEL_PROTECTION_BYPASS,
    };
  },
  async preVisit(page, _context) {
    // Reduce motion and we'll check this in the carousel to not auto advance.
    await page.emulateMedia({ reducedMotion: 'reduce' });
  },
  async postVisit(page, _context) {
    /*
    TODO: Find a more proper fix for waitForPageReady(page).
    waitForPageReady() wraps page.waitForLoadState('networkidle') which causes all tests to hang and time out.
    For now, implementing individual checks which seems to have worked around the issue.
    */
    // await waitForPageReady(page);
    // -- OR --
    await page.waitForLoadState('domcontentloaded');
    // Base wait time
    await page.waitForTimeout(2000);
    await page.waitForFunction(() => !!document.fonts.ready);

    // Wait for any SVGs to load
    await page.waitForFunction(() => {
      return !((window as any).DART_SVG_LOAD as Set<string>)?.size;
    });

    const elementHandler = (await page.$('#root')) || (await page.$('#storybook-root'));
    const frames = await elementHandler?.$$('iframe[src*="youtube"]');

    // Wait longer if there is a YouTube video
    if (frames?.length) {
      await page.waitForTimeout(10000);
    }

    // Normalize YouTube snapshots.  The library adds a origin parameter based on window.location.origin which we can't
    // override, so we'll just update the url before taking the snapshot
    const iframes = await page.locator('iframe');

    await iframes.evaluateAll(async (frames) => {
      for (let index = 0; index < frames.length; index++) {
        const x = frames[index];
        const src = x.getAttribute('src');
        const newSrc = src?.replace(/origin\=.+?&/, 'origin=https://dummy&') ?? '';
        x.setAttribute('src', newSrc);
      }
    });

    const innerHTML = await elementHandler?.innerHTML();
    const image = await page.screenshot();

    expect(image).toMatchImageSnapshot({ failureThreshold: 0.3, failureThresholdType: 'percent' });
    expect(innerHTML).toMatchSnapshot();
  },
};

export default config;
