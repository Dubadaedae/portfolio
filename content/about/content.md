---
# The About section on the home page: heading, bio and skills. Save it, and the section updates.
# Copied from https://daeyoungkim.info/About on 2026-12-25. The exact old page is in original.html.
#
# Changed by Dae on 2026-12-25:
# - The heading was "👋️ Hello there, I’m Dae Young Kim!".
# - The skills are a component now. The five old icon images (images/02 to 06) are not used.
#   The heading was "Top 5 Skills at-a-Glance".
# - The photo (images/01) and the note about the illustration are not used. Grammar fixed in the bio.
# - "My process" (was "How I Design") is one of the tiles. The old page More about Dae is in more.md. It is not on the site since 2026-12-26.
# - Two parts since 2026-12-26: Dae as a designer (statement and six tiles), and Dae as a person (photoTiles and infoTiles, at the end).
# - Since 2026-12-29 "My design superpowers" is three big statements (powers). The boxes are only in "Beyond the resume".
# - The article tile was added on 2026-12-26.
#   Tones: Tile.astro.
#   The titles were: What I do now, A continuous learner, Where I’m from, Communicating and collaborating, What I studied.
#   "then Act" and "New York" have a special space that keeps the two words on one line.
# - icon: any name in the solidIcons list in portfolio-site/src/data/icons.ts.
# Resume and LinkedIn links are in portfolio-site/src/data/site.ts.
title: "About"
subtitle: "Beyond the resume"
# The three big statements at the top. tone = the color of the icon.
powers:
  - tone: sapphire
    icon: eye
    # Until 2026-12-28: "Observe, Strategize, then Act". I watch how people really work, map what I see, and share that map with the team. It helps us agree on the real problem before we jump to solutions. Then I take a scaled approach: I prototype a quick option and a full one with AI, so we can choose before engineers build.
    title: "Understand first, then build"
    text: "I watch how people work and map it with the team. Then I take a scaled approach: a quick prototype and a full one, so we can choose before engineers build."
    # Until 2026-12-29 this was its own box.
    # Until 2026-12-28: "Avoiding bias in research", with the text "I wrote about common cognitive biases designers often face, and how I keep them from affecting my work." and the link "Read article".
    # Not shown since 2026-12-29 (Dae):
    # note:
    #   title: "Research"
    #   text: "Journal:"
    #   link:
    #     text: "Avoiding bias in user research"
    #     href: "https://medium.com/ux-planet/avoiding-bias-in-user-research-df1148ff21e9"
  - tone: amethyst
    icon: sparkles
    # Until 2026-12-28: "Designing with AI". I build AI workflows and tools that my team can reuse, like a design starter kit. They help my team create consistent output and save time by reducing unnecessary work, so we can focus on solving the problem. I also run AI workshops for designers.
    # Until 2026-12-29: "AI tools for the team". I build AI workflows the team can reuse, like a design starter kit. I also run AI workshops for designers.
    # Merged with "Design engineering" (Connecting design and engineering.) from the old section "What I do".
    title: "Design engineering & AI tools for the team"
    text: "I lead design and engineering collaboration by building AI workflows the team can reuse, like a design starter kit, and running AI workshops for designers."
  # From the old home section "What I do" (until 2026-12-29). Its text there: "Understanding the audience and telling relatable, memorable stories."
  - tone: emerald
    icon: book
    title: "Stories that stick"
    text: "I catch audience needs and tell stories around those needs, making the design relatable, contextual, and memorable."
  # Not shown: the home page hero already says it.
  # - tone: ink
  #   icon: pencil
  #   title: "Designer at Capital One"
  #   text: "I design tools for financial crime investigators and help my team adopt AI-assisted design at Capital One."
skillsTitle: "My design superpowers"
# One sentence. Put two stars around key words to make them bold: **the words**.
statement: "As a **strategic design partner** to my team, I turn **complex workflows** into intuitive systems through **field research** and an **AI-assisted design process**."
# Not shown now: the four rounded labels that were here before the sentence.
# Complex workflow design (sitemap), Design strategy (compass), Responsible AI-assisted process (sparkles), Field research (user-search)
# Older, also not shown: Cross-team alignment (users)
# Part 2, "Beyond the resume" (subtitle, above. It was "A little about me", "Me outside design", then "Outside work" until 2026-12-29): three info tiles in the left column, two photo tiles in the right one. Everything shows. On a phone, the info tiles come first.
# The first five photos are on the wall (the first one is big; a phone shows three). The gallery shows all of them.
# To change them: add, remove or move a photo. alt describes the photo for screen readers.
photoTiles:
  - tone: amethyst
    title: "Glued to the oven"
    # It was "What I’m cooking". Its text is not shown now: "I enjoy experimenting with and creating new recipes using seasonal ingredients from the market."
    link:
      text: "@cookingdae"
      href: "https://instagram.com/cookingdae"
    photos:
      - src: "./images/09-IMG_6492.png"
        alt: "Poached pears with star anise on a white plate"
      - src: "./images/07-4CE5C371-009C-4577-BA09-431679E2F812.png"
        alt: "Small open sandwiches with smoked salmon and onion, and with mushrooms and herbs"
      - src: "./images/08-IMG_3516.png"
        alt: "Three endive leaves filled with diced vegetables and dill, on a slate board"
      - src: "./images/15-7D2C3EA8-17E2-4F7A-AB3A-838DC4A8098F.png"
        alt: "Seared salmon pieces on creamy spinach and orzo"
      - src: "./images/14-7F651C94-5D6B-45B0-BA1F-15CB4CCFDFA6.png"
        alt: "A pear tart, with one slice on a blue plate"
      - src: "./images/11-IMG_6233.png"
        alt: "Glass noodles with beef, spinach, carrot and red pepper"
      - src: "./images/13-IMG_6431.png"
        alt: "A bowl of creamy orange soup with chili flakes and swirls of cream"
      - src: "./images/16-CC314871-336F-4248-827B-58E7624697B7.png"
        alt: "A slice of quiche with asparagus"
      - src: "./images/17-3964A043-25EB-4FA9-A7EA-841F749E1961.png"
        alt: "Toasts topped with sliced mushrooms and crisp bits"
      - src: "./images/10-IMG_2644.png"
        alt: "Four dishes from above: a vegetable spiral, sliced eggplant, sliced zucchini and a pear tart"
      - src: "./images/18-IMG_3231.png"
        alt: "Twelve small toasts with thin zucchini slices, in two rows on a wooden board"
      - src: "./images/19-IMG_3434.png"
        alt: "An English muffin sandwich with mushrooms and dill, with a city skyline behind it"
      - src: "./images/20-IMG_3922.png"
        alt: "Three toasts with thin zucchini slices on a slate board"
      - src: "./images/21-IMG_5886.png"
        alt: "A bowl of roasted vegetables with yogurt, held up in front of window plants"
      - src: "./images/22-1AA1F724-C8D0-4840-BDD1-47493FB896EF.png"
        alt: "Toasts with smoked salmon, cream cheese, onion and dill"
      - src: "./images/12-IMG_5990.png"
        alt: "A bowl of orange soup with basil, next to toasted bread"
  - tone: lavender
    # Until 2026-12-26 the text was: "I go for a run about 3 to 4 times a week along the Hudson River. I very often get distracted by things like these."
    # Until 2026-12-28: "A runner". I go for a run about 3 to 4 times a week. Favorite spots: Central Park, Hudson River (Jersey side).
    title: "Run, run, run" # It was "Where I’m running", then "A runner".
    text: "I run 3 to 4 times a week, mostly in Central Park and along the Hudson River (Jersey side)."
    photos:
      - src: "./images/23-IMG_6222.jpg"
        alt: "The sun over the Manhattan skyline, seen across the Hudson River"
      - src: "./images/24-IMG_4426.jpg"
        alt: "Pink, red and orange tulips in a community garden"
      - src: "./images/25-IMG_5402.jpg"
        alt: "The moon over the dark river, with a lit-up sculpture on the shore"
infoTiles:
  - tone: citrine
    icon: map-pin
    # Until 2026-12-28: "Seoul to New York". I grew up in Seoul, Korea, and Tyler, Texas. Now, I’m based in the New York and New Jersey area.
    title: "Seoul to New York"
    text: "I grew up in Seoul, Korea, and Tyler, Texas. Now I’m in the New York and New Jersey area."
  - tone: emerald
    icon: world
    # Until 2026-12-28: "Curious across cultures". Adapting to different cultures from an early age made me observant and curious about my surroundings. I question everyday experiences and imagine how they could be improved.
    # Until 2026-12-29: "Living across cultures", in the second part ("Outside work").
    title: "Adaptive and naturally curious"
    text: "Adapting to new cultures early made me observant and curious. I question everyday experiences and imagine how to improve them."
  # Not shown since 2026-12-29 (Dae): Education and Why I design. Take away the "# " to show one again.
  # - tone: amethyst
  #   icon: school
  #   # Until 2026-12-28: "NYU & Parsons". I completed my MFA in Design & Technology at Parsons School of Design and my BFA in Studio Art at NYU.
  #   title: "Education"
  #   # Until 2026-12-29 it was in "My design superpowers", as one line of text.
  #   list:
  #     - "MFA in Design & Technology, Parsons School of Design"
  #     - "BFA in Studio Art, NYU"
  # - tone: emerald
  #   icon: messages
  #   # Until 2026-12-28: "Design, data, and stories". I am passionate about bringing positive change through human-centered design, data-driven work, and storytelling.
  #   title: "Why I design"
  #   text: "To bring positive change through human-centered design, data, and storytelling."
  - tone: paper
    icon: headphones
    title: "Listening and reading"
    links:
      - text: "The Futur with Chris Do"
        href: "https://thefutur.com/podcast"
      # Hidden since 2026-12-28. Remove the # signs to show them again.
      # - text: "Planet Money (NPR)"
      #   href: "https://www.npr.org/podcasts/510289/planet-money"
      # - text: "Design Better"
      #   href: "https://designbetterpodcast.com/"
      - text: "Subliminal, by Leonard Mlodinow"
        href: "https://www.amazon.com/Subliminal-Your-Unconscious-Rules-Behavior/dp/0307472256"
      - text: "When designing, don’t forget the broader context"
        href: "https://uxdesign.cc/your-product-among-other-things-ad3c263a79c7"
---
