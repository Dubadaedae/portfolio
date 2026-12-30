---
# Copied 1:1 from https://daeyoungkim.info/Search-experience-in-manufacturing-labs-at-Dell-tech on 2026-12-24. Spelling fixed on 2026-12-29, other words not edited.
# The website reads this file. Save it, and /work/dell-search-experience updates.
# The title comes from portfolio-site/src/data/caseStudies.ts.
# The drawing and the first line of the project goal are not on the old site. Added on 2026-12-29 (Dae).
intro: "A User-centric Search experience which brought user trust and eventually built a design-centralized culture in the product team."
facts:
  - name: "Project Goal"
    drawing: clues
    value: |-
      Scattered information into one organized view
      Make intuitive information calling method
  - name: "Team"
    value: |-
      4 Cross-functionals + 1 Designer
      (2 Developers, 1 BAs, 1 PM)
  - name: "Timeline"
    value: |-
      3 Months duration
cover: "./images/01-Frame-12819.png"
---

## Overview

During Dell’s digital workspace modernization effort, I reformed the system-user communication structure to create a more intuitive interaction and eventually increase the user satisfaction.

I led the research, designed a new communication method, and promoted an experience-oriented approach, boosting user satisfaction by 114% and building trust in the product team.

### Moving towards holistic User Experience

The product team initially prioritized user task-oriented requirements. I aimed to enhance the product’s vision by emphasizing a user’s holistic and convenient experience across the application.

<div class="sized" style="--w: 85%">

![Scale from Functional (can the users use this) to Pleasurable (will users feel content), with the marker at Pleasurable](images/02-Problem-summary-4.png)

</div>

Search experience played a big role in bringing pleasurable user experience by enabling convenient operation in the application. We enhanced efficiency, trust, and user engagement, speeding up the shift towards a more design-centric culture in our previously development and business-focused team.

<div class="sized" style="--w: 85%">

![Results: 88% of roadblock risk mitigated, more on-time order fulfillment, CSAT increased 114% from 44 to 94 points, increase in credibility and active feedback](images/03-Output-summary.png)

</div>

## Users

### Core users are at the forefront of engineering operation, requiring fast and light access to information.

<div class="columns small" style="--cols: 2fr 6fr 4fr">
<div>

![Portrait of Penny](images/04-penny-profile.png)

</div>
<div>

### Penny

An ***Engineer*** at the forefront of Dell’s complex engineering order fulfillment process: building & testing computers to be produced.

</div>
<div>

> “I deliver custom solutions that are true to order, in a timely manner.”

</div>
</div>

<div class="columns small" style="--cols: 2fr 6fr 4fr">
<div>

![Portrait of Chris](images/05-chris-profile.png)

</div>
<div>

### Chris

A ***WIP Lead*** (Work In Progress Lead) ensuring quality and timely delivery of projects by assisting the engineering team as a regional manager.

</div>
<div>

> “I ensure on-time delivery by providing necessary support for my team. ”

</div>
</div>

### Learning the ins and outs

I have started the initial learning process by defining problem and opportunity spaces.  
**User Shadowing & Interviews:** Understanding the process and attitudes to the minute details  
**Data Collection:** Quantitative measures to further define problems

![User shadowing call: an engineer shares a screen with several overlapping windows](images/06-image-157.png)
![User shadowing call: an engineer shares a legacy project timeline](images/07-Group-170.png)

### Problem Space: Users under system constraints

<div class="columns" style="--cols: 4fr 8fr">
<div>

In the legacy platform, the users were **forced to fit themselves to the constraining method** of the system, not the system supporting and assisting the users.

</div>
<div>

<div class="sized left" style="--w: 63%">

![Quote from Ethan C., Development Engineer: I have come across situations where I wanted to look up the customer name or who worked on a particular project that I don’t necessarily remember the SI. But in those cases I had to go through a lot of processes just find that number.](images/08-User-quotes-problem-ethan.png)

</div>

</div>
</div>

<div class="columns" style="--cols: 4fr 8fr">
<div>

**Rigid system interactions** limited the engineers’ capabilities.

- Non-human readable ID is hard to remember *(especially when 40 to 60 cases a day)*
- Users had to undergo many swivel seating just to copy & paste the ID
- Users often resorted to long, manual communication

</div>
<div>

![Legacy project page with the Project ID field highlighted](images/09-Problem-summary-1.png)

</div>
</div>

<div class="columns" style="--cols: 4fr 8fr">
<div>

**Pinpoint-loading** approach limited the engineers’ autonomous actions.

- Returning single item detail at a time prevented holistic comparative view
- Users were prone to errors and unnecessary repetitions

</div>
<div>

![Legacy project page that shows the details of only one project](images/10-Problem-summary-3.png)

</div>
</div>

### Problem space: Being “Used to it”

<h3 class="center">15+ years of inefficiency.</h3>

During user shadowing to understand the users’ workflow, I found multiple cases of inefficiency due to the complex process of accessing critical information. However, as the organization has been using the legacy platform for 15+ years, **users and the stakeholders did not question this experience and considered it as a “natural process.”**

### Opportunity space: The satellite knowledge

<div class="columns">
<div>

**Users remembered satellite knowledge better** than Non-human readable ID number.

The solution focused on fully utilizing information users can familiarize themselves better.

</div>
<div>

![Diagram: the project identification number connects to PM name, time frame, parts used, client account and engineer name](images/11-satellite-knowledge.png)

</div>
</div>

## Challenge

### User Problems

<div class="columns small">
<div>

<div class="center">

![Icon: six number signs](images/12-Group-168.png)

**Rigid in-app interaction**

</div>

Struggle to recall non-human readable 6-digit ID numbers.

</div>
<div>

<div class="center">

![Icon: an arrow that points at one dot](images/13-Group-166.png)

**Pinhole Visibility**

</div>

Visibility on single item at a time leading to lack of holistic understanding

</div>
<div>

<div class="center">

![Icon: two arrows in a loop](images/14-Group-167.png)

**Repetitive Loading**

</div>

Lack of accuracy resulting to going back and forth

</div>
</div>

### Solution

<h3 class="center">Empowering users by bringing their agency and autonomy into their workflow.</h3>

<p class="center">By bringing...</p>

<div class="columns small">
<div>

<div class="center">

![Icon: an eye](images/15-Group-17.png)

**Human Focused Operation**

</div>

Diversify human-system communication channel to have system operate based on human behavior.

</div>
<div>

<div class="center">

![Icon: a document with a magnifying glass](images/16-Group-21.png)

**Searching, Not Loading**

</div>

High-level view of items which enables users to compare, decide, and view further details.

</div>
<div>

<div class="center">

![Icon: connected circles](images/17-Group-18.png)

**Flexible Access**

</div>

Pathway where users can navigate to various items flexibly based on their needs.

</div>
</div>

## Design Process

### Simplifying the User Actions

When users are searching for information, their actions can be broken down into 3 phases.  
These 3 user actions became the bone structure of the feature.

<div class="sized" style="--w: 85%">

![Three phases of a search: execution, review and following action](images/18-User-Action.png)

</div>

### Consolidating the Process

**The new process increases “economy of movement” of the users.**

The legacy application’s information loading approach was unnecessarily rigid, repetitive, and unclear. The new design solved above inefficiency issue by providing a more forgiving methods of execution and error recovery.

![User flow before and after: the new search flow has fewer steps](images/19-Userflow-overall.png)

<div class="columns" style="--cols: repeat(3, 1fr)">
<div>

### 1.

Keyword based, more flexible “Searching” action.

![User flow of searching, before and after: keyword search replaces the steps to find an ID number](images/20-Userflow-searching.png)

</div>
<div>

### 2.

Providing high-level view and consolidating error recovery process.

![User flow of starting again, before and after: users return to the results, not to the start](images/21-Userflow-redoing.png)

</div>
<div>

### 3.

Adding reviewing and filtering process to increase accuracy of searching.

![User flow of checking results, before and after: users review and filter the results first](images/22-Userflow-accuracy.png)

</div>
</div>

### Competitor Research

![Search features compared across five tools: Monday, Jira, ADO, Dashworks and BOLT](images/23-Frame-12820.png)

### Wireframes

Priority interaction methods throughout the 3 key user actions were drafted after evaluating the low-fi variants based on possibility vs. plausibility and user adoption strategy.

![Wireframes of the three phases: execution, review result and following action](images/24-key-wireframes.png)

<div class="columns" style="--cols: repeat(2, 1fr)">
<div>

**Low-fi: User making a search**

- Variants included: Feature initiation, Keyword only, Category & Keyword.
- Decided to use Category & Keyword method based on usability, focused and faster processing.

</div>
<div>

![Wireframes of three search methods in three states, with keyword and search category chosen](images/25-Lowfi-Searching.png)

</div>
</div>

<div class="columns" style="--cols: repeat(2, 1fr)">
<div>

**Low-fi: Viewing searched results**

- Variants included: Summarized description based display, and Table view.
- Table view option matched with user’s behavioral pattern, and more fitting for providing the comparative view.

</div>
<div>

![Wireframes of two result displays and two filter methods, with the table and filter drawer chosen](images/26-Lowfi-Viewing-result.png)

</div>
</div>

### 4 Key Features

**System supporting the users’ methods, not the other way around .**

Search by categories follows the users’ mental model of how they understand each project.

<div class="sized left" style="--w: 85%">

![Search category menu, with projects and tasks as two groups](images/27-Frame-12797.png)

</div>

**Keyword suggestion relieves user’s cognitive burden.**

Upon typing, users are provided with historical and contextual suggestions.

<div class="sized left" style="--w: 85%">

![Search field with past searches and suggestions after three typed letters](images/28-Frame-12799.png)

</div>

**High-level comparative view gives holistic visibility.**

Comparative view on results allow engineers at the workfront to freely access information without depending on manual communication or swivel seating.

The search result provides:

- high-level comparative view on different work items
- Direct access to different types of information based on topics
- Visual cues highlighting correlations between resulted item and searched keyword.

![Search results in a table with status labels](images/29-Highfi-5.png)

**Filters matching users mental model.**

Through filtering, users can quickly create a shortlist of items, gaining more accurate relevancy.

![Search results with an open filter panel](images/30-Highfi-6.png)

## Final Design

### Selecting Search Category

![Search page with the category menu open](images/31-Highfi-1.png)

<div class="columns" style="--cols: repeat(3, 1fr)">
<div>

![Search category set to SI](images/32-Catgory-select---1.png)

</div>
<div>

![Search category set to Customer Account](images/33-Catgory-select---2.png)

</div>
<div>

![Search category set to Project Contact](images/34-Catgory-select---3.png)

</div>
<div>

![Search category set to Task ID](images/35-Catgory-select---4.png)

</div>
<div>

![Search category set to Task Owner](images/36-Catgory-select---5.png)

</div>
<div>

![Search category menu open on the My Tasks page](images/37-Catgory-select---0.png)

</div>
</div>

### Inputting Keyword(s) + Suggested search

![Search page with past searches under the search field](images/38-Highfi-2.png)

<div class="columns" style="--cols: repeat(3, 1fr)">
<div>

![Suggestions for an SI number](images/39-Input---1.png)

</div>
<div>

![Suggestions for a customer account](images/40-Input---2.png)

</div>
<div>

![Suggestions for a project contact](images/41-Input---3.png)

</div>
<div>

![Suggestions for a task ID](images/42-Input---4.png)

</div>
<div>

![Suggestions for a task owner](images/43-Input---5.png)

</div>
</div>

### Viewing Results

![Results of a search by task owner](images/44-Result---5.png)

![Results of a search by customer account](images/45-Result---2.png)

### Filtering Returned Items

![Filter panel with all groups closed](images/46-Filter---1.png)
![Results narrowed to one item, with the chosen filters shown above the table](images/47-Final-outcome.png)

<div class="columns" style="--cols: repeat(4, 1fr)">
<div>

![Filter panel with Project Timeline open](images/48-Filter---2.png)

</div>
<div>

![Filter panel with Project State open](images/49-Filter---3.png)

</div>
<div>

![Filter panel with Task Type open](images/50-Filter---4.png)

</div>
<div>

![Filter panel with three chosen filters](images/51-Filter---5.png)

</div>
</div>

## Key Improvements

**Information at the reach of users’ hands brought efficiency and satisfaction.**  
Having an easily-reachable information streamlined the users’ experience, and empowers engineers with a more independent research method.

- **Flexible Process:** The new searching/filtering capabilities ensure engineers can easily find the critical resources they need to complete highly complex projects more accurately and in less time.
- **Efficient Workflow:** The clarity of information in CSE lets users work autonomously, reducing the dependency on manual communication with stakeholders.
- **Intuitive Experience:** CSE’s simplified process is consistent with the user’s mental model of real-world conventions that follow standard best practices.

### User Testing

![Experience of the old and new process in three phases: the new process is rated higher at every step](images/52-AB-result.png)

Despite the new feature being a new concept which users haven’t had a similar experience before, the new design proved to cut down the amount of time and effort, increasing user satisfaction.

<div class="columns">
<div>

![Quote from John M., WIP Lead: It’s a completely new feature for us but it allows me to search more clearly. Before, I had to go outside GPT to run the reports and retrieve some information or insight, but now I can easily get them.](images/53-User-Feedback-2.png)

</div>
<div>

![Quote from Kristopher B., Connected Config. Engineer: It is a night and day difference in how we can go look up information to be able to do an actual search and navigate rather than loading a project and then using the dropdown to reach different points.](images/54-User-Feedback-1.png)

</div>
<div>

![Quote from Ethan C., Development Engineer: I have a lot of useful links in the right places. That I don’t have to go to 10 different places to find some information is an improvement from GPT.](images/55-User-Feedback-3.png)

</div>
</div>

### Success Metrics

<div class="columns">
<div>

**Task Success Rate**

![95% of first time users clearly understood the capability of UI and were able to access information they need](images/56-Task-success-rate.png)

First-time and experienced Users were able to access information they needed successfully with ease.

</div>
<div>

**CSAT score**

![CSAT score: 91 points at the testing stage, 97 points after 1 quarter](images/57-CSAT-score.png)

Users viewed the new experience as mostly “good” or “excellent” with high satisfaction to the overall experience design of the new feature.

</div>
</div>

## Outro

What worked great....

- **Cross-disciplinary strategy discussions:** diverse brainstorming sessions between Designers, Subject Matter Experts, Business team created learning experiences which ensured a well-rounded and strategic approach to problem-solving.
- **Strategic approach to Baby Duck Syndrome:** while the new experience included significant difference from the process users were used to, making the experience intuitive and balancing between new concepts and the old process helped users feel less forced or imposed put the effort to “learn.”

What I would improve....

- **Tracking quantitative data earlier on:** The initial phase of the project was more based on insights from qualitative user research due to technical limitation. I wish I could gather the user’s behavioral insights via quantitative data collecting as well to make a more data-informed design decisions.
