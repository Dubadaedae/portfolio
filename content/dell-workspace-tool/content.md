---
# Copied 1:1 from https://daeyoungkim.info/Single-Source-of-Truth-Workspace-Tool-in-Dell-Technologies on 2026-12-24. Spelling fixed on 2026-12-29, other words not edited.
# The website reads this file. Save it, and /work/dell-workspace-tool updates.
# The title comes from portfolio-site/src/data/caseStudies.ts.
# The drawing and the first line of the project goal are not on the old site. Added on 2026-12-29 (Dae).
intro: "Productivity tool to optimize the workspace experience within Global engineering organization."
facts:
  - name: "Project Goal"
    drawing: apps
    value: |-
      20+ scattered workstations into 1 holistic platform
      Lift and shift + redesign of functions
      Soft conversion of early adopters
  - name: "Team"
    value: |-
      12 Cross-functionals + 1 Designer
      (9 Developers, 2 BAs, 1 PM)
  - name: "Timeline"
    value: |-
      3 Months duration
      Launch in late 2022
cover: "./images/01-thumbnail.png"
---

## Overview

In the company-wide **digital workspace modernization effort**, I led the design effort of a new, holistic workspace home that replaces legacy applications and provides centralized process and easy access to information in different services.

I defined the product and experience through research and advocated user-centric approach to the product. During the process, I initiated practice of user and process documentation and created application’s structure and behavior which increase workspace efficiency by 43%.

## Users

Clear understanding of users’ perspective was the first requirement of design solutioning.

### Our users are more than their “tasks”

I noticed discrepancies between the business northstar and the actual user needs: the product team’s understanding on the users were mainly based on their in-app task, with no focus on their behavior, attitude, and context. Eager to establish clear and shared understanding of the end users, I created end-user persona based on each types of engineer.

<div class="slides" aria-label="Personas">
<div>

![Persona: Chris Padilla, WIP Lead, with goals, pain points, behaviors, responsibilities and tools](images/02-CSE-Persona-WIPL.png)

</div>
<div>

![Persona: Penny Heim, Development Engineer, with goals, pain points, behaviors, responsibilities and tools](images/03-CSE-Persona-Dev-eng.png)

</div>
<div>

![Persona: Noël Judith, Audit Engineer, with goals, pain points, behaviors, responsibilities and tools](images/04-CSE-Persona-Audit-eng.png)

</div>
<div>

![Persona: Danielle Wren, Online First Article Engineer, with goals, pain points, behaviors, responsibilities and tools](images/05-CSE-Persona-OFA-Eng.png)

</div>
<div>

![Persona: Hilary Carson, Image Validation Engineer, with goals, pain points, behaviors, responsibilities and tools](images/06-CSE-Persona-Img-Val-Eng.png)

</div>
<div>

![Persona: Mitchell Meus, Connected Configuration Engineer, with goals, pain points, behaviors, responsibilities and tools](images/07-CSE-Persona-Connected-Config-eng.png)

</div>
</div>

### User working in a production line

Engineers of different roles collaborated in complex engineering order fulfillment process by passing work from one station to the next until the product is ready to be mass-produced.

<div class="sized" style="--w: 85%">

![Prototyping step of an engineering order, passed from WIP Lead to Development Engineer, Auditor and OFA Engineer](images/08-Conveyor-belt.png)

</div>

## Discovery

I practiced mixed research methodology to understand user’s process, behaviors, and attitudes. The research included, but was not limited to, multiple 1:1 user interviews, user shadowing, focus group studies, and contextual inquiries.

### Siloed digital ecosystem

I shadowed 10 end-users to further understand the user’s detailed processes within the service. By mapping out the service blueprint, I was able to not only document a process that did not have a clear, holistic documentation of, but also uncover the complexity that lies within the user’s day-to-day jobs to be done.

![Animation: scrolling through the service blueprint, with one column per role](images/09-Service-blueprint.gif)

I discovered **a fatal complication of workflow** in which users were frequently swivel seating between 20+ in-house and third-party applications throughout their day. This excessive swiveling was due to the disconnection between applications followed by siloed practices within the digital ecosystem.

<div class="columns" style="--cols: 7fr 5fr">
<div>

![Collage of screens from many different applications](images/10-Different-apps.png)

</div>
<div>

![Quote from Ethan C., Development Engineer: I have to go to 10 different places everytime I want to find some information.](images/11-Problem-quote-1.png)

![Quote from John M., WIP Lead: We have to manually update the project in different platforms.](images/12-Problem-quote-2.png)

</div>
</div>

### Foraging for information

In the legacy system, the exhaustive information spread piece-by-piece across different pages were required users to **navigating through many pages and going through long scrollings to forage for information** specific for their tasks at the moment. The excessive traveling between pages and scrolling caused inefficient economy of movement.

<div class="columns" style="--cols: 2fr 4fr 6fr">
<div>

![Long drop-down menu of the legacy tool, from Customer Affinity Mapping to Tech Spec Output](images/13-GPT-menu.png)

</div>
<div>

![Animation: scrolling down a long legacy project form](images/14-gpt-scroll.gif)

</div>
<div>

![Animation: scrolling down a long technical specification page](images/15-techspec-scroll.gif)

</div>
</div>

### Multiple usability issues throughout the service workflow

While the legacy applications were technically feasible, they were not easy to use and learn. I have found many usability issues shared among multiple applications. There were 3 main issues that were greatly affecting the workflow efficiency which were:

<div class="columns" style="--cols: 5fr 7fr">
<div>

**1. Ambiguous terminologies.**  
Many platforms had different ways to address the same object. Inconsistent terminology and overused acronyms disturbed intuitive use of the tools, setting a high learning curve.

</div>
<div>

<div class="sized" style="--w: 56%">

![The same ID labeled Project ID, SI number, SNUM, SI and SI value on different platforms](images/16-Group-230.png)

</div>

- ***Solution ID =*** *Solution #, Solution Number, SNUM, SI, Solution ID, Project ID Project Number, PN #*
- ***Development Engineer =*** *PE, Project Engineer, Development Engineer*

</div>
</div>

<div class="columns" style="--cols: 5fr 7fr">
<div>

**2. Hard-to-use and incomplete navigation.**  
Cluttered in-app navigations left users disoriented while the links often did not function properly which confused users.

</div>
<div>

![Legacy project page with a long, open Go To Section menu that covers the page](images/17-GPT-Nav.png)

</div>
</div>

<div class="columns" style="--cols: 5fr 7fr">
<div>

**3. Inconsistent design element.**  
The tools were created prior to [Dell Design System](https://www.delldesignsystem.com/) and were never updated. The inconsistent UI led to unstandardized communication methods in colors, icons, and interaction patterns.

</div>
<div>

![Legacy home page with many text links](images/18-Group-215.png)
![Legacy monitor table with rows in green, yellow, gray and red](images/19-CS-Engineering-monitor.png)
![Build request form with red and yellow fields](images/20-build-request.png)
![Legacy report table with blue headers and red and green cells](images/21-Group-207.png)
![Legacy project details page with a dark side menu](images/22-Group-213.png)
![Order entry instructions page with a table of parts](images/23-Group-216.png)

</div>
</div>

<h2 class="center">Challenge: How can we simplify the service line work experience?</h2>

<p class="center">(In both macroscopic structure and microscopic interaction perspective)</p>

### Digital ecosystem: A Single Source Of Truth workspace home

Critical information and functions being spread across many locations required users to swivel seat excessively. A single workspace home where data aggregates and is distributed was needed to create a more centralized, consolidated servicing experience for internal users.

<div class="sized" style="--w: 85%">

![Diagram: seven information sources connect to one Configuration Services Engineering home for engineer users](images/24-SSOT.png)

</div>

### Practice: Providing what is necessary to those who needs it

Individual users required different sets of information and functions based on their roles. In the legacy process, users had to spend time foraging for the materials they need. I hypothesized that providing personalized materials to the users will reduce unnecessary use of time. I have put users in 8 groups based on their roles and divided project into multiple tasks providing focused view.

<div class="sized" style="--w: 85%">

![Diagram: after login, each of four user groups gets its own task list, task types and actions](images/25-Providing-what-is-necessary-to-those-who-needs-it.png)

</div>

To provide the personalized materials based on each user roles, I had to understand how the users’ minds categorize each pieces of information and which pieces of information are critical per different task types.

<div class="sized" style="--w: 85%">

![Card sorting result: cards grouped into basic info, primary details, supporting details and task documentation](images/26-cardsorting.png)

</div>

We made decisions to:

1. Have both project and type-specific task details always and easily accessible by users,
2. Group information in modules for clear and easy access (& reusable in dev perspective),
3. Grant “edit” authority to each users based on their roles.

### Interaction: Improving usability

**Standardized Communication**  
The visual and descriptive communication were not standardized across platforms. I redefined colors, iconography, and terminology based on user consensus.

<div class="columns">
<div class="center">

Before  
Mixed terminology per platform

<div class="sized" style="--w: 67%">

![The same ID labeled Project ID, SI number, SNUM, SI and SI value on different platforms](images/16-Group-230.png)

</div>

</div>
<div class="center">

**After**  
Standardized terminology

<div class="sized" style="--w: 58%">

![New design that uses the one term SI in the menu, the input field and the table](images/27-Group-235.png)

</div>

</div>
</div>

<div class="columns">
<div class="center">

Unexplained, inappropriate icon uses

<div class="sized" style="--w: 63%">

![Three legacy icons with number badges: information, warning and stop](images/28-Group-234.png)

</div>

</div>
<div class="center">

Status Icons and colors redefined

<div class="sized" style="--w: 63%">

![New status labels with icons: On Schedule, Near Due Date and Delayed](images/29-Group-233.png)

</div>

</div>
</div>

<div class="columns">
<div class="center">

Unstandardized colors

<div class="sized" style="--w: 58%">

![Legacy tables where pass is both yellow and green, and time left is red or green](images/30-Group-236.png)

</div>

</div>
<div class="center">

Colors standardized

<div class="sized" style="--w: 70%">

![New pie chart with three status colors: green for On Schedule, yellow for Near Due Date, red for Delayed](images/31-image-103.png)

</div>

</div>
</div>

**Navigation**  
It was difficult to find desired items in the legacy portal application’s navigation as the list was long, unstructured, and required a lot of scrolling. I have reorganized the navigation items into a more intuitive format that supports the new structure. This change in particular reduced time of navigation to 40%.

<div class="columns" style="--cols: 5fr 7fr">
<div class="center">

**Before**  
Cluttered without grouping or pattern

<div class="sized" style="--w: 90%">

![Legacy navigation: many text links in three columns](images/32-Group-219.png)

</div>

</div>
<div class="center">

**After**  
Grouping based on relativity

![Animation: opening the grouped menus of the new navigation](images/33-CSEmenu.gif)

</div>
</div>

<div class="columns" style="--cols: 5fr 7fr">
<div class="center">

Long list in alphabetical order

<div class="sized" style="--w: 51%">

![Long legacy menu in alphabetical order](images/34-Frame-12906.png)

</div>

</div>
<div class="center">

Consolidated structure by establishing hierarchy

![Animation: opening the levels of the new menu](images/35-CSEmenu-structure.gif)

</div>
</div>

**Structure**  
The legacy applications necessitated a lot of vertical scrolling and deep-diving into the rabbit hole. I decided to redistribute and break down features to minimize users going down the rabbit hole.

![Structure of the new tool: home, task and project pages, features, reports and related apps](images/36-Structure.png)

<div class="columns small tight" style="--cols: repeat(6, 1fr)">
<div>

![Legend: a white box is an internal page, with its level in the corner](images/37-structure-legend-1.png)

</div>
<div>

![Legend: a light blue box is an external link](images/38-structure-legend-2.png)

</div>
</div>

## Design iterations

The design focus of this tool was consolidated delivery of information and adequate support for user’s potential actions. Immediate testing for the information and interactions was important, especially for the users who were dependent on the critical information and process.

### Quick proof of concept

![Concept test screens with realistic data: project information and change details](images/39-poc.png)

The research on which piece of information is needed for whom, during which task type also defined what actions user needs to make with those information. I worked very closely with SMEs and end users to define and test out the adaptability of the new design. The way in which we achieved this was by quick concept testing with realistic and therefore relatable data as an example as shown above.

### To-do list summarized and consolidated for faster and more thorough understanding

<div class="columns" style="--cols: 7fr 5fr">
<div>

![My Tasks, version 1: one simple list](images/40-My-Tasks-iteration-1.png)

</div>
<div>

1. I first designed a minimal dashboard that works as a simple list which presents user’s jobs-to-be-done.

</div>
</div>

<div class="columns" style="--cols: 7fr 5fr">
<div>

![My Tasks, version 2: separate lists by task type](images/41-My-Tasks-iteration-2.png)

</div>
<div>

2. I found that the to-do list which contains all task requires users has to search for an item and creates complication on the user’s end. I decided to redistribute the items by task types.

</div>
</div>

<div class="columns" style="--cols: 7fr 5fr">
<div>

![My Tasks, version 3: a work summary above the lists](images/42-My-Tasks-iteration-3.png)

</div>
<div>

3. Having multiple lists of work items came with drawbacks of longer scrolls which made it harder to gain a holistic sense of user’s tasks. I added a summary section which provides overview and notifies users of work items that requires attention.

</div>
</div>

### Clearly sectioned details for better mental model

<div class="columns" style="--cols: 7fr 5fr">
<div>

![Task Details, version 1: all information on one plain page](images/43-Task-Details-iteration-1.png)

</div>
<div>

1. The *Task Details* pages were first designed with focus on curating the necessary information to the users without other distractions.

</div>
</div>

<div class="columns" style="--cols: 7fr 5fr">
<div>

![Task Details, version 2: information in clearly separated sections](images/44-Task-Details-iteration-2.png)

</div>
<div>

2. While the right information was delivered concisely, the unclear indication of regions was stopping users from creating concrete mental model. I made the distinction between the regions more clear. The style change helped users identify and locate the information they need easier.

</div>
</div>

## Final designs

### Dynamic information based on user needs

![Animation: opening different task types from My Tasks](images/45-Final-openingdifferenttasks-ezgif.com-video-to-gif-converter.gif)

### Interactions close ups

<p class="center"><strong>Overview section and dashboard navigation</strong></p>

![Animation: moving through My Tasks with the overview section](images/46-Final-Movinginmytask-ezgif.com-crop.gif)

<p class="center"><strong>Quick shortlisting</strong></p>

![Animation: shortlisting tasks by status in the work summary](images/47-Final-Mytaskquickshortlistinginteraction-ezgif.com-crop.gif)

## Key Improvements

<div class="columns">
<div class="center">

## 67%

### Reduced swivel seating in the entire workflow

</div>
<div class="center">

## 43%

### Reduced average time of users gathering information

</div>
</div>

## Learning

**Starting a practice of user and process documentation**  
I shared clear understanding of the users and their process with other stakeholders.  
Creating a detailed service blueprint was a challenge but brought shared clear understanding of users and their process. The team started to invest more time on getting that clear vision first along with design inputs, rather than jumping straight on to the problem.

**Internal design shares**  
I initiated internal design shares with designers from other projects to prevent a galapagos-like situation where the in-app experiences were siloed. I have initiated service level discussions to create a more cohesive ecosystem of digital products.
