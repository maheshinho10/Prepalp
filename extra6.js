window.STACK_EXTRA6 = {
order: ['fd','cs','net','dsa','fe','ux','be','py','ml','da','llm','gen','ag','sd','ops','cert','sec','qa','unit','auto','mob','ent','pm','hr','cap'],
tracks: [
{id:'unit',name:'Unit testing',hue:'#65a30d',lessons:[
{id:'unit-frontend',title:'Unit testing the frontend',
nodes:{comp:[0,1,'Component','Button · Form','browser'],rtl:[1,1,'Testing Library','render · query','gear'],ue:[2,0,'user-event','click · type','user'],msw:[2,2,'MSW','mock the API','cloud'],run:[3,1,'Vitest / Jest','test runner','gear'],cov:[4,1,'Coverage','report','doc']},
edges:[['comp','rtl'],['rtl','ue'],['rtl','msw'],['ue','run'],['msw','run'],['run','cov']],
steps:[
{t:'Test what users see',d:'React Testing Library renders a component and finds elements the way a user would: by role, label or text, not by CSS class or internal state. If you refactor the code but the behaviour stays the same, tests keep passing.',hi:['comp','rtl'],path:['comp','rtl'],w:['Query by role and label first.','Avoid testing implementation details.','One behaviour per test.'],n:[['Library','Testing Library'],['Best query','getByRole'],['Avoid','class names']],lang:'JavaScript (Vitest + RTL)',c:`import { render, screen } from "@testing-library/react";
import { Greeting } from "./Greeting";

test("shows the user's name", () => {
  render(<Greeting name="Mahesh" />);
  expect(screen.getByRole("heading", { name: /hello, mahesh/i })).toBeInTheDocument();
});`},
{t:'Simulate real interactions',d:'user-event types, clicks and tabs like a real person, triggering all the browser events in order. Use findBy queries to wait for things that appear after an update.',hi:['ue','run'],path:['rtl','ue','run'],w:['user-event over fireEvent.','await user actions (v14+).','findBy waits for async UI.'],n:[['Clicks','userEvent.click'],['Async','findBy…'],['Typing','userEvent.type']],lang:'JavaScript',c:`import userEvent from "@testing-library/user-event";

test("adds an item to the cart", async () => {
  const user = userEvent.setup();
  render(<Product name="Watch" />);
  await user.click(screen.getByRole("button", { name: /add to cart/i }));
  expect(await screen.findByText(/1 item in cart/i)).toBeInTheDocument();
});`},
{t:'Mock the network, not the component',d:'Mock Service Worker (MSW) intercepts fetch requests and returns fake responses, so components run their real data-loading code. For other modules, vi.mock or jest.mock replaces imports.',hi:['msw','run'],path:['rtl','msw','run'],w:['Test loading, success and error states.','MSW works in tests and in the browser.','Mock at the boundary: the network.'],n:[['Network','MSW'],['Modules','vi.mock · jest.mock'],['Cover','loading · error']],lang:'JavaScript (MSW)',c:`import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

const server = setupServer(
  http.get("/api/products", () =>
    HttpResponse.json([{ id: 1, name: "Silver watch" }]))
);
beforeAll(() => server.listen());
afterAll(() => server.close());`},
{t:'Runners and coverage',d:'Vitest fits Vite projects and shares Jest’s API; Jest is common elsewhere. Run with --coverage to see untested lines, but treat coverage as a guide. Use snapshot tests sparingly: they break on any change.',hi:['run','cov'],path:['run','cov'],w:['Vitest for Vite, Jest otherwise.','Run tests in watch mode while coding.','Snapshots: small and intentional only.'],n:[['Vite apps','Vitest'],['Others','Jest'],['Command','--coverage']]}
]},
{id:'unit-backend',title:'Unit testing the backend',
nodes:{fn:[0,1,'Function','business logic','doc'],pt:[1,1,'pytest','Python tests','gear'],fx:[2,0,'Fixtures','setup · teardown','gear'],mock:[2,2,'Mocks','fake dependencies','gear'],api:[3,1,'API tests','TestClient','server'],junit:[4,1,'JUnit 5','Java + Mockito','gear']},
edges:[['fn','pt'],['pt','fx'],['pt','mock'],['fx','api'],['mock','api'],['api','junit']],
steps:[
{t:'pytest basics',d:'A pytest test is just a function starting with test_ that uses plain assert. parametrize runs the same test with many inputs, which is perfect for boundary values.',hi:['fn','pt'],path:['fn','pt'],w:['Arrange → Act → Assert.','parametrize for many cases.','pytest.raises for expected errors.'],n:[['Framework','pytest'],['Assert','plain assert'],['Many inputs','parametrize']],lang:'Python (pytest)',c:`import pytest
from pricing import final_price

@pytest.mark.parametrize("price, expected", [
    (100, 118.0),
    (0, 0.0),
    (999.99, 1179.99),
])
def test_final_price_adds_gst(price, expected):
    assert final_price(price) == expected

def test_negative_price_rejected():
    with pytest.raises(ValueError):
        final_price(-1)`},
{t:'Fixtures for setup',d:'Fixtures create the objects a test needs, such as a sample user or a temporary database, and clean up afterwards. Tests ask for them by name.',hi:['fx'],path:['pt','fx'],w:['Reusable setup.','yield for cleanup.','Scope: function, module, session.'],n:[['Setup','@pytest.fixture'],['Cleanup','yield'],['Share','conftest.py']],lang:'Python',c:`@pytest.fixture
def cart():
    c = Cart()
    c.add("watch", 4999)
    yield c
    c.clear()

def test_cart_total(cart):
    assert cart.total() == 4999`},
{t:'Mock external dependencies',d:'Unit tests must not call real payment gateways, email servers or third-party APIs. Replace them with mocks that return controlled answers and let you check how they were called.',hi:['mock','api'],path:['pt','mock','api'],w:['Mock at the boundary.','Assert the call, not just the result.','Too many mocks = test is too coupled.'],n:[['Tool','unittest.mock'],['Replace','patch'],['Check','assert_called_with']],lang:'Python',c:`from unittest.mock import patch

@patch("orders.payment_gateway.charge")
def test_order_charges_card(mock_charge):
    mock_charge.return_value = {"status": "ok"}
    place_order(user_id=7, amount=4999)
    mock_charge.assert_called_once_with(7, 4999)`},
{t:'API tests and the Java world',d:'FastAPI’s TestClient calls endpoints in-process, with no server needed. In Java, JUnit 5 with Mockito is the standard pairing; Spring Boot adds slice tests like @WebMvcTest.',hi:['api','junit'],path:['api','junit'],w:['Check status codes and response bodies.','Override dependencies (DB, auth) in tests.','Java: JUnit 5 + Mockito + AssertJ.'],n:[['Python API','TestClient'],['Java','JUnit 5'],['Mocks (Java)','Mockito']],lang:'Java (JUnit 5 + Mockito)',c:`@Test
void chargesCardWhenOrderPlaced() {
    PaymentGateway gateway = mock(PaymentGateway.class);
    when(gateway.charge(7, 4999)).thenReturn(Result.OK);

    new OrderService(gateway).placeOrder(7, 4999);

    verify(gateway).charge(7, 4999);
}`}
]},
{id:'unit-tdd',title:'TDD, test doubles and coverage',
nodes:{red:[0,1,'Red','failing test','lock'],green:[1,1,'Green','make it pass','gear'],ref:[2,1,'Refactor','clean the code','doc'],dbl:[3,0,'Test doubles','stub · mock · fake','gear'],cov:[3,2,'Coverage','lines · branches','doc'],mut:[4,1,'Mutation tests','test the tests','gear']},
edges:[['red','green'],['green','ref'],['ref','dbl'],['ref','cov'],['dbl','mut'],['cov','mut']],
steps:[
{t:'Red, green, refactor',d:'In test-driven development you write a failing test first (red), write just enough code to pass it (green), then improve the code safely while tests stay green (refactor). Small cycles keep the design simple.',hi:['red','green','ref'],path:['red','green','ref'],w:['Write the test before the code.','Smallest code that passes.','Refactor with the safety net.'],n:[['1','red'],['2','green'],['3','refactor']],lang:'Python',c:`# 1. Red: this fails because is_valid_pin doesn't exist yet
def test_pin_must_be_four_digits():
    assert is_valid_pin("1234")
    assert not is_valid_pin("12a4")
    assert not is_valid_pin("123")

# 2. Green: simplest code that passes
def is_valid_pin(pin):
    return len(pin) == 4 and pin.isdigit()`},
{t:'Know your test doubles',d:'A dummy fills a parameter; a stub returns canned answers; a spy records calls; a mock checks expected calls; a fake is a working lightweight version, like an in-memory database. Interviewers often ask the difference.',hi:['dbl'],path:['ref','dbl'],w:['Stub: controls inputs to the code.','Mock: verifies outputs/calls.','Fake: simple real implementation.'],n:[['Stub','canned answers'],['Mock','verifies calls'],['Fake','in-memory DB']]},
{t:'Use coverage wisely',d:'Line coverage shows which lines ran; branch coverage checks both sides of every if. A common team target is around 80%, but 100% coverage can still miss bugs if the assertions are weak.',hi:['cov'],path:['ref','cov'],w:['Branch coverage > line coverage.','Look at what is not covered.','Coverage measures execution, not correctness.'],n:[['Python','pytest --cov'],['JS','--coverage'],['Guide','~80%']],lang:'Terminal',c:`pytest --cov=app --cov-report=term-missing
npx vitest run --coverage`},
{t:'Test your tests',d:'Mutation testing makes small changes to your code, like flipping > to >=, and checks whether any test fails. Surviving mutants show where tests are too weak.',hi:['mut'],path:[['dbl','mut'],['cov','mut']],w:['Killed mutant = good test.','Surviving mutant = missing assertion.','Tools: mutmut, Stryker, PIT.'],n:[['Python','mutmut'],['JS','Stryker'],['Java','PIT']]}
]}]},
{id:'auto',name:'Test automation',hue:'#c2410c',lessons:[
{id:'auto-selenium',title:'Web automation with Selenium',
nodes:{test:[0,1,'Test script','Python · Java','doc'],wd:[1,1,'WebDriver','browser API','gear'],loc:[2,0,'Locators','id · CSS · XPath','gear'],wait:[2,2,'Explicit waits','WebDriverWait','gear'],drv:[3,1,'Browser driver','chromedriver','server'],grid:[4,1,'Browser + Grid','parallel runs','browser']},
edges:[['test','wd'],['wd','loc'],['wd','wait'],['wd','drv'],['drv','grid']],
steps:[
{t:'How Selenium works',d:'Your test talks to the WebDriver API, which sends commands to a browser driver that controls a real browser. Since Selenium 4.6, Selenium Manager downloads the right driver automatically.',hi:['test','wd','drv','grid'],path:['test','wd','drv','grid'],w:['Supports Java, Python, C#, JavaScript and more.','Works with Chrome, Firefox, Edge, Safari.','W3C WebDriver standard.'],n:[['Version','Selenium 4'],['Drivers','Selenium Manager'],['Languages','Java · Python · C#']]},
{t:'Choose stable locators',d:'Prefer id, name or a dedicated data-testid attribute. Short CSS selectors are next best. Avoid long absolute XPaths, which break the moment the page layout changes.',hi:['loc'],path:['wd','loc'],w:['Ask developers for data-testid.','CSS is faster and clearer than XPath.','Never use /html/body/div[3]/… paths.'],n:[['Best','id · data-testid'],['Good','CSS'],['Avoid','absolute XPath']],lang:'Python (Selenium)',c:`from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
driver.get("https://staging.example.com/login")
driver.find_element(By.ID, "email").send_keys("test@example.com")
driver.find_element(By.CSS_SELECTOR, "[data-testid='login-btn']").click()`},
{t:'Wait properly',d:'Most flaky Selenium tests come from timing. Never use fixed sleeps; use explicit waits that poll until a condition is true, such as an element becoming visible or clickable.',hi:['wait'],path:['wd','wait'],w:['time.sleep makes tests slow and flaky.','Explicit waits for specific conditions.','Don’t mix implicit and explicit waits.'],n:[['Use','WebDriverWait'],['Avoid','sleep'],['Conditions','visible · clickable']],lang:'Python',c:`from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

WebDriverWait(driver, 10).until(
    EC.visibility_of_element_located((By.CSS_SELECTOR, "[data-testid='welcome']"))
)`},
{t:'Run at scale',d:'Selenium Grid runs tests in parallel across many browsers and machines. Cloud services such as BrowserStack and Sauce Labs provide hundreds of browser and OS combinations without maintaining them yourself.',hi:['grid'],path:['drv','grid'],w:['Parallel runs cut suite time.','Cover the browsers your users use.','Run headless in CI.'],n:[['Parallel','Selenium Grid'],['Cloud','BrowserStack · Sauce Labs'],['CI','headless']]}
]},
{id:'auto-playwright',title:'Playwright and Cypress',
nodes:{spec:[0,1,'Test spec','TypeScript','doc'],pw:[1,1,'Playwright','test runner','gear'],aw:[2,0,'Auto-wait','web-first asserts','gear'],net:[2,2,'Network mocks','route · intercept','cloud'],br:[3,1,'Browsers','Chromium · WebKit','browser'],tr:[4,1,'Trace viewer','debug failures','doc']},
edges:[['spec','pw'],['pw','aw'],['pw','net'],['pw','br'],['br','tr']],
steps:[
{t:'Why teams pick Playwright',d:'Playwright drives Chromium, Firefox and WebKit with one API, waits automatically for elements, runs tests in parallel by default and can record tests for you with codegen.',hi:['spec','pw','br'],path:['spec','pw','br'],w:['Built-in runner, parallel by default.','One API for three browser engines.','npx playwright codegen records actions.'],n:[['Engines','Chromium · Firefox · WebKit'],['Languages','TS/JS · Python · Java · .NET'],['Record','codegen']],lang:'TypeScript (Playwright)',c:`import { test, expect } from "@playwright/test";

test("checkout shows order total", async ({ page }) => {
  await page.goto("/products");
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await page.getByRole("link", { name: "Cart" }).click();
  await expect(page.getByTestId("order-total")).toHaveText("₹4,999");
});`},
{t:'Locators and web-first assertions',d:'Locators like getByRole and getByLabel are resilient to layout changes. Assertions such as toBeVisible keep retrying until they pass or time out, removing most manual waits.',hi:['aw'],path:['pw','aw'],w:['getByRole / getByLabel / getByTestId.','expect(...).toBeVisible() retries.','No manual sleeps needed.'],n:[['Locate','getByRole'],['Assert','auto-retrying'],['Waits','automatic']]},
{t:'Mock the network',d:'page.route intercepts requests so you can return fake API responses, test error states or block third-party scripts. Cypress offers the same with cy.intercept.',hi:['net'],path:['pw','net'],w:['Test error and empty states easily.','Make tests independent of slow APIs.','Still keep a few true end-to-end runs.'],n:[['Playwright','page.route'],['Cypress','cy.intercept'],['Use for','error states']],lang:'TypeScript',c:`await page.route("**/api/products", route =>
  route.fulfill({ status: 500, body: "Server error" })
);
await page.goto("/products");
await expect(page.getByText("Something went wrong")).toBeVisible();`},
{t:'Debug failures and compare tools',d:'Playwright’s trace viewer records every action, DOM snapshot and network call, so you can step through a failed CI run. Cypress runs inside the browser with an excellent interactive runner but supports JavaScript/TypeScript only.',hi:['tr'],path:['br','tr'],w:['Keep traces on first retry in CI.','Screenshots and video on failure.','Cypress: great DX; Playwright: more browsers and languages.'],n:[['Debug','trace viewer'],['Cypress','JS/TS only'],['Selenium','widest language support']]}
]},
{id:'auto-appium',title:'Mobile automation with Appium',
nodes:{test:[0,1,'Test script','Java · Python','doc'],ap:[1,1,'Appium server','Appium 2','server'],ua:[2,0,'UiAutomator2','Android driver','gear'],xc:[2,2,'XCUITest','iOS driver','gear'],and:[3,0,'Android app','emulator · device','phone'],ios:[3,2,'iOS app','simulator · device','phone'],cloud:[4,1,'Device cloud','real devices','cloud']},
edges:[['test','ap'],['ap','ua'],['ap','xc'],['ua','and'],['xc','ios'],['and','cloud'],['ios','cloud']],
steps:[
{t:'How Appium works',d:'Appium is a server that receives WebDriver commands from your test and passes them to a platform driver: UiAutomator2 for Android, XCUITest for iOS. In Appium 2, drivers are installed separately.',hi:['test','ap','ua'],path:['test','ap','ua','and'],w:['Same WebDriver style as Selenium.','One test language for both platforms.','Install only the drivers you need.'],n:[['Android','UiAutomator2'],['iOS','XCUITest'],['Version','Appium 2']],lang:'Terminal',c:`npm install -g appium
appium driver install uiautomator2
appium driver install xcuitest
appium            # starts the server on port 4723`},
{t:'Capabilities and locators',d:'Capabilities tell Appium which platform, driver and app to use. The most stable locator is the accessibility id, which also helps screen-reader users; ask developers to add it.',hi:['ap','xc','ios'],path:['ap','xc','ios'],w:['Accessibility id first.','Then resource-id (Android) or name (iOS).','Avoid XPath on mobile: slow and brittle.'],n:[['Best locator','accessibility id'],['Avoid','XPath'],['Inspect','Appium Inspector']],lang:'Python (Appium)',c:`from appium import webdriver
from appium.options.android import UiAutomator2Options
from appium.webdriver.common.appiumby import AppiumBy

opts = UiAutomator2Options()
opts.app = "/builds/preplab.apk"
driver = webdriver.Remote("http://127.0.0.1:4723", options=opts)
driver.find_element(AppiumBy.ACCESSIBILITY_ID, "login-button").click()`},
{t:'Gestures and waits',d:'Mobile tests need taps, swipes, scrolling and handling permission pop-ups and keyboards. Use explicit waits as with Selenium, because app screens load and animate.',hi:['ua','xc'],path:[['ap','ua'],['ap','xc']],w:['Handle system permission dialogs.','Hide the keyboard before tapping below it.','Reset app state between tests.'],n:[['Gestures','tap · swipe · scroll'],['Waits','explicit'],['State','reset per test']]},
{t:'Real devices and CI',d:'Run on emulators and simulators in CI for speed, and on real devices before release. Device clouds such as BrowserStack, Sauce Labs and Firebase Test Lab provide many phone models on demand.',hi:['cloud'],path:[['and','cloud'],['ios','cloud']],w:['Emulators for fast feedback.','Real devices for final checks.','Pick devices your users actually own.'],n:[['Fast','emulators'],['Final','real devices'],['Cloud','BrowserStack · Firebase']]}
]},
{id:'auto-framework',title:'Building a test automation framework',
nodes:{tests:[0,1,'Tests','readable steps','doc'],pom:[1,0,'Page objects','UI details','gear'],data:[1,2,'Test data','CSV · fixtures','db'],cfg:[2,1,'Config','env · browser','gear'],run:[3,1,'Runner + CI','parallel','cloud'],rep:[4,0,'Reports','Allure · HTML','doc'],flaky:[4,2,'Flaky control','retry · quarantine','lock']},
edges:[['tests','pom'],['tests','data'],['tests','cfg'],['cfg','run'],['run','rep'],['run','flaky']],
steps:[
{t:'Page Object Model',d:'Each page gets a class that knows its locators and actions, such as LoginPage.login(email, password). Tests read like steps, and when the UI changes you fix one class instead of fifty tests.',hi:['tests','pom'],path:['tests','pom'],w:['Locators live in page objects only.','Tests describe behaviour.','Return the next page object from actions.'],n:[['Pattern','POM'],['Fix UI change','one place'],['Tests read like','steps']],lang:'Python',c:`class LoginPage:
    def __init__(self, page):
        self.page = page

    def login(self, email, password):
        self.page.get_by_label("Email").fill(email)
        self.page.get_by_label("Password").fill(password)
        self.page.get_by_role("button", name="Sign in").click()
        return DashboardPage(self.page)

def test_valid_login(page):
    dashboard = LoginPage(page).login("test@example.com", "test-password")
    assert dashboard.is_loaded()`},
{t:'Data-driven tests',d:'Keep test data separate from test logic and run the same test with many data sets: valid and invalid inputs, different user roles, different languages.',hi:['data'],path:['tests','data'],w:['One test, many data rows.','Create test data via API, not the UI.','Never use real customer data.'],n:[['Python','parametrize'],['Java','TestNG DataProvider'],['Source','CSV · JSON · API']]},
{t:'Configuration and CI',d:'URLs, browsers and test accounts come from configuration or environment variables, so the same suite runs against dev, staging or production smoke checks. CI runs it on every pull request, in parallel.',hi:['cfg','run'],path:['tests','cfg','run'],w:['No hard-coded URLs or passwords.','Smoke suite on every PR; full regression nightly.','Parallel workers cut run time.'],n:[['Config','env vars'],['Per PR','smoke'],['Nightly','full regression']]},
{t:'Reports and flaky tests',d:'Good reports (Allure or HTML) show failures with screenshots, logs and traces. Flaky tests destroy trust: retry once to collect evidence, quarantine repeat offenders and fix the root cause.',hi:['rep','flaky'],path:[['run','rep'],['run','flaky']],w:['Screenshot + log on every failure.','Track flaky rate over time.','Fix waits and test data, not just retries.'],n:[['Reports','Allure'],['On failure','screenshot · trace'],['Flaky','quarantine + fix']]}
]}]}
],
lessons:[
['qa','qa-manual',[
{id:'qa-techniques',title:'Test design techniques',
nodes:{req:[0,1,'Requirement','rules to test','doc'],dt:[1,0,'Decision table','rule combos','doc'],stt:[1,2,'State transition','PIN attempts','gear'],pw:[2,1,'Pairwise','fewer combos','gear'],exp:[3,1,'Exploratory','time-boxed charter','user'],err:[4,1,'Error guessing','experience','lock']},
edges:[['req','dt'],['req','stt'],['dt','pw'],['stt','pw'],['pw','exp'],['exp','err']],
steps:[
{t:'Decision tables',d:'When a feature has several conditions, list every combination and its expected outcome in a table. For a login with "valid email", "valid password" and "account locked", the table shows exactly which tests you need.',hi:['req','dt'],path:['req','dt'],w:['Each column = one test case.','Catches missing business rules.','Collapse combinations with the same outcome.'],n:[['Conditions','3'],['Combinations','up to 8'],['Finds','missing rules']],lang:'Text',c:`Rule:            1    2    3    4
Valid email      Y    Y    N    Y
Valid password   Y    N    -    Y
Account locked   N    N    -    Y
---------------------------------
Result         Login Error Error Locked`},
{t:'State transition testing',d:'Some features behave differently depending on their current state. An ATM card allows three wrong PIN attempts, then blocks. Test every valid transition and also invalid ones, like entering a PIN on a blocked card.',hi:['stt'],path:['req','stt'],w:['Draw states and transitions first.','Test valid and invalid transitions.','Common for orders, payments, accounts.'],n:[['States','attempt 1 · 2 · 3 · blocked'],['Test','every transition'],['Also','invalid moves']]},
{t:'Pairwise testing',d:'Testing 3 browsers × 3 operating systems × 3 languages needs 27 combinations. Most bugs come from a pair of factors, so pairwise testing covers every pair in about 9 tests.',hi:['pw'],path:[['dt','pw'],['stt','pw']],w:['Covers every pair of values.','Big savings with many parameters.','Tools generate the combinations.'],n:[['All combos','27'],['Pairwise','~9'],['Tools','PICT · online generators']]},
{t:'Exploratory testing and error guessing',d:'Exploratory testing is structured freedom: a time-boxed session with a charter ("explore checkout with saved cards for 60 minutes"), notes and bug reports. Error guessing uses experience: empty fields, emojis, double-clicking submit, pressing back mid-payment.',hi:['exp','err'],path:['pw','exp','err'],w:['Charter + time box + notes.','Finds bugs scripts miss.','Keep an error-guessing checklist.'],n:[['Session','60–90 min'],['Guide','charter'],['Try','empty · huge · special chars']]}
]},
{id:'qa-agile',title:'QA in Agile teams',
nodes:{story:[0,1,'User story','acceptance criteria','doc'],amigos:[1,1,'Three Amigos','PO · dev · QA','user'],bdd:[2,0,'BDD scenario','Given · When · Then','doc'],run:[2,2,'Test in sprint','manual + auto','gear'],bug:[3,1,'Defect','Jira ticket','lock'],rep:[4,1,'Test report','metrics','doc']},
edges:[['story','amigos'],['amigos','bdd'],['amigos','run'],['bdd','run'],['run','bug'],['bug','rep']],
steps:[
{t:'Shift left with Three Amigos',d:'In Agile teams, testers join before coding starts. In a "Three Amigos" session, the product owner, a developer and a tester agree on acceptance criteria and edge cases for each story.',hi:['story','amigos'],path:['story','amigos'],w:['Questions before code, not bugs after.','Clear acceptance criteria per story.','Testers think about edge cases early.'],n:[['When','backlog refinement'],['Who','PO · dev · QA'],['Output','acceptance criteria']]},
{t:'Write scenarios in Gherkin',d:'Behaviour-driven development (BDD) writes acceptance criteria as Given/When/Then scenarios that everyone can read. Tools like Cucumber or pytest-bdd turn them into automated tests.',hi:['bdd'],path:['amigos','bdd'],w:['Plain language business people can read.','One scenario = one behaviour.','Automate with Cucumber, Behave, pytest-bdd.'],n:[['Format','Gherkin'],['Keywords','Given · When · Then'],['Tools','Cucumber · Behave']],lang:'Gherkin',c:`Feature: Login lockout
  Scenario: Account locks after three wrong passwords
    Given a registered user "asha@example.com"
    When she enters a wrong password 3 times
    Then her account is locked for 30 minutes
    And she sees "Too many attempts, try again later"`},
{t:'Defect life cycle in Jira',d:'A bug moves through states: New → Assigned → In progress → Fixed → Retest → Closed, or Reopened if it fails retest. Severity describes impact; priority describes how soon to fix it.',hi:['run','bug'],path:['run','bug'],w:['Clear steps, expected vs actual, evidence.','Retest the fix and nearby features.','Link bugs to stories and test cases.'],n:[['Tool','Jira'],['Retest fails','Reopened'],['Severity vs priority','impact vs urgency']]},
{t:'Report quality',d:'Share test progress and risk, not just numbers: pass rate, open defects by severity, defect leakage (bugs found after release) and a requirements traceability matrix showing every requirement is tested.',hi:['rep'],path:['bug','rep'],w:['Leakage shows how well testing works.','Traceability: requirement ↔ test ↔ defect.','Tools: TestRail, Zephyr, Xray.'],n:[['Key metric','defect leakage'],['Coverage','traceability matrix'],['Tools','TestRail · Xray']]}
]}]]
],
practice:{
unit:{quiz:[['React Testing Library recommends finding elements by…',['CSS class','Role, label or text','Internal state','Component name'],1,'Test what users see, not implementation details.'],['Which tool mocks network requests at the boundary in frontend tests?',['Selenium','MSW','JUnit','Allure'],1,'Mock Service Worker intercepts fetch calls.'],['A stub…',['Verifies calls were made','Returns canned answers','Is a real database','Measures coverage'],1,'Mocks verify; stubs supply data.'],['TDD order is…',['Code, test, deploy','Red, green, refactor','Refactor, red, green','Green, red, ship'],1,'Write a failing test first.']],
proj:{t:'Test a small full-stack feature',b:'Add solid unit tests to a "cart" feature on both sides.',s:['Frontend: test a CartButton with Vitest + React Testing Library and user-event.','Mock /api/cart with MSW and test loading, success and error states.','Backend: write pytest tests with fixtures and parametrize for cart totals and GST.','Mock the payment gateway with unittest.mock and assert it is called correctly.','Add coverage reports for both and run everything in GitHub Actions.']},
iq:[['Unit vs integration test?','A unit test checks one small piece in isolation with dependencies replaced; an integration test checks that real components work together, such as the API with the database.'],['Mock vs stub vs fake?','A stub returns canned data; a mock also verifies how it was called; a fake is a simple working implementation such as an in-memory repository.'],['Is 100% code coverage a good goal?','Not by itself: coverage shows lines executed, not whether behaviour is checked. Aim for meaningful tests on important logic, use branch coverage, and consider mutation testing.']]},
auto:{quiz:[['Best fix for a flaky Selenium test that fails on slow pages?',['Add time.sleep(10)','Use explicit waits for the right condition','Delete the test','Run it twice'],1,'Wait for a specific condition, not a fixed time.'],['Which locator is usually most stable?',['Absolute XPath','A dedicated data-testid or id','Nth-child CSS','Text colour'],1,'Agree on test ids with developers.'],['Appium’s Android driver is…',['XCUITest','UiAutomator2','WebKit','Espresso only'],1,'XCUITest is for iOS.'],['The Page Object Model mainly helps…',['Speed up browsers','Keep locators in one place so tests are maintainable','Generate test data','Write reports'],1,'UI changes are fixed once.']],
proj:{t:'Automation framework from scratch',b:'Build a portfolio-ready framework on a public demo site.',s:['Pick a demo e-commerce site and list 10 key test cases.','Automate them with Playwright (or Selenium) using the Page Object Model.','Make login and checkout data-driven with 3 data sets each.','Add Allure or HTML reports with screenshots on failure.','Run smoke tests on every push and the full suite nightly in GitHub Actions.']},
iq:[['Selenium vs Playwright vs Cypress?','Selenium supports the most languages and browsers and is the long-standing standard; Playwright offers auto-waiting, parallel runs, network control and three browser engines; Cypress runs inside the browser with excellent debugging but supports JS/TS only.'],['How do you handle flaky tests?','Reproduce and find the cause (timing, shared data, order dependence, unstable locators), fix waits and isolate data, quarantine meanwhile, and track the flaky rate.'],['What would you automate first?','Stable, high-value, repetitive regression flows like login, search and checkout, plus API checks; keep exploratory and fast-changing areas manual.']]}
},
practiceAdd:{
qa:{quiz:[['A decision table is most useful when…',['There is one input','Several conditions combine to decide an outcome','Testing performance','Writing SQL'],1,'Each combination becomes a test case.'],['Defect leakage measures…',['Bugs found after release','Lines of code','Test run time','Number of testers'],0,'Lower leakage means testing caught more before release.']],
iq:[['What is exploratory testing?','Simultaneous learning, test design and execution in a time-boxed session guided by a charter, with notes and bug reports, to find issues scripted tests miss.'],['Explain the defect life cycle.','New, assigned, in progress, fixed, retest, then closed or reopened; with states like deferred or rejected depending on the team’s workflow.']]}
},
roles:[
{id:'sdet',name:'Automation tester (SDET)',hue:'#c2410c',about:'Builds and maintains automated tests for web, mobile and APIs, owns the test framework and CI pipeline, and helps developers write better unit tests.',
rounds:['Coding round: programming basics + 1–2 easy DSA problems','Automation round: write a Selenium/Playwright test live','Framework and CI discussion: POM, data-driven, reporting, flaky tests','HR / managerial'],
path:['qa-pyramid','qa-techniques','unit-frontend','unit-backend','unit-tdd','auto-selenium','auto-playwright','auto-appium','auto-framework','qa-perf','be-api','be-sql','fe-js','fd-git','fd-linux','ops-cicd','be-docker','dsa-bigo','dsa-array','hr-star','p:auto','p:unit','p:qa'],
q:[['How does Selenium WebDriver work?','Test code calls the WebDriver API, which sends W3C WebDriver commands to a browser-specific driver that controls the browser and returns results.'],['Implicit vs explicit wait?','An implicit wait sets a global timeout for finding elements; an explicit wait polls for a specific condition on a specific element. Prefer explicit waits and don’t mix them.'],['How do you choose locators?','Prefer stable ids or data-testid attributes, then accessible roles or short CSS; avoid absolute XPath and text that changes.'],['Explain the Page Object Model.','A design pattern where each page or component is a class holding its locators and actions, so tests stay readable and UI changes are fixed in one place.'],['How do you test an API automatically?','Send requests with a client (requests, REST Assured, Playwright request), assert status, schema, data and headers, cover auth and error cases, and run in CI.'],['How do you run tests in parallel safely?','Make tests independent with their own data, avoid shared state, use isolated browser contexts, and configure workers in the runner or Grid.'],['What goes into a CI test pipeline?','Unit tests and lint on every PR, API and smoke UI tests on merge, full regression nightly, reports with screenshots/traces, and notifications on failure.'],['How do you test a feature with no automation yet?','Understand requirements, write manual cases with priorities, automate the stable high-value ones first, and add API tests underneath UI tests.'],['What is BDD and when is it useful?','Behaviour-driven development writes scenarios in Given/When/Then so business and tech agree on behaviour; useful when non-developers review acceptance criteria.'],['How would you automate a mobile login on Android and iOS?','Appium with UiAutomator2 and XCUITest drivers, shared test logic, accessibility-id locators, explicit waits, and runs on emulators in CI plus real devices before release.']]}
],
roleAdd:{
qa:{name:'Manual tester / QA engineer',about:'Makes sure software works before users find the bugs: understanding requirements, designing test cases, exploratory testing, reporting defects and testing APIs, in Agile teams.',
 path:['qa-manual','qa-techniques','qa-agile','qa-pyramid','qa-perf','fe-load','be-request','be-api','be-sql','sec-web','ux-a11y','auto-selenium','fd-git','hr-intro','hr-star','p:qa','p:auto'],
 q:[['Write test cases for a login page.','Valid login, wrong password, unknown email, empty fields, boundary lengths, case sensitivity, password masking, lockout after failures, remember-me, session timeout, SQL-like input, accessibility and response time.'],['What is a test scenario vs a test case?','A scenario is a high-level thing to test ("user can reset password"); test cases are detailed steps with data and expected results under that scenario.'],['What is a requirements traceability matrix?','A table mapping each requirement to its test cases and defects, showing coverage and the impact of changes.'],['How do you test when requirements are unclear?','Ask questions early, document assumptions, use exploratory testing, compare with similar products, and confirm with the product owner.']]},
fe:{path:['fd-net','fd-git','fe-load','fe-js','fe-react','fe-css','fe-perf','unit-frontend','unit-tdd','ux-figma','ux-a11y','be-api','be-auth','sec-web','cs-design','qa-pyramid','auto-playwright','dsa-bigo','dsa-array','dsa-stack','hr-intro','hr-star','p:fe','p:unit','p:dsa']},
be:{path:['fd-net','fd-git','fd-linux','be-request','be-auth','be-sql','be-api','be-ws','be-docker','be-micro','py-run','py-core','py-async','unit-backend','unit-tdd','cs-dbms','cs-os','cs-design','sd-scale','sd-shard','sd-url','sec-web','sec-oauth','dsa-bigo','dsa-array','dsa-tree','dsa-graph','dsa-dp','hr-star','p:be','p:unit','p:sd','p:dsa']},
fs:{path:['fd-git','fe-load','fe-js','fe-react','fe-css','be-request','be-auth','be-sql','be-api','be-docker','unit-frontend','unit-backend','ops-cicd','sd-scale','sd-url','sec-web','qa-pyramid','auto-playwright','cap-tutor','dsa-bigo','dsa-array','hr-intro','hr-offer','p:fe','p:be','p:unit','p:cap']}
}
};
