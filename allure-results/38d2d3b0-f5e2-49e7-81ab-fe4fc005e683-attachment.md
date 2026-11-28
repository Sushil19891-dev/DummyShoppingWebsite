# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OrderSucess_TestCases.spec.ts >> Verify the order success message and product name in order page{tag=@smoke}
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
- generic [ref=e1]:
  - link "Skip to content" [ref=e2]:
    - /url: "#content"
  - banner "Site" [ref=e3]:
    - generic [ref=e4]:
      - link [ref=e7]:
        - /url: https://sqatools.in/
        - img "SQA Tools" [ref=e8]
      - navigation "Primary" [ref=e9]:
        - generic [ref=e10]:
          - list [ref=e12]:
            - listitem [ref=e13]:
              - link "Python" [ref=e14]:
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
              - link "JavaScript" [ref=e19]:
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
              - link "SQL" [ref=e24]:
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
              - link "Automation" [ref=e29]:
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
              - link "API Testing" [ref=e34]:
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
              - link "AI for Testers" [ref=e39]:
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
              - link "Practice" [ref=e44]:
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
              - link "Interview Prep" [ref=e49]:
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
              - link "More" [ref=e54]:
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
              - iframe [ref=e82]:
                - generic [ref=f3e1]:
                  - generic [ref=f3e6]:
                    - generic [ref=f3e7]:
                      - generic "Google Gemini" [ref=f3e9]:
                        - link "Sign up for the student offer" [ref=f3e10] [cursor=pointer]:
                          - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CO4Ql6RALa_TUK-y5k7QPmqaD-A_f-ZaeigHcpvnL8hWPqeaSjw4QASC1y79-YOXS5oO8DqAB9OmL_gLIAQGoAwHIA8sEqgTqAU_QoBvxVSxYwufIvHmpi01Jt7pwxeB5mYpWILx5c633Lt5S3THEwTUxzi6gzjcQ0G6WnMh90ZTPiYvELwpgTI13HDDjRR0JHn8Nnnebtg3rX6YY5VB44rIKBhNXk7w2L6uKvmydtE3IjztBRnZOx6pAPasdut7cvWBmiA9ISl45vkX2nHmv1vgdNQ_hpPSnrpsPpgpS_c-kvm2QYj5knkeYJHNQNCSMFsJpYhwpcCUW7V2hnTo-f9E3BLAglmUedUCR2znkA6RuHWAIntxJHpCZpUXPLMWoXPw_K92YltGno0iJ6IFawcQQ08AEzcTd7-YFiAWOw7P8WYAH9JX0gQGoB6nrsQKoB6fMsQKoB-LYsQKoB6jtsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB5jFsQKoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAGEi9_cE6WJzCyNaZq5gDYAGaCSFodHRwczovL29uZS5nb29nbGUuY29tL2FpLXN0dWRlbnSxCXWOlyiyxJsMgAoByAsB4AsBogxPKgYKBPbysQJiEAoOY29tLmdvb2dsZS5vbmVqKwopY29tLmdvb2dsZS5hbmRyb2lkLmFwcHMuc3Vic2NyaXB0aW9ucy5yZWR4AYgBAZABAaoNAklOyA0B6g0TCITwyNaZq5gDFezchAAdGtMA_4gOCbAOx628jhnYEwyIFAHQFQGYFgHKFgIKAPgWAYAXAbIXEBgBKgoxMjA5NjUyODQ4UAa6FwI4AaoYFwkBAAAAPPAfQRIKMTIwOTY1Mjg0OBgBshgJEgKbXxgBIgEA0BgB6BgBwhkCCAE&gclid=EAIaIQobChMItO3I1pmrmAMV7NyEAB0a0wD_EAEYASAAEgKedPD_BwE&num=1&cid=CAQSmgIAogo4dTgVr6DlenQ6G43t4cFUWCxTiYMXXRw6pXDvrD0a5UT02QY_V5JkQTov3NvipUt4v6n20wKeFVxP4GZOg68BpfS8EvzJ6z6lwyH98Wdl5vevvSRHIxMHsyS0SzgFnOME3zgoxqLP_K2akr9UxUZBLiWiCnD3Ckt_VRPF3q_dv3HxArwqhD4EeDNkVqwRvVRj1mhwYCwtexErdAJaGK5WN2oCULq_rqKEDcAHyacZL1Xq-mvYKe7BfoRnwASG5fcIayQ2_YAhhDsmpRjFPSAkT9gaZqsem8Ob6m4v1Q3WhAPtdo2qy8G3kCO8J_rihLGFV0nCpN7GxTgxmKHKN536J9j4QYIdg1_GimAcEGLmw5DabXRbUegYAQ&sig=AOD64_0xQXCuh_rSVgGOXJIsPlOxUYuewg&rf=1&nb=0&adurl=https://ad.doubleclick.net/searchads/link/click%3Flid%3D58700009116009347%26ds_a_cid%3D272908699%26ds_a_caid%3D24145227570%26ds_a_agid%3D%26ds_a_fiid%3D%26ds_a_lid%3D%26ds_a_extid%3D%26%26ds_e_adid%3D%26ds_e_matchtype%3D%26ds_e_device%3Dc%26ds_e_network%3Dx%26%26ds_url_v%3D2%26ds_dest_url%3Dhttps://one.google.com/ai-student%3Fplans%3D1%252C2%26utm_source%3Dgemini%26utm_medium%3Dpaid_media%26utm_campaign%3Dslap_pmax_dr-pmax%26gclsrc%3Daw.ds%26gad_source%3D5%26gad_campaignid%3D24151646606
                      - generic [ref=f3e11]:
                        - link "Master tough topics with interactive 3D visuals, smart flashcards, and practice quizzes." [ref=f3e13] [cursor=pointer]:
                          - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CO4Ql6RALa_TUK-y5k7QPmqaD-A_f-ZaeigHcpvnL8hWPqeaSjw4QASC1y79-YOXS5oO8DqAB9OmL_gLIAQGoAwHIA8sEqgTqAU_QoBvxVSxYwufIvHmpi01Jt7pwxeB5mYpWILx5c633Lt5S3THEwTUxzi6gzjcQ0G6WnMh90ZTPiYvELwpgTI13HDDjRR0JHn8Nnnebtg3rX6YY5VB44rIKBhNXk7w2L6uKvmydtE3IjztBRnZOx6pAPasdut7cvWBmiA9ISl45vkX2nHmv1vgdNQ_hpPSnrpsPpgpS_c-kvm2QYj5knkeYJHNQNCSMFsJpYhwpcCUW7V2hnTo-f9E3BLAglmUedUCR2znkA6RuHWAIntxJHpCZpUXPLMWoXPw_K92YltGno0iJ6IFawcQQ08AEzcTd7-YFiAWOw7P8WYAH9JX0gQGoB6nrsQKoB6fMsQKoB-LYsQKoB6jtsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB5jFsQKoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAGEi9_cE6WJzCyNaZq5gDYAGaCSFodHRwczovL29uZS5nb29nbGUuY29tL2FpLXN0dWRlbnSxCXWOlyiyxJsMgAoByAsB4AsBogxPKgYKBPbysQJiEAoOY29tLmdvb2dsZS5vbmVqKwopY29tLmdvb2dsZS5hbmRyb2lkLmFwcHMuc3Vic2NyaXB0aW9ucy5yZWR4AYgBAZABAaoNAklOyA0B6g0TCITwyNaZq5gDFezchAAdGtMA_4gOCbAOx628jhnYEwyIFAHQFQGYFgHKFgIKAPgWAYAXAbIXEBgBKgoxMjA5NjUyODQ4UAa6FwI4AaoYFwkBAAAAPPAfQRIKMTIwOTY1Mjg0OBgBshgJEgKbXxgBIgEA0BgB6BgBwhkCCAE&gclid=EAIaIQobChMItO3I1pmrmAMV7NyEAB0a0wD_EAEYASAAEgKedPD_BwE&num=1&cid=CAQSmgIAogo4dTgVr6DlenQ6G43t4cFUWCxTiYMXXRw6pXDvrD0a5UT02QY_V5JkQTov3NvipUt4v6n20wKeFVxP4GZOg68BpfS8EvzJ6z6lwyH98Wdl5vevvSRHIxMHsyS0SzgFnOME3zgoxqLP_K2akr9UxUZBLiWiCnD3Ckt_VRPF3q_dv3HxArwqhD4EeDNkVqwRvVRj1mhwYCwtexErdAJaGK5WN2oCULq_rqKEDcAHyacZL1Xq-mvYKe7BfoRnwASG5fcIayQ2_YAhhDsmpRjFPSAkT9gaZqsem8Ob6m4v1Q3WhAPtdo2qy8G3kCO8J_rihLGFV0nCpN7GxTgxmKHKN536J9j4QYIdg1_GimAcEGLmw5DabXRbUegYAQ&sig=AOD64_0xQXCuh_rSVgGOXJIsPlOxUYuewg&rf=1&nb=7&adurl=https://ad.doubleclick.net/searchads/link/click%3Flid%3D58700009116009347%26ds_a_cid%3D272908699%26ds_a_caid%3D24145227570%26ds_a_agid%3D%26ds_a_fiid%3D%26ds_a_lid%3D%26ds_a_extid%3D%26%26ds_e_adid%3D%26ds_e_matchtype%3D%26ds_e_device%3Dc%26ds_e_network%3Dx%26%26ds_url_v%3D2%26ds_dest_url%3Dhttps://one.google.com/ai-student%3Fplans%3D1%252C2%26utm_source%3Dgemini%26utm_medium%3Dpaid_media%26utm_campaign%3Dslap_pmax_dr-pmax%26gclsrc%3Daw.ds%26gad_source%3D5%26gad_campaignid%3D24151646606
                          - text: Master tough topics with interactive 3D visuals, smart flashcards, and practicequizzes.
                        - link [ref=f3e14] [cursor=pointer]:
                          - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CO4Ql6RALa_TUK-y5k7QPmqaD-A_f-ZaeigHcpvnL8hWPqeaSjw4QASC1y79-YOXS5oO8DqAB9OmL_gLIAQGoAwHIA8sEqgTqAU_QoBvxVSxYwufIvHmpi01Jt7pwxeB5mYpWILx5c633Lt5S3THEwTUxzi6gzjcQ0G6WnMh90ZTPiYvELwpgTI13HDDjRR0JHn8Nnnebtg3rX6YY5VB44rIKBhNXk7w2L6uKvmydtE3IjztBRnZOx6pAPasdut7cvWBmiA9ISl45vkX2nHmv1vgdNQ_hpPSnrpsPpgpS_c-kvm2QYj5knkeYJHNQNCSMFsJpYhwpcCUW7V2hnTo-f9E3BLAglmUedUCR2znkA6RuHWAIntxJHpCZpUXPLMWoXPw_K92YltGno0iJ6IFawcQQ08AEzcTd7-YFiAWOw7P8WYAH9JX0gQGoB6nrsQKoB6fMsQKoB-LYsQKoB6jtsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB5jFsQKoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAGEi9_cE6WJzCyNaZq5gDYAGaCSFodHRwczovL29uZS5nb29nbGUuY29tL2FpLXN0dWRlbnSxCXWOlyiyxJsMgAoByAsB4AsBogxPKgYKBPbysQJiEAoOY29tLmdvb2dsZS5vbmVqKwopY29tLmdvb2dsZS5hbmRyb2lkLmFwcHMuc3Vic2NyaXB0aW9ucy5yZWR4AYgBAZABAaoNAklOyA0B6g0TCITwyNaZq5gDFezchAAdGtMA_4gOCbAOx628jhnYEwyIFAHQFQGYFgHKFgIKAPgWAYAXAbIXEBgBKgoxMjA5NjUyODQ4UAa6FwI4AaoYFwkBAAAAPPAfQRIKMTIwOTY1Mjg0OBgBshgJEgKbXxgBIgEA0BgB6BgBwhkCCAE&gclid=EAIaIQobChMItO3I1pmrmAMV7NyEAB0a0wD_EAEYASAAEgKedPD_BwE&num=1&cid=CAQSmgIAogo4dTgVr6DlenQ6G43t4cFUWCxTiYMXXRw6pXDvrD0a5UT02QY_V5JkQTov3NvipUt4v6n20wKeFVxP4GZOg68BpfS8EvzJ6z6lwyH98Wdl5vevvSRHIxMHsyS0SzgFnOME3zgoxqLP_K2akr9UxUZBLiWiCnD3Ckt_VRPF3q_dv3HxArwqhD4EeDNkVqwRvVRj1mhwYCwtexErdAJaGK5WN2oCULq_rqKEDcAHyacZL1Xq-mvYKe7BfoRnwASG5fcIayQ2_YAhhDsmpRjFPSAkT9gaZqsem8Ob6m4v1Q3WhAPtdo2qy8G3kCO8J_rihLGFV0nCpN7GxTgxmKHKN536J9j4QYIdg1_GimAcEGLmw5DabXRbUegYAQ&sig=AOD64_0xQXCuh_rSVgGOXJIsPlOxUYuewg&rf=1&nb=8&adurl=https://ad.doubleclick.net/searchads/link/click%3Flid%3D58700009116009347%26ds_a_cid%3D272908699%26ds_a_caid%3D24145227570%26ds_a_agid%3D%26ds_a_fiid%3D%26ds_a_lid%3D%26ds_a_extid%3D%26%26ds_e_adid%3D%26ds_e_matchtype%3D%26ds_e_device%3Dc%26ds_e_network%3Dx%26%26ds_url_v%3D2%26ds_dest_url%3Dhttps://one.google.com/ai-student%3Fplans%3D1%252C2%26utm_source%3Dgemini%26utm_medium%3Dpaid_media%26utm_campaign%3Dslap_pmax_dr-pmax%26gclsrc%3Daw.ds%26gad_source%3D5%26gad_campaignid%3D24151646606
                    - generic "Google Gemini" [ref=f3e17]:
                      - link "Google Gemini" [ref=f3e18] [cursor=pointer]:
                        - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CO4Ql6RALa_TUK-y5k7QPmqaD-A_f-ZaeigHcpvnL8hWPqeaSjw4QASC1y79-YOXS5oO8DqAB9OmL_gLIAQGoAwHIA8sEqgTqAU_QoBvxVSxYwufIvHmpi01Jt7pwxeB5mYpWILx5c633Lt5S3THEwTUxzi6gzjcQ0G6WnMh90ZTPiYvELwpgTI13HDDjRR0JHn8Nnnebtg3rX6YY5VB44rIKBhNXk7w2L6uKvmydtE3IjztBRnZOx6pAPasdut7cvWBmiA9ISl45vkX2nHmv1vgdNQ_hpPSnrpsPpgpS_c-kvm2QYj5knkeYJHNQNCSMFsJpYhwpcCUW7V2hnTo-f9E3BLAglmUedUCR2znkA6RuHWAIntxJHpCZpUXPLMWoXPw_K92YltGno0iJ6IFawcQQ08AEzcTd7-YFiAWOw7P8WYAH9JX0gQGoB6nrsQKoB6fMsQKoB-LYsQKoB6jtsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB5jFsQKoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAGEi9_cE6WJzCyNaZq5gDYAGaCSFodHRwczovL29uZS5nb29nbGUuY29tL2FpLXN0dWRlbnSxCXWOlyiyxJsMgAoByAsB4AsBogxPKgYKBPbysQJiEAoOY29tLmdvb2dsZS5vbmVqKwopY29tLmdvb2dsZS5hbmRyb2lkLmFwcHMuc3Vic2NyaXB0aW9ucy5yZWR4AYgBAZABAaoNAklOyA0B6g0TCITwyNaZq5gDFezchAAdGtMA_4gOCbAOx628jhnYEwyIFAHQFQGYFgHKFgIKAPgWAYAXAbIXEBgBKgoxMjA5NjUyODQ4UAa6FwI4AaoYFwkBAAAAPPAfQRIKMTIwOTY1Mjg0OBgBshgJEgKbXxgBIgEA0BgB6BgBwhkCCAE&gclid=EAIaIQobChMItO3I1pmrmAMV7NyEAB0a0wD_EAEYASAAEgKedPD_BwE&num=1&cid=CAQSmgIAogo4dTgVr6DlenQ6G43t4cFUWCxTiYMXXRw6pXDvrD0a5UT02QY_V5JkQTov3NvipUt4v6n20wKeFVxP4GZOg68BpfS8EvzJ6z6lwyH98Wdl5vevvSRHIxMHsyS0SzgFnOME3zgoxqLP_K2akr9UxUZBLiWiCnD3Ckt_VRPF3q_dv3HxArwqhD4EeDNkVqwRvVRj1mhwYCwtexErdAJaGK5WN2oCULq_rqKEDcAHyacZL1Xq-mvYKe7BfoRnwASG5fcIayQ2_YAhhDsmpRjFPSAkT9gaZqsem8Ob6m4v1Q3WhAPtdo2qy8G3kCO8J_rihLGFV0nCpN7GxTgxmKHKN536J9j4QYIdg1_GimAcEGLmw5DabXRbUegYAQ&sig=AOD64_0xQXCuh_rSVgGOXJIsPlOxUYuewg&rf=1&nb=1&adurl=https://ad.doubleclick.net/searchads/link/click%3Flid%3D58700009116009347%26ds_a_cid%3D272908699%26ds_a_caid%3D24145227570%26ds_a_agid%3D%26ds_a_fiid%3D%26ds_a_lid%3D%26ds_a_extid%3D%26%26ds_e_adid%3D%26ds_e_matchtype%3D%26ds_e_device%3Dc%26ds_e_network%3Dx%26%26ds_url_v%3D2%26ds_dest_url%3Dhttps://one.google.com/ai-student%3Fplans%3D1%252C2%26utm_source%3Dgemini%26utm_medium%3Dpaid_media%26utm_campaign%3Dslap_pmax_dr-pmax%26gclsrc%3Daw.ds%26gad_source%3D5%26gad_campaignid%3D24151646606
                  - generic [ref=f3e19] [cursor=pointer]
                  - button [ref=f3e24] [cursor=pointer]
                  - iframe
          - generic [ref=e83]:
            - generic [ref=e84]:
              - link "SQA Shop Practice e-commerce store · no real orders" [ref=e85]:
                - /url: "#/"
                - generic [ref=e86]: SQA Shop
                - generic [ref=e87]: Practice e-commerce store · no real orders
              - search [ref=e88]:
                - generic [ref=e89]: Search products
                - searchbox "Search products" [ref=e90]
                - button "Search" [ref=e91] [cursor=pointer]
              - generic [ref=e92]:
                - button "Hi, Test" [ref=e94] [cursor=pointer]
                - link "Saved for later" [ref=e98] [cursor=pointer]:
                  - /url: "#/saved"
                  - generic [aria-hidden] [ref=e99]: ♥
                  - generic [ref=e100]: Saved
                  - generic [ref=e101]: "0"
                - link "Cart" [ref=e102] [cursor=pointer]:
                  - /url: "#/cart"
                  - generic [ref=e106]: "0"
            - navigation "Categories" [ref=e107]:
              - link "All products" [ref=e108]:
                - /url: "#/"
              - link "Clothing" [ref=e109]:
                - /url: "#/c/clothing"
              - link "Electronics" [ref=e110]:
                - /url: "#/c/electronics"
              - link "Digital products" [ref=e111]:
                - /url: "#/c/digital"
              - link "Today's deals" [ref=e112]:
                - /url: "#/deals"
            - main [active] [ref=e113]:
              - generic [ref=e114]:
                - generic [ref=e115]:
                  - generic [aria-hidden] [ref=e116]: ✓
                  - heading "Order placed successfully!" [level=2] [ref=e117]
                  - paragraph [ref=e118]: Thank you. A confirmation has been "sent" to test.user@example.com.
                  - generic [ref=e119]: Order ID
                  - generic [ref=e120]: OD20261128623355
                  - paragraph [ref=e121]: Paid · confirmed · placed on 28/11/2026, 23:04:19
                  - paragraph [ref=e122]: Arriving by Thu, 3 Dec 2026
                - table [ref=e123]:
                  - rowgroup [ref=e124]:
                    - row [ref=e125]:
                      - columnheader "Item" [ref=e126]
                      - columnheader "Qty" [ref=e127]
                      - columnheader "Amount" [ref=e128]
                  - rowgroup [ref=e129]:
                    - row [ref=e130]:
                      - cell "⌚ Kids Smartwatch Black" [ref=e131]:
                        - img "⌚" [ref=e132]
                        - text: Kids Smartwatch
                        - generic [ref=e133]: Black
                      - cell "1" [ref=e134]
                      - cell "₹23,299" [ref=e135]
                - generic [ref=e136]:
                  - generic [ref=e137]:
                    - text: Shipping to
                    - paragraph [ref=e138]: Test User221B, Practice Street, Near Demo ParkPune, Maharashtra 411001
                  - generic [ref=e139]:
                    - text: Payment
                    - paragraph [ref=e140]: UPI · success@upi
                  - generic [ref=e141]:
                    - text: Total paid
                    - paragraph [ref=e142]: ₹23,299
                - generic [ref=e143]:
                  - button "Print invoice" [ref=e144] [cursor=pointer]
                  - link "Continue shopping" [ref=e145] [cursor=pointer]:
                    - /url: "#/"
  - contentinfo "Site" [ref=e147]:
    - generic [ref=e148]:
      - complementary [ref=e150]:
        - paragraph [ref=e151]:
          - link "About Us" [ref=e152]:
            - /url: https://sqatools.in/about-us/
          - text: ·
          - link "Contact Us" [ref=e153]:
            - /url: https://sqatools.in/contact-us/
          - text: ·
          - link "Privacy Policy" [ref=e154]:
            - /url: https://sqatools.in/privacy-policy/
          - text: ·
          - link "DMCA" [ref=e155]:
            - /url: https://sqatools.in/dmca/
      - generic [ref=e156]: © 2026 SQA Tools
  - button "Scroll back to top" [ref=e157]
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
  17 |        test("Verify the order success message and product name in order page{tag=@smoke}",async({Pmanager})=>{
  18 | 
  19 |          // Organize test in Allure
  20 |     // await allure.parentSuite('Dummy Shopping Website');
  21 |     // await allure.suite('Order Management');
  22 |     // await allure.subSuite('Order Success');
  23 | 
  24 |     // await allure.epic('E-Commerce Application');
  25 |     // await allure.feature('Order Management');
  26 |     // await allure.story('Order Success Validation');
  27 |     // await allure.severity('critical');
  28 |     // await allure.owner('QA Team');
  29 | 
  30 |         await test.step("Add product in products page and navigate to cart",async()=>{ 
  31 |             await Pmanager.inventorypage.additem(Data.Products.item)
  32 |             const actualProductName = await Pmanager.inventorypage.itemMessage();
  33 |             expect(actualProductName).toContain(Data.Products.item)
  34 |             await Pmanager.inventorypage.goToCartPage();
  35 | 
  36 |         })
  37 | 
  38 |         await test.step("Verify the shooping cart has same item and Proceed to checkout",async()=>{
  39 |             const ActualProduct= await Pmanager.cartpage.itemstatus(Data.Products.item);
  40 |             expect(ActualProduct).toEqual(Data.Products.item)
  41 |             await Pmanager.cartpage.proceedToCheckout();
  42 |                     })
  43 | 
  44 |      await test.step("Enter the checkout details and continue to delivery",async()=>{
  45 |             await Pmanager.checkoutpage.continueToDelivery()
  46 |             await Pmanager.checkoutpage.continueToPayment();
  47 |             await Pmanager.checkoutpage.selectandEnterUpi(Data.Products.upiId)
  48 |             await Pmanager.checkoutpage.reviewOrder();
  49 |             await Pmanager.checkoutpage.checkTermsCheckbox();
  50 |             await Pmanager.checkoutpage.placeOrder();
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