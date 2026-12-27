---
title: "SafwanBilal Academy: a calmer way to run an online Quran school"
summary: "An Android app and admin website that bring live classes, timetables, homework and attendance into one place."
order: 1
featured: false
draft: false
link: "https://www.safwanbilal.com/"
linkLabel: "Visit the academy's website"
image: "/images/uploads/safwanbilal-cover.jpg"
imageAlt: "The SafwanBilal Academy logo and name on navy, beside three phones showing the student home, a live class and the Quran"
builtWith: ["Product design", "User flows", "Interface design", "Clickable preview", "Claude AI"]
file: ""
fileLabel: ""
theme: { main: "#1e3767", background: "#fef4e8", tint: "#fae2cc", button: "#a51f23" }
coverScreens:
  - { image: "/images/uploads/safwanbilal-student-02-home.webp", alt: "Student home, with the next class and a red Join class button at the top" }
  - { image: "/images/uploads/safwanbilal-student-14-live-class.webp", alt: "A live class, with video above and the Quran below" }
  - { image: "/images/uploads/safwanbilal-student-06-quran.webp", alt: "The Quran with Tajweed colours, translation and transliteration" }
facts:
  - { title: "Client", text: "SafwanBilal Academy, which teaches Quran and Tajweed online to women and children" }
  - { title: "My work", text: "Product thinking, user flows, interface design, a clickable preview and a working build" }
  - { title: "Products", text: "One Android app for students and ustadhas (teachers), and one admin website" }
  - { title: "Made with", text: "Claude AI, for the design and the code" }
  - { title: "Status", text: "December 2026: the admin website is online and the first Android test version is built" }
sections:
  - type: points
    layout: list
    heading: "The academy heard about missed classes too late"
    text: "A student or an ustadha could be absent, and nobody in charge knew until someone complained. Smaller problems sat behind that one."
    background: plain
    items:
      - { title: "Class times are irregular", text: "Some students have fixed times. Others choose week by week." }
      - { title: "No two classes are the same length", text: "A class can start at any hour and last from 30 minutes to almost 5 hours." }
      - { title: "Hours have to be checked", text: "Each student has a set amount of class time a week, and someone must check that she gets it." }
      - { title: "Homework is a voice recording", text: "It has a deadline, and it needs a place to be sent, heard and marked." }
      - { title: "Moving a class takes two people", text: "They have to agree, and the admin still has to know about it." }
  - type: points
    layout: steps
    heading: "Now a missed class reports itself"
    text: "I built the product around this flow. Nobody has to notice an absence or write it down."
    background: main
    items:
      - { title: "10 minutes before class", text: "Both phones get a reminder." }
      - { title: "Class time", text: "The call shows who has joined, and saves attendance and the time taught." }
      - { title: "15 minutes in", text: "If someone is missing, the admin gets an alert that names her." }
      - { title: "While the class is still on", text: "The admin or the ustadha can ring her phone with one tap." }
    screen:
      image: "/images/uploads/safwanbilal-preview-notifications.webp"
      alt: "Seven sample notifications for students, ustadhas and the admin, such as Your Quran class starts in 10 minutes"
      title: ""
      text: "What each phone receives, from the clickable preview"
  - type: points
    layout: columns
    heading: "Three people, three different needs"
    text: ""
    background: white
    items:
      - { title: "The student, often a child", text: "She needs to know when her class is and join it without getting lost. She gets one large card with her next class, and one red button." }
      - { title: "The ustadha", text: "She needs to teach without extra paperwork. Attendance is marked for her, and the Quran, books and notes are inside the class." }
      - { title: "The admin", text: "She needs to know what went wrong today, early enough to act. Her home page starts with what needs her, before any statistics." }
  - type: points
    layout: columns
    heading: "A calm classroom that keeps its own register"
    text: "That idea sits behind every screen. The person sees the next thing to do, and the system quietly records what happened."
    background: tint
    items:
      - { title: "Next thing first", text: "Home opens on the next class, because that is why most people open the app." }
      - { title: "One red button", text: "Solid red is always the main action. The eye finds it without reading." }
      - { title: "Record, don't ask", text: "Attendance and class time come from the video call, so nobody fills in a register." }
      - { title: "Warn, then let her decide", text: "When classes overlap, the app names the clash and asks. It never blocks her." }
      - { title: "Say it plainly", text: "Buttons use words a person would say, such as \"I can't attend\" and \"Ring her phone\"." }
      - { title: "Respect the setting", text: "The interface stays quiet, drawn people have no facial features, and the Quran is never locked." }
  - type: style
    heading: "Colours that each have a job"
    text: "They start from the academy's own logo and website, so a student feels she is in the same place. Every status is also written in words, so nobody has to tell red from blue."
    background: white
    image: "/images/uploads/safwanbilal-buttons.webp"
    alt: "Buttons in red, navy, pale blue and outline, status labels such as Attended, Waiting and Student absent, and a homework card"
  - type: screens
    device: phone
    layout: row
    heading: "For the student, one next step on every screen"
    text: "From joining a class to sending homework. The names, times and marks in all of these pictures are invented samples."
    background: plain
    items:
      - { image: "/images/uploads/safwanbilal-student-03-classes.webp", alt: "My classes, listed by week with today's dates in red", title: "My classes", text: "Today is in red. A cross on a future class opens \"I can't attend\"." }
      - { image: "/images/uploads/safwanbilal-student-04-cant-attend.webp", alt: "I can't attend, with five reasons and an optional message", title: "I can't attend", text: "Tell the academy before class and keep the mark." }
      - { image: "/images/uploads/safwanbilal-student-09-record-assignment.webp", alt: "Homework being recorded, with the deadline above and an earlier correction below", title: "Homework", text: "Record, listen back, send. If the internet drops, it sends itself later." }
      - { image: "/images/uploads/safwanbilal-student-10-attendance.webp", alt: "Attendance of 87 percent, with one square for each class", title: "Marks", text: "One square for each class, so progress is easy to see." }
  - type: screens
    device: phone
    layout: beside
    heading: ""
    text: ""
    background: white
    items:
      - { image: "/images/uploads/safwanbilal-student-14-live-class.webp", alt: "A live class with two people on video and Surah Al-Fatihah open underneath", title: "The page stays open during class", text: "Video sits on top, with the Quran, books and notes underneath. She never leaves the class to find her page." }
      - { image: "/images/uploads/safwanbilal-student-06-quran.webp", alt: "Surah Al-Fatihah with Tajweed colours, transliteration and translation", title: "The whole Quran, even offline", text: "All 114 surahs with Tajweed colours. Translation, transliteration and tafsir switch on and off, so a beginner gets help and a reciter gets a clean page." }
  - type: screens
    device: phone
    layout: slide
    heading: "The rest of the student app"
    text: ""
    background: plain
    items:
      - { image: "/images/uploads/safwanbilal-student-01-sign-in.webp", alt: "Sign in with email and password", title: "Sign in", text: "No public sign-up. The academy opens every account, which is safer for children." }
      - { image: "/images/uploads/safwanbilal-preview-password.webp", alt: "Set your own password", title: "First sign-in", text: "The temporary password works once, then she chooses her own. From the preview." }
      - { image: "/images/uploads/safwanbilal-student-05-choose-times.webp", alt: "Choose class times, with a day, start time and length slider", title: "Choose class times", text: "Any day, any start time, and a length from 15 minutes to 5 hours." }
      - { image: "/images/uploads/safwanbilal-student-07-surahs.webp", alt: "A list of surahs with a search box", title: "Find a surah", text: "By name, by number or by juz." }
      - { image: "/images/uploads/safwanbilal-student-08-chat-poll.webp", alt: "A chat with a poll about which day is best", title: "Chat with polls", text: "Made for agreeing class times. It always says that admins can read it." }
      - { image: "/images/uploads/safwanbilal-student-13-answer-move.webp", alt: "A request to move a class, with Accept and I can't buttons", title: "Answer a time change", text: "Old time, new time, the reason and two buttons." }
      - { image: "/images/uploads/safwanbilal-student-11-library.webp", alt: "The library, with tabs for videos, books, duas and hadith", title: "Library", text: "Videos, books, duas and hadith that the admin opened for her." }
      - { image: "/images/uploads/safwanbilal-student-12-tell-admin.webp", alt: "Tell the admin, a private form", title: "Tell the admin", text: "A private way to raise a problem. Her ustadha will not see it." }
  - type: screens
    device: phone
    layout: row
    heading: "For the ustadha, no register to fill in"
    text: "Her teaching tools are inside the class. When it ends, attendance and time taught are already done."
    background: tint
    items:
      - { image: "/images/uploads/safwanbilal-ustadha-05-live-class.webp", alt: "The ustadha's live class, with Quran, Books, Notes and Present tabs", title: "In class", text: "The Quran, books and notes sit under the video." }
      - { image: "/images/uploads/safwanbilal-ustadha-06-group-attendance.webp", alt: "Who has joined a group class, with a Ring her phone button for a missing student", title: "Who is here", text: "Marked by the call. One tap rings a missing student." }
      - { image: "/images/uploads/safwanbilal-ustadha-04-clash-warning.webp", alt: "A peach warning that a new time overlaps another class", title: "A clash", text: "The app names the other class, then lets her decide." }
      - { image: "/images/uploads/safwanbilal-ustadha-08-class-finished.webp", alt: "Class finished, with time taught, attendance and a homework form", title: "After class", text: "Time taught, attendance and homework on one page." }
  - type: screens
    device: phone
    layout: slide
    heading: "The rest of her day"
    text: ""
    background: plain
    items:
      - { image: "/images/uploads/safwanbilal-ustadha-01-home.webp", alt: "Ustadha home, with the next class and today's list", title: "Home", text: "The same shape as the student's, with today's classes and what is waiting." }
      - { image: "/images/uploads/safwanbilal-ustadha-02-classes.webp", alt: "A week strip above one day of classes", title: "My classes", text: "A gold dot marks days with classes, then one day in detail." }
      - { image: "/images/uploads/safwanbilal-ustadha-03-requests.webp", alt: "Requests from students to change class times", title: "Requests", text: "What students asked for, ready to confirm or answer." }
      - { image: "/images/uploads/safwanbilal-preview-ask-to-change.webp", alt: "A form to ask a student to change a class", title: "Ask to change", text: "Ustadhas can ask to move a class too. From the preview." }
      - { image: "/images/uploads/safwanbilal-ustadha-07-review.webp", alt: "Recordings to review, with a correction box", title: "Review recordings", text: "Listen, then correct in writing or by voice. The label shows the days left before deletion." }
  - type: screens
    device: computer
    layout: beside
    heading: "For the admin, today's problems first"
    text: "Admins work on a website, because timetables and lists need a wide screen."
    background: main
    items:
      - { image: "/images/uploads/safwanbilal-admin-02-home-alerts.webp", alt: "Admin home, with three alerts in pale red above today's classes", title: "3 things need you", text: "Home opens with what needs her, then today's classes, then every class of every month." }
      - { image: "/images/uploads/safwanbilal-admin-07-timetable.webp", alt: "A weekly timetable with classes in navy, gold and white", title: "A week at a glance", text: "Navy for Quran, gold for Tajweed, and a white outline for a time that still needs the ustadha's yes." }
      - { image: "/images/uploads/safwanbilal-admin-10-hours-and-marks.webp", alt: "A table of hours taught, hours owed and attendance for each student", title: "The question behind the hours", text: "Is every student getting the hours she paid for? The question is written at the top of the page." }
  - type: screens
    device: computer
    layout: slide
    heading: "The rest of the admin website"
    text: ""
    background: plain
    items:
      - { image: "/images/uploads/safwanbilal-admin-03-class-history.webp", alt: "All classes, filtered to show only missed ones", title: "All missed", text: "Missed classes have their own filter, and any list can be downloaded." }
      - { image: "/images/uploads/safwanbilal-admin-04-one-class.webp", alt: "One class in a side panel", title: "One class", text: "It opens at the side, so she keeps her place in the list." }
      - { image: "/images/uploads/safwanbilal-admin-08-clash-warning.webp", alt: "A clash warning under the add a class form", title: "Clash warning", text: "A weekly class can go on several days at once, and every overlap is named." }
      - { image: "/images/uploads/safwanbilal-admin-09-excel-import.webp", alt: "An Excel import with two good rows and two problem rows", title: "Import from Excel", text: "Each problem row is explained in a sentence. Nothing is saved until she says so." }
      - { image: "/images/uploads/safwanbilal-admin-05-people.webp", alt: "A list of students and their accounts", title: "People", text: "Accounts nobody has used yet are marked." }
      - { image: "/images/uploads/safwanbilal-admin-06-add-person.webp", alt: "The add a person form", title: "Add a person", text: "The form asks for a parent's name and phone when the student is a child." }
      - { image: "/images/uploads/safwanbilal-admin-13-choose-who-can-open.webp", alt: "Choosing who can open a book", title: "Share a book", text: "With everyone, a group, or any number of chosen people." }
      - { image: "/images/uploads/safwanbilal-admin-11-chats.webp", alt: "Chats between students and ustadhas", title: "Chats", text: "Admins can read every chat, and everyone is told so." }
      - { image: "/images/uploads/safwanbilal-admin-12-complaints.webp", alt: "Two open complaints with reply boxes", title: "Complaints", text: "Private reports from students and ustadhas, with a place to reply." }
      - { image: "/images/uploads/safwanbilal-admin-14-settings.webp", alt: "The academy's rules, such as minutes before an alert", title: "Settings", text: "The academy's own rules, which the owner can change herself." }
      - { image: "/images/uploads/safwanbilal-admin-01-sign-in.webp", alt: "Admin sign-in", title: "Admin sign-in", text: "The same logo, navy and red as the app." }
  - type: table
    heading: "What I chose, and what it costs"
    text: "Every one of these decisions gave something up."
    background: white
    columns: ["Decision", "Why", "What it costs"]
    rows:
      - { a: "Video class inside the app, not a Google Meet link", b: "The app can only know who came, and for how long, if the class happens inside it.", c: "More to build, and call minutes to pay for as the academy grows." }
      - { a: "One app that changes with the role", b: "One file to install and update, and no wrong download.", c: "The two roles must be kept clearly apart." }
      - { a: "Warn about a clash, but allow it", b: "Only the ustadha knows if the overlap is fine.", c: "A real mistake can still go through after a warning." }
      - { a: "Admins can read chats, and the chat says so", b: "The students include children, and class times are agreed there.", c: "Less privacy, so it is stated openly on every chat." }
      - { a: "Recordings are deleted after 7 days", b: "It keeps storage costs low.", c: "Ustadhas must download what they want to keep." }
      - { a: "Android first", b: "One version to test, and a file that can go directly to testers.", c: "iPhone users wait." }
      - { a: "The admin creates every account", b: "It is safer for children, and students apply before they join.", c: "More work for the admin." }
  - type: table
    heading: "One round of feedback changed eight things"
    text: "A clickable preview came before any real code, while changes were still cheap. The academy approved the updated preview before the real build began."
    background: tint
    columns: ["Feedback on the preview", "What changed"]
    rows:
      - { a: "The Quran must be complete", b: "All 114 surahs, with a search and a juz list." }
      - { a: "Classes are not all one hour", b: "Any start time, and a length slider from 15 minutes to 5 hours." }
      - { a: "Ustadhas also teach from the Quran and books", b: "The same Quran, books and notes panel in the ustadha's class." }
      - { a: "Ustadhas need to move classes too", b: "An \"Ask to change\" tab, with the student's answer." }
      - { a: "The ustadha may already be teaching then", b: "The clash warning, everywhere a time is chosen." }
      - { a: "Admins need more than today", b: "Every month on Home, with filters for missed, held and cancelled classes." }
      - { a: "A book may be for only a few people", b: "Sharing with any number of chosen students or ustadhas." }
      - { a: "Class times need a conversation", b: "Chat with polls, which admins can read." }
  - type: screens
    device: phone
    layout: row
    heading: "From the preview to the working build"
    text: "The build kept the shape of the preview, and the details kept moving."
    background: plain
    items:
      - { image: "/images/uploads/safwanbilal-preview-student-home.webp", alt: "Student home in the preview", title: "Home, preview", text: "Next class, class time and marks." }
      - { image: "/images/uploads/safwanbilal-student-02-home.webp", alt: "Student home in the working build", title: "Home, build", text: "Homework joined the list, and chat and profile moved to the top." }
      - { image: "/images/uploads/safwanbilal-preview-sign-in.webp", alt: "Sign in, in the preview, with a star pattern", title: "Sign in, preview", text: "A username and a temporary password." }
      - { image: "/images/uploads/safwanbilal-student-01-sign-in.webp", alt: "Sign in, in the working build", title: "Sign in, build", text: "Email or username, and a clear button for new students." }
  - type: points
    layout: columns
    heading: "Where it stands"
    text: "The design is built and working in test conditions. Real students have not used it yet, so there are no results to report."
    background: main
    items:
      - { title: "Done", text: "The admin website is online and the first Android version is built. The main tasks for all three roles were clicked through with sample people, and 28 automatic checks pass." }
      - { title: "Next", text: "Try a real class on two phones, watch students and ustadhas use it, and have a qualified teacher check the Quran text and Tajweed colours." }
      - { title: "What I will measure", text: "How quickly the academy learns of a missed class, and how many students get their full weekly hours." }
colours:
  - { name: "Navy", code: "#1e3767", use: "Structure, and anything selected" }
  - { name: "Red", code: "#a51f23", use: "The main button, and today" }
  - { name: "Gold", code: "#dcb671", use: "Logo, new messages, Tajweed" }
  - { name: "Cream", code: "#fef4e8", use: "Page background, close to paper" }
  - { name: "Peach", code: "#fae2cc", use: "Waiting for an answer, and clashes" }
  - { name: "Pale blue", code: "#e1e7f2", use: "Quiet buttons, and things that went well" }
  - { name: "Pale red", code: "#f9dedc", use: "Missed classes and errors" }
fonts:
  - { name: "Plus Jakarta Sans", sample: "Join class", use: "Headings and big numbers", link: "https://fonts.google.com/specimen/Plus+Jakarta+Sans" }
  - { name: "Figtree", sample: "I can't attend", use: "Everything people read or tap", link: "https://fonts.google.com/specimen/Figtree" }
  - { name: "Scheherazade New", sample: "القرآن الكريم", use: "The Quran. It was made for Arabic with full vowel marks, and readers can enlarge the verses.", link: "https://fonts.google.com/specimen/Scheherazade+New" }
---

## In short

The academy's owners often learned about missed classes too late. I designed one Android app for students and ustadhas, and a website for the admins, around a simple idea: a calm classroom that keeps its own register.

The next class is always the first thing people see. Attendance records itself from the video call. The admin's day opens with whatever needs her.

I tested the idea with a clickable preview, changed it after a round of feedback, and took it into a working build with the help of AI.
