---
# Copied 1:1 from https://daeyoungkim.info/Insa-Conversation-assistant-app on 2026-12-24. Words not edited.
# The website reads this file. Save it, and /work/insa updates.
# The title comes from portfolio-site/src/data/caseStudies.ts.
# The project goal (drawing and words) is not on the old site. Added on 2026-12-29 (Dae).
label: "Case Study | UX/Product Design | Mobile App"
facts:
  - name: "Project goal"
    drawing: talk
    value: |-
      Helping families have more meaningful conversations
      Building a 0-to-1 application from concept to launch
  - name: "Project time"
    value: "2021"
  - name: "Organization"
    value: "29 Labs"
  - name: "Role"
    value: "Cofounder & Product Design Lead"
cover: "./images/01-thumb.png"
---

## Overview

<div class="columns" style="--cols: repeat(2, 1fr)">
<div>

### Context

I have brought the product from its very early concept stage to its market launch. In the process, I have facilitated user studies, created prototypes, set design systems, delivered design justifications, and closely collaborated with the development team throughout the ongoing iterative process of designing the product.

</div>
<div>

### Key Responsibilities

As the co-founder of the organization and lead designer, I led the design and strategy effort of the product.

- Identified **problem & opportunity space.**
- Set UX and business requirements.
- Created **UI/UX prototypes and iterations**
- Design & conduct **research and testing** sessions
- Collaborate with developers to bring mockups to life.

</div>
</div>

### Insa App Introduction

![Insa banner: A mobile app to make staying connected effortless](images/02-open2.png)

<div class="columns" style="--cols: repeat(2, 1fr)">
<div>

### What is the Insa app?

(Note: The word *“Insa”* is a Korean word for greeting. )  
**Insa** is a communication app designed to bring back human communication.

The app augments the interpersonal communication methods for those who are suffering from the lack/fear of human communication and help them **be heard & stay connected with their loved ones.**

</div>
<div>

### What does it do?

Insa provides:

1. **Fun conversation starters** with which users can easily start expressing themselves.
2. **Quick and easy method of mood sharing** with which users can share as little as 10 seconds a day to share how they are.

</div>
</div>

## Opportunity Space

### Modern loneliness

**Technology has made us connected more than ever, but we are alone more than ever.**

<div class="columns" style="--cols: repeat(3, 1fr)">
<div>

### 1.

- 41% of the **Global population**
- 61% of the **American adults**
- 79% of the **Global Gen Z population**

Feel lonely despite being more connected than ever in history due to social media like Tiktok, Instagram, etc.

</div>
<div>

### 2.

The increased screen time and amount of social media-based connections widened the reach of individual’s connections but decreased the amount & depth of real human interaction.

</div>
<div>

### 3.

Decreased real human interaction significantly increases the risk of psychological problems such as:

- Low emotional stability
- Depression
- General anxiety

</div>
</div>

## User Insights

### What are the problems with their current method of everyday conversations?

Insa team and I collected 500 surveys responses and conducted 9 interviews to find out what our potential user’s daily conversations with their close ones look like, and pinpoint their pain point.

I realized that many were feeling obligated to keep close contact with people close to them while they were **stressed by lack of time in their daily schedule and personality difference**.

![Survey questions about sharing emotions with other people](images/03-Frame-384.png)

## Challenge

### User Problems

- Users have trouble coming up with a topic to talk about.
- Not all conversations with family and friends are enjoyable.
- Not-so-enjoyable conversation topics are often repetitive, making users want to avoid communications.
- Users feel emotionally burdened at the obligatory small talks.

<div class="columns" style="--cols: repeat(2, 1fr)">
<div>

> “I don’t know what to talk about with my family.”
>
> \- Peter C. (46. MA) -

</div>
<div>

> “We always talk about the same thing over and over again.”
>
> \- Valerie H. (26. NJ) -

</div>
</div>

### Solution

<div class="columns" style="--cols: repeat(2, 1fr)">
<div>

**Adding family & friend time into daily routines**

- Expand the user’s communication routine
- Simplify the communication between close individuals

</div>
<div class="center">

*“How might we change screen time to family & friend time?”*

</div>
</div>

## Design Process

### Guiding Questions

1. **How can we make daily conversations less repetitive and more interesting?**
2. **How can we help users feel understood and safe to express their thoughts and emotion?**

### Concepts

**Daily Shares (Video messaging with guided topics)**

Conversation topics are delivered to the users every day to bring more fun and insightful conversation between users and their connections. Giving users a specific topic to talk about helps them more clearly articulate themselves feel easier about sharing about themselves.

**Daily Check-in (Mood posting)**

Users can easily share their moods during their day through a very simple interaction of choosing a degree of their happiness and sharing with others. Simplifying the mood-sharing process removes unrelated small talk between users, and allows each user to pay more attention to how their connections are feeling.

### Concept Testing

**What do the solutions bring to the users, and what are their reactions?**

We conducted 2 weeks-long concept testings and conducted focus group interviews from different cultures and countries to find out how we can enhance their communication method.

From the study and the interviews, we found out that many participants showed positive reactions when family conversations were based on small specific topics.

![Concept testing setup, sample topics, and two video messages from the test](images/04-Insa-48.png)

### User flow

<div class="columns" style="--cols: 4fr 8fr">
<div>

In solidifying the concept, I started by creating a user flow. I was able to sketch out the concept into a more tangible model where we could start seeing the structure of the app.  
Here, I focused on

- Understanding users’ thought process
- Creating the simplest way to reach the user goals
- Roughly Identify the interactions within the app

</div>
<div>

![User flow diagram of the Insa app](images/05-Group-1018.png)

</div>
</div>

### Architecture

![Site map of the Insa app](images/06-Insa-62.png)

### Feature list

![Feature list for Daily Shares, as-is version](images/07-feature-list1.png)
![Feature list for Daily Shares, to-be version](images/08-featurelist-2.png)

Based on the user flow, I started listing out every detail of each feature. The list included the dynamics within the app regarding what data should be collected from the users, and what contents should be delivered to the users.

To better follow up with each version update, I have separated each item into “As-is” (current version) and “To-be” (next version).

### Sketches

**Low-fi: Check-in**

![Check-in sketches with three options: swipe and select, tap to select, tap to select from a list](images/09-Insa-45.png)

As the Check-In feature provides a degree of happiness from which the users will choose and share, option A was taken because it provided a clear affordance that users can slide or swipe to choose the right emotion they are feeling.

**Low-fi: Daily share**

![Daily share sketches with two options: hold the button, or toggle the button](images/10-Insa-46.png)

As I did not want to burden the users to memorize the topic question while they are recording, it was important to have the topic question be clearly shown on the record screen. Also, so that the users can be aware of the remaining time of their video, I have added a progress indicator that visually show the users how much longer they can record. The original decision was option A but due to factors like screen real-estate, simpler interaction, and clearer indication of time, option A developed into option B.

### Design systems

Bring a more cohesive aesthetic and behaviors throughout the whole in-app ecosystem.  
These patterns and styles were not only a rule for designers but also for developers as a reference document.

<div class="columns" style="--cols: repeat(2, 1fr)">
<div>

![Color styles of the design system](images/11-colours.png)

![Icons, avatars, emoji, switches and buttons of the design system](images/13-Without-auto-layout.png)

![Spacing scale and layout samples](images/15-spacing-samples.png)

</div>
<div>

![Typography styles of the design system](images/12-typography.png)

![Text input and search field states](images/14-input.png)

</div>
</div>

### Understanding UI Framework

<div class="columns" style="--cols: repeat(3, 1fr)">
<div>

Understanding the technical implementation allowed me to keep the balance between making customized elements and basing the design on presets for a faster, more agile implementation.

</div>
<div>

![Code for a pop-up window next to the result on screen](images/16-FrontEnd-Native-base.png)

</div>
<div>

![Two pop-up windows: a skip limit question and an exit warning](images/17-FrontEnd-modal.png)

</div>
</div>

## High-fi Prototypes & Mockups

### Overall

<div class="columns" style="--cols: 388fr 376fr">
<div>

![Onboarding screens](images/18-Frame-567.png)

</div>
<div>

![Bulletin screens with check-in, daily share and challenges](images/19-Frame-569.png)

</div>
</div>

<div class="columns" style="--cols: 249fr 515fr">
<div>

![Inbox screens with filters and an opened message](images/20-Frame-568.png)

</div>
<div>

![Profile screens](images/21-Frame-570.png)

</div>
</div>

### Feature Highlight 1: Check-in

![Check-in flow, screen by screen](images/22-highfi-Check-In2.png)

### Feature Highlight 2: Daily share

![Daily share flow, screen by screen](images/23-highfi-takeVid2.png)

## Iterative Process

In taking a short video of oneself on a specific topic, the users need to know **what they will talk about** (topic), **how long the video can be** (duration), and **how much time they have left** (time). Through focus group user testing, I realized that improvements were needed.

<div class="columns" style="--cols: repeat(2, 1fr)">
<div>

### Previous version

![Previous version of the record screen](images/24-iteration1.png)

</div>
<div>

### Problems found in the previous version

1. The design of the record button lacked the visual signifier as a ‘video’ record button, and the users were not familiar with the ‘tap and hold’ method of interaction.
2. The previous ‘tap and hold’ interaction of the record button created a user-experience issue of the user's thumb covering the time tracker circle.
3. The topic section was taking too much of the screen real-estate and the users were feeling cramped into a small frame.

</div>
</div>

<div class="columns" style="--cols: repeat(2, 1fr)">
<div>

### Improved version

![Improved version of the record screen, with a counter](images/25-iteration2.png)

</div>
<div>

### Improvements

1. Made the record screen full-screen and added a counter.
2. Changed the color of the record button and its interaction to ‘toggle.’ On the‘ record,’ button changes shape into a rounded square.
3. Changed the display style of the topics into captions with a semi-opaque text background.

</div>
</div>

## Final Design

**Bulletin >> (Check-in / Daily Share) >> Inbox (home)**

![Final check-in and daily share flows, from the bulletin to the inbox](images/26-Insa-highfi3.png)

### Overall

![All final screens in one overview](images/27-Frame-571.png)

## Outro

### Results

***After launch, we kept testing and improving in-app interactions. Weekly active users grew by more than 200%, and churn dropped by 40% over the first 3 months.***

### Checkpoints

<div class="columns" style="--cols: repeat(3, 1fr)">
<div>

***User-centered design***  
*Was the user’s viewpoint included from the beginning of the design process, and did the outcome address / fulfill the user’s needs?*

</div>
<div>

***Intuitive design***  
Does the design speak the users' language? Is each screen give enough affordances and a familiar signifier to easily follow the flow?

</div>
<div>

***Inclusive design***  
Is the product designed to be used by people with visual impairment (color blindness), and those without tech-savviness?

</div>
</div>
