"""Shared browser readiness, without suite registration or side effects."""

async def ready(page, article=False):
    await page.locator('#main-content[aria-busy="false"]').wait_for()
    if article:
        await page.locator('#main-content > article').wait_for()
        await page.wait_for_function('!document.querySelector(\'article[data-enhancement="pending"]\')')
