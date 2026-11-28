# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OrderSucess_TestCases.spec.ts >> Verify the order success message and product name in order page
- Location: tests\OrderSucess_TestCases.spec.ts:17:8

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 2

- Kids Smartwatch
+  Kids Smartwatch
+ Black
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#content"
  - banner "Site" [ref=e3]:
    - generic [ref=e4]:
      - link [ref=e7] [cursor=pointer]:
        - /url: https://sqatools.in/
        - img "SQA Tools" [ref=e8]
      - navigation "Primary" [ref=e9]:
        - generic [ref=e10]:
          - list [ref=e12]:
            - listitem [ref=e13]:
              - link "Python" [ref=e14] [cursor=pointer]:
                - /url: https://sqatools.in/python-tutorials/
              - list:
                - listitem:
                  - link "Python Tutorial":
                    - /url: https://sqatools.in/python-tutorials/
                - listitem:
                  - link "Python Practice Exercises":
                    - /url: https://sqatools.in/python-practice-exercises/
                - listitem:
                  - link "Basic Programs":
                    - /url: https://sqatools.in/python-basic-programs/
                - listitem:
                  - link "If-Else Programs":
                    - /url: https://sqatools.in/python-if-else-practice-programs/
                - listitem:
                  - link "Loop Programs":
                    - /url: https://sqatools.in/python-loops-programs/
                - listitem:
                  - link "String Programs":
                    - /url: https://sqatools.in/python-string-programs-exercises-examples/
                - listitem:
                  - link "List Programs":
                    - /url: https://sqatools.in/python-list-programs/
                - listitem:
                  - link "Tuple Programs":
                    - /url: https://sqatools.in/python-tuple-programs/
                - listitem:
                  - link "Dictionary Programs":
                    - /url: https://sqatools.in/python-dictionary-programs/
                - listitem:
                  - link "Set Programs":
                    - /url: https://sqatools.in/python-set-programs-exercises/
                - listitem:
                  - link "Function Programs":
                    - /url: https://sqatools.in/python-function-programs/
                - listitem:
                  - link "File Handling Programs":
                    - /url: https://sqatools.in/python-file-handling-programs/
                - listitem:
                  - link "OS Module Programs":
                    - /url: https://sqatools.in/python-os-module-programs-exercises/
                - listitem:
                  - link "OOPS Programs":
                    - /url: https://sqatools.in/python-oops-programs-for-practice/
                - listitem:
                  - link "NumPy Programs":
                    - /url: https://sqatools.in/python-numpy-programs-exercises/
                - listitem:
                  - link "Pandas Programs":
                    - /url: https://sqatools.in/python-pandas-programs-exercises/
            - listitem [ref=e18]:
              - link "JavaScript" [ref=e19] [cursor=pointer]:
                - /url: https://sqatools.in/javascript-tutorial/
              - list:
                - listitem:
                  - link "JavaScript Tutorial":
                    - /url: https://sqatools.in/javascript-tutorial/
                - listitem:
                  - link "Install Node.js and VS Code":
                    - /url: https://sqatools.in/install-javascript-nodejs-vscode/
                - listitem:
                  - link "JavaScript Practice Programs":
                    - /url: https://sqatools.in/javascript-variables-practice-programs/
                - listitem:
                  - link "JavaScript Cheat Sheet":
                    - /url: https://sqatools.in/javascript-cheat-sheet/
            - listitem [ref=e23]:
              - link "SQL" [ref=e24] [cursor=pointer]:
                - /url: https://sqatools.in/sql-tutorial/
              - list:
                - listitem:
                  - link "SQL Tutorial (69 lessons)":
                    - /url: https://sqatools.in/sql-tutorial/
                - listitem:
                  - link "SQL Joins":
                    - /url: https://sqatools.in/sql-joins-tutorial/
                - listitem:
                  - link "Window Functions":
                    - /url: https://sqatools.in/sql-window-functions-tutorial/
                - listitem:
                  - 'link "Project: E-commerce Sales Analysis"':
                    - /url: https://sqatools.in/sql-project-ecommerce-sales-analysis/
                - listitem:
                  - 'link "Project: Library Management"':
                    - /url: https://sqatools.in/sql-project-library-management-system/
                - listitem:
                  - 'link "Project: HR & Payroll Analytics"':
                    - /url: https://sqatools.in/sql-project-hr-payroll-analytics/
                - listitem:
                  - 'link "Project: Banking Transactions"':
                    - /url: https://sqatools.in/sql-project-banking-transactions/
                - listitem:
                  - 'link "Project: QA Test Results Tracker"':
                    - /url: https://sqatools.in/sql-project-qa-test-results-tracker/
            - listitem [ref=e28]:
              - link "Automation" [ref=e29] [cursor=pointer]:
                - /url: https://sqatools.in/playwright-tutorial/
              - list:
                - listitem:
                  - link "Playwright with TypeScript":
                    - /url: https://sqatools.in/playwright-tutorial/
                - listitem:
                  - link "Playwright with Python":
                    - /url: https://sqatools.in/playwright-python-tutorial/
                - listitem:
                  - link "Selenium with Python":
                    - /url: https://sqatools.in/python-selenium-tutorials/
                - listitem:
                  - link "Playwright Training Notes":
                    - /url: https://sqatools.in/playwright-training-notes/
            - listitem [ref=e33]:
              - link "API Testing" [ref=e34] [cursor=pointer]:
                - /url: https://sqatools.in/api-testing-tutorial/
              - list:
                - listitem:
                  - link "API Testing Tutorial":
                    - /url: https://sqatools.in/api-testing-tutorial/
                - listitem:
                  - link "What Is API Testing?":
                    - /url: https://sqatools.in/what-is-api-testing/
                - listitem:
                  - link "HTTP Status Codes":
                    - /url: https://sqatools.in/http-status-codes/
                - listitem:
                  - link "Postman Tutorial":
                    - /url: https://sqatools.in/postman-tutorial/
                - listitem:
                  - link "SoapUI Tutorial":
                    - /url: https://sqatools.in/soapui-tutorial/
                - listitem:
                  - link "API Security Testing (OWASP)":
                    - /url: https://sqatools.in/api-security-testing-owasp/
                - listitem:
                  - link "Playwright API Automation":
                    - /url: https://sqatools.in/playwright-apirequestcontext/
                - listitem:
                  - link "API Testing Project":
                    - /url: https://sqatools.in/api-project-user-directory-playwright/
            - listitem [ref=e38]:
              - link "AI for Testers" [ref=e39] [cursor=pointer]:
                - /url: https://sqatools.in/ai-for-software-testers/
              - list:
                - listitem:
                  - link "AI for Software Testers Course":
                    - /url: https://sqatools.in/ai-for-software-testers/
                - listitem:
                  - link "⭐ AI QA Bootcamp (Pro)":
                    - /url: https://sqatools.in/ai-qa-bootcamp/
                    - img "⭐"
                    - text: AI QA Bootcamp (Pro)
                - listitem:
                  - link "Prompt Engineering for Testers":
                    - /url: https://sqatools.in/prompt-engineering-for-software-testers/
                - listitem:
                  - link "How to Test AI Applications":
                    - /url: https://sqatools.in/how-to-test-ai-applications/
                - listitem:
                  - link "Testing AI Agents":
                    - /url: https://sqatools.in/testing-ai-agents/
                - listitem:
                  - link "What Is an MCP Server?":
                    - /url: https://sqatools.in/what-is-mcp-server-for-testers/
                - listitem:
                  - link "Build an AI Agent from Scratch":
                    - /url: https://sqatools.in/build-qa-ai-agent-from-scratch/
                - listitem:
                  - link "QA Automation AI Agent Project":
                    - /url: https://sqatools.in/qa-automation-ai-agent-project/
                - listitem:
                  - link "Claude Architect Certification":
                    - /url: https://sqatools.in/claude-certification-tutorial/
                - listitem:
                  - link "Claude Developer Certification":
                    - /url: https://sqatools.in/claude-developer-certification-tutorial/
            - listitem [ref=e43]:
              - link "Practice" [ref=e44] [cursor=pointer]:
                - /url: https://sqatools.in/automation-practice-page/
              - list:
                - listitem:
                  - link "Automation Practice Page":
                    - /url: https://sqatools.in/automation-practice-page/
                - listitem:
                  - link "Playwright Practice":
                    - /url: https://sqatools.in/playwright-testing-practice/
                - listitem:
                  - link "API Testing Practice":
                    - /url: https://sqatools.in/api-testing-practice/
                - listitem:
                  - link "Dummy E-commerce Website":
                    - /url: https://sqatools.in/dummy-ecommerce-website/
                - listitem:
                  - link "Dummy Banking Website":
                    - /url: https://sqatools.in/dummy-banking-website/
                - listitem:
                  - link "Dummy Booking Website":
                    - /url: https://sqatools.in/dummy-booking-website/
            - listitem [ref=e48]:
              - link "Interview Prep" [ref=e49] [cursor=pointer]:
                - /url: https://sqatools.in/playwright-mock-interview/
              - list:
                - listitem:
                  - link "Playwright Mock Interview":
                    - /url: https://sqatools.in/playwright-mock-interview/
                - listitem:
                  - link "Playwright Python Mock Interview":
                    - /url: https://sqatools.in/playwright-python-mock-interview/
                - listitem:
                  - link "JavaScript Interview Questions":
                    - /url: https://sqatools.in/javascript-interview-questions-and-answers/
                - listitem:
                  - link "JavaScript Coding Programs":
                    - /url: https://sqatools.in/javascript-coding-interview-programs/
                - listitem:
                  - link "Python MCQ":
                    - /url: https://sqatools.in/python-mcq-questions/
                - listitem:
                  - link "SQL Interview Questions":
                    - /url: https://sqatools.in/sql-mysql-scenario-based-interview-questions/
                - listitem:
                  - link "Git & GitHub Interview Questions":
                    - /url: https://sqatools.in/github-interview-questions-answers/
                - listitem:
                  - link "LLM Testing Interview Questions":
                    - /url: https://sqatools.in/llm-testing-interview-questions/
                - listitem:
                  - link "Claude Developer Mock Tests":
                    - /url: https://sqatools.in/claude-developer-mock-tests/
                - listitem:
                  - link "ISTQB Sample Papers":
                    - /url: https://sqatools.in/istqb-ctfl-sample-paper-1/
                - listitem:
                  - link "Company Interview Questions (110)":
                    - /url: https://sqatools.in/company-interview-questions/
            - listitem [ref=e53]:
              - link "More" [ref=e54] [cursor=pointer]:
                - /url: https://sqatools.in/blogs/
              - list:
                - listitem:
                  - link "Git & GitHub Tutorial":
                    - /url: https://sqatools.in/git-github-tutorial/
                - listitem:
                  - link "GitHub Actions Tutorial":
                    - /url: https://sqatools.in/github-actions-complete-roadmap/
                - listitem:
                  - link "Git Cheat Sheet":
                    - /url: https://sqatools.in/git-cheat-sheet/
                - listitem:
                  - link "ISTQB Foundation Guide":
                    - /url: https://sqatools.in/istqb-foundation-level-certification/
                - listitem:
                  - link "ISTQB Study Plan":
                    - /url: https://sqatools.in/istqb-ctfl-preparation-guide/
                - listitem:
                  - link "ISTQB Chapter Notes":
                    - /url: https://sqatools.in/istqb-ctfl-chapter-1-fundamentals-of-testing/
                - listitem:
                  - link "Blog":
                    - /url: https://sqatools.in/blogs/
                - listitem:
                  - link "Jobs":
                    - /url: https://sqatools.in/jobs/
                - listitem:
                  - link "⭐ SQA Tools Pro":
                    - /url: https://sqatools.in/pro/
                    - img "⭐"
                    - text: SQA Tools Pro
          - link "Sign in" [ref=e60] [cursor=pointer]:
            - /url: https://sqatools.in/student-login/
  - main [ref=e68]:
    - article [ref=e69]:
      - generic [ref=e70]:
        - heading "Dummy E-commerce Website" [level=1] [ref=e72]
        - generic [ref=e73]:
          - paragraph [ref=e74]:
            - text: Practice e-commerce website for automation testing with 108 dummy products in clothing, electronics and digital products. Search, filter and sort products, add to cart, save for later, log in (optional) and complete checkout with dummy payment details. Every element has a stable
            - code [ref=e75]: id
            - text: or
            - code [ref=e76]: data-testid
            - text: .
          - generic [ref=e77]:
            - generic [ref=e78]: Advertisement
            - insertion [ref=e80]:
              - generic [ref=e83]:
                - heading "These are topics related to the article that might interest you" [level=2] [ref=e85]: Discover more
                - link "Launch a Store" [ref=e86] [cursor=pointer]
                - link "E-commerce" [ref=e91] [cursor=pointer]
                - link "e-commerce" [ref=e96] [cursor=pointer]
          - generic [ref=e101]:
            - generic [ref=e102]:
              - link "SQA Shop Practice e-commerce store · no real orders" [ref=e103] [cursor=pointer]:
                - /url: "#/"
                - generic [ref=e104]: SQA Shop
                - generic [ref=e105]: Practice e-commerce store · no real orders
              - search [ref=e106]:
                - generic [ref=e107]: Search products
                - searchbox "Search products" [ref=e108]
                - button "Search" [ref=e109] [cursor=pointer]
              - generic [ref=e110]:
                - button "Hi, Test" [ref=e112] [cursor=pointer]
                - link "Saved for later" [ref=e116] [cursor=pointer]:
                  - /url: "#/saved"
                  - generic [aria-hidden] [ref=e117]: ♥
                  - generic [ref=e118]: Saved
                  - generic [ref=e119]: "0"
                - link "Cart" [ref=e120] [cursor=pointer]:
                  - /url: "#/cart"
                  - generic [ref=e124]: "0"
            - navigation "Categories" [ref=e125]:
              - link "All products" [ref=e126] [cursor=pointer]:
                - /url: "#/"
              - link "Clothing" [ref=e127] [cursor=pointer]:
                - /url: "#/c/clothing"
              - link "Electronics" [ref=e128] [cursor=pointer]:
                - /url: "#/c/electronics"
              - link "Digital products" [ref=e129] [cursor=pointer]:
                - /url: "#/c/digital"
              - link "Today's deals" [ref=e130] [cursor=pointer]:
                - /url: "#/deals"
            - main [ref=e131]:
              - generic [ref=e132]:
                - generic [ref=e133]:
                  - generic [aria-hidden] [ref=e134]: ✓
                  - heading "Order placed successfully!" [level=2] [ref=e135]
                  - paragraph [ref=e136]: Thank you. A confirmation has been "sent" to test.user@example.com.
                  - generic [ref=e137]: Order ID
                  - generic [ref=e138]: OD20261128985998
                  - paragraph [ref=e139]: Paid · confirmed · placed on 28/11/2026, 20:46:45
                  - paragraph [ref=e140]: Arriving by Thu, 3 Dec 2026
                - table [ref=e141]:
                  - rowgroup [ref=e142]:
                    - row [ref=e143]:
                      - columnheader "Item" [ref=e144]
                      - columnheader "Qty" [ref=e145]
                      - columnheader "Amount" [ref=e146]
                  - rowgroup [ref=e147]:
                    - row [ref=e148]:
                      - cell "⌚ Kids Smartwatch Black" [ref=e149]:
                        - img "⌚" [ref=e150]
                        - text: Kids Smartwatch
                        - generic [ref=e151]: Black
                      - cell "1" [ref=e152]
                      - cell "₹23,299" [ref=e153]
                - generic [ref=e154]:
                  - generic [ref=e155]:
                    - text: Shipping to
                    - paragraph [ref=e156]: Test User221B, Practice Street, Near Demo ParkPune, Maharashtra 411001
                  - generic [ref=e157]:
                    - text: Payment
                    - paragraph [ref=e158]: UPI · success@upi
                  - generic [ref=e159]:
                    - text: Total paid
                    - paragraph [ref=e160]: ₹23,299
                - generic [ref=e161]:
                  - button "Print invoice" [ref=e162] [cursor=pointer]
                  - link "Continue shopping" [ref=e163] [cursor=pointer]:
                    - /url: "#/"
  - contentinfo "Site" [ref=e165]:
    - generic [ref=e166]:
      - complementary [ref=e168]:
        - paragraph [ref=e169]:
          - link "About Us" [ref=e170] [cursor=pointer]:
            - /url: https://sqatools.in/about-us/
          - text: ·
          - link "Contact Us" [ref=e171] [cursor=pointer]:
            - /url: https://sqatools.in/contact-us/
          - text: ·
          - link "Privacy Policy" [ref=e172] [cursor=pointer]:
            - /url: https://sqatools.in/privacy-policy/
          - text: ·
          - link "DMCA" [ref=e173] [cursor=pointer]:
            - /url: https://sqatools.in/dmca/
      - generic [ref=e174]: © 2026 SQA Tools
  - button "Scroll back to top" [ref=e175] [cursor=pointer]
```

# Test source

```ts
  1  | 
  2  | import {test} from "../Fixture/BaseFixture";
  3  | import {expect} from "@playwright/test";
  4  | import * as Data from '../testdata/DummyWebsite_TestData'
  5  | import * as allure from "allure-js-commons";
  6  | 
  7  | test.beforeEach("Login to website",async({Pmanager})=>{
  8  |    
  9  |                await Pmanager.loginpage.navigate(Data.LoginCred.url);
  10 |                    await Pmanager.loginpage.performLogin(Data.LoginCred.username,Data.LoginCred.password);
  11 |                    const ActualHeader = await Pmanager.loginpage.headerTitle();
  12 |                    const ExpectedHeader = Data.LoginCred.HeaderText;
  13 |                    expect(ActualHeader).toBe(ExpectedHeader);
  14 |        })
  15 | 
  16 | 
  17 |        test("Verify the order success message and product name in order page",async({Pmanager})=>{
  18 | 
  19 |          // Organize test in Allure
  20 |     await allure.parentSuite('Dummy Shopping Website');
  21 |     await allure.suite('Order Management');
  22 |     await allure.subSuite('Order Success');
  23 | 
  24 |     await allure.epic('E-Commerce Application');
  25 |     await allure.feature('Order Management');
  26 |     await allure.story('Order Success Validation');
  27 |     await allure.severity('critical');
  28 |     await allure.owner('QA Team');
  29 | 
  30 |         await test.step("Add product in products page and navigate to cart",async()=>{ 
  31 |             await Pmanager.inventorypage.additem(Data.Products.item)
  32 |                     const actualProductName = await Pmanager.inventorypage.itemMessage();
  33 |                     expect(actualProductName).toContain(Data.Products.item)
  34 |                     await Pmanager.inventorypage.goToCartPage();
  35 | 
  36 |         })
  37 | 
  38 |         await test.step("Verify the shooping cart has same item and Proceed to checkout",async()=>{
  39 |                        const ActualProduct= await Pmanager.cartpage.itemstatus(Data.Products.item);
  40 |                        expect(ActualProduct).toEqual(Data.Products.item)
  41 |                        await Pmanager.cartpage.proceedToCheckout();
  42 |                     })
  43 | 
  44 |      await test.step("Enter the checkout details and continue to delivery",async()=>{
  45 |                                     await Pmanager.checkoutpage.continueToDelivery()
  46 |                                     await Pmanager.checkoutpage.continueToPayment();
  47 |                                     await Pmanager.checkoutpage.selectandEnterUpi(Data.Products.upiId)
  48 |                                     await Pmanager.checkoutpage.reviewOrder();
  49 |                                     await Pmanager.checkoutpage.checkTermsCheckbox();
  50 |                                    await Pmanager.checkoutpage.placeOrder();
  51 |      })
  52 | 
  53 |      await test.step("Verify the order success message and product name in order page",async()=>{
  54 |         const ActualOrderSuccessMsg = await Pmanager.orderpage.getOrderSuccessMsg();
  55 |         expect(ActualOrderSuccessMsg).toEqual(Data.OrderSuccess.OrderSuccessMsg)
  56 |         const ActualOrderProductName = await Pmanager.orderpage.getOrderProductName();
> 57 |         expect(ActualOrderProductName).toEqual(Data.Products.item)
     |                                        ^ Error: expect(received).toEqual(expected) // deep equality
  58 |      })
  59 | 
  60 |                     
  61 |        })
```