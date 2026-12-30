from playwright.sync_api import expect

def run(p,narrow,snap,out):
    q=p.locator
    def shot(n):
        p.evaluate("scrollTo(0,0)")
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        snap("step"+str(n))
    expect(q("header strong")).to_have_text("Method Line")
    expect(q('.link')).to_have_count(3)
    shot(1)
    q('#change').click()
    expect(q('.link')).to_have_count(5)
    shot(2)
    q('#view').select_option('Benchmarks')
    expect(q('.link')).to_have_count(3)
    shot(3)
    q('#paper').fill('None.')
    expect(q('#headline')).to_have_text('No known links')
