# DueBuddy

> A personality-driven mobile application that helps people remember recurring bills and responsibilities through automatic local notifications.

**Partner:** A retail worker (anonymous)  
**Partner's role:** Manages personal and household financial responsibilities  
**Team:** Jimmy Casiano  
**Course:** CMP 343 — Product 2  
**Last updated:** December 16, 2026  
**Live demo:** Runs on a physical iPhone through Expo Go; see Section 9.

---

## 1. About the Partner

My partner is a retail worker who manages personal and household responsibilities outside of work, including caring for her dog, household tasks, bills, and subscriptions.

She struggles to remember recurring financial responsibilities, particularly electricity and credit card payments.

Her goal is to avoid overdue bills without creating extra work or having to constantly check another application.

---

## 2. Discovery Log

### Conversation #1

**Date:** December 1, 2026  
**Format:** In person  
**Participant:** Retail worker

**Their goals:**

- Remember recurring financial responsibilities.
- Avoid overdue bills and unnecessary stress.
- Reduce the effort required to manage deadlines.

**How the work happens today:**

- Receives electricity bills through physical mail.
- Reads the bill and puts it away.
- Relies on memory and phone reminders.
- Sometimes forgets the original payment deadline.
- Receives a past-due notice.
- Opens the provider's application, signs in, selects a payment method, and confirms payment manually.

**Pain points:**

- Forgets electricity payments approximately every other month.
- Has received a past-due notice warning of possible electricity service disconnection.
- Also forgets credit card payments.
- Frequently dismisses reminders without completing the associated task.
- Does not consistently track completed or outstanding payments.
- The primary cost is stress and the risk of missed deadlines. She did not report a measurable amount of time lost.

**Tools they use now:**

- Apple Reminders.
- Con Edison application.
- Physical mail.
- Individual payment applications.

**What they've tried / wish existed:**

- Has considered automatic payments but has not configured them for electricity.
- Wants a simpler way to remember and complete payments.

**Best quote:**

When asked what a magic button would do, her recorded response was:

> "Pay bill button"

### Follow-up Discovery

Additional questions revealed that my partner manages several recurring subscriptions and is responsible for writing a monthly rent check.

She explained that traditional reminders are easy to dismiss, but humorous notifications similar to those used by Duolingo are more likely to capture her attention.

She also stated that excessively frequent notifications would become annoying.

When asked whether she would manually confirm every payment each month, she considered that inconvenient.

She does not have a strong preference between a website and a mobile application, provided that notifications work.

These findings changed the direction of the project from a traditional bill tracker to a low-maintenance recurring reminder application.

### Conversation #2 — Partner Feedback

**Date:** December 16, 2026  
**Format:** In person  
**Participant:** Retail worker

**Their goals:**

Determine whether DueBuddy is easy to use and whether its reminders would help with monthly responsibilities.

**How the session happened:**

I asked my partner to explore the application independently without extensively explaining its functionality.

She immediately added an Apple Music subscription, explored the application, and sent a test notification.

**Pain point observed:**

She added a responsibility that was due that day after the scheduled notification time and expected an immediate alert.

I explained that reminders are scheduled at 10 AM and that elapsed reminder times are not delivered retroactively.

She understood and accepted the explanation.

**Tools used:**

- DueBuddy running on a physical iPhone through Expo Go.

**What she liked / wished existed:**

- Found the application easy to navigate.
- Liked the purple color scheme.
- Enjoyed the humorous notification.
- Requested a different application icon.

**Best quote:**

> "I thought it was cute and the notification made me laugh and want to press it"

Additional feedback and the resulting design change are documented in Section 10.

---

## 3. Workflow Map (Today)

```mermaid
flowchart TD
    A["Receives electricity bill through mail"]
    B["Reads bill and puts it away"]
    C["Forgets payment deadline 🕳️"]
    D["Payment becomes overdue ❌"]
    E["Receives past-due notice"]
    F["Experiences stress and remembers payment"]
    G["Opens payment application"]
    H["Completes multiple payment steps 🔁"]
    I["Payment completed"]
    J["No consistent payment tracking ❌"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
```

The primary problem occurs between receiving the bill and remembering to complete the payment.

This diagram represents the existing late-payment workflow, rather than every payment.

---

## 4. Problem Statement

> **When** recurring financial responsibilities become due,
>
> **my partner struggles to** remember and complete payments on time,
>
> **which costs her** unnecessary stress and results in overdue electricity payments approximately every other month.
>
> **This happens because** she dismisses notifications, forgets physical bills after putting them away, and does not consistently track outstanding responsibilities.
>
> **Right now she** relies on physical mail, Apple Reminders, and individual payment applications,
>
> **but** these methods have not consistently helped her remember payment deadlines.

**She'll know this is solved when:**

She receives useful reminders before deadlines and can complete her recurring responsibilities without relying on past-due notices or manually recreating reminders every month.

This outcome would need to be evaluated over time. The MVP demonstrates working reminder functionality and positive initial feedback, rather than a proven reduction in overdue bills.

---

## 5. Existing vs Desired Solutions

| Area | Today (existing) | Desired | Gap |
|---|---|---|---|
| Reminders | Apple Reminders | Engaging reminders | Existing notifications are easily dismissed |
| Bill organization | Physical mail and individual apps | Centralized responsibilities | Information is fragmented |
| Recurring deadlines | Relies on memory | Automatic monthly reminders | Responsibilities are forgotten |
| User interaction | Manually checks information | Minimal interaction | Additional tracking creates extra effort |
| Rent check | Manually remembers | Scheduled reminder | Writing a check requires a manual action |
| Automatic payments | Available for some bills | Low-maintenance routine | Some automatic payments have not been configured |

**Solution type:** Custom mobile application with local reminder automation.

Existing automatic payment services could help with eligible bills. However, not every responsibility can be completed automatically, such as writing a rent check.

DueBuddy complements existing payment services by helping the partner remember recurring deadlines. It does not process or confirm actual payments.

---

## 6. Features & Benefits

| Feature | Benefit for the partner | MVP or Later? |
|---|---|---|
| Add recurring responsibilities | Enter information once | MVP — implemented |
| Edit and delete responsibilities | Manage changing deadlines | MVP — implemented |
| Automatic reminder scheduling | Reduces reliance on memory | MVP — implemented |
| Humorous notifications | Makes reminders more engaging | MVP — implemented |
| Local data persistence | Information remains saved after reopening | MVP — implemented |
| Dashboard with upcoming dates | Identifies approaching responsibilities | MVP — implemented |
| Color-coded urgency indicators | Makes upcoming deadlines easier to recognize | MVP — implemented |
| Reminder center | Displays upcoming scheduled notifications | MVP — implemented |
| Test notification | Allows users to verify notification delivery | MVP — implemented |
| Purple interface and mascot | Reflects the partner's preferences | MVP — implemented |
| Custom application icon | Responds to partner feedback | MVP — configured for iOS; standalone appearance untested |
| Notification customization | Gives the user greater control | Later |
| Immediate same-day reminders | Alerts users when adding a responsibility after its scheduled time | Later |
| iPhone Live Activities | Makes responsibilities more visible | Later |
| Optional payment history | Provides an optional record | Later |
| Direct payment links | Reduces navigation effort | Later |

### MVP — Three Core Features

1. Create and manage recurring responsibilities with local data persistence.
2. Automatically schedule and synchronize reminders three days before, one day before, and on the due date at 10 AM.
3. Deliver personality-driven phone notifications and display the upcoming reminder schedule.

**Later:**

- Additional mascot interactions.
- Custom notification preferences.
- Immediate notifications for responsibilities added after their scheduled reminder time.
- iPhone Live Activities.
- Optional payment history.
- Direct links to payment providers.
- Standalone application distribution and testing.

**Not doing:**

- Bank account integrations.
- Processing actual payments.
- Storing financial credentials.
- Mandatory monthly payment confirmation.
- Work schedule integration.
- User account registration.
- Cloud synchronization.

---

## 7. Tech Stack & Architecture

### Surface

- **Surface:** Mobile application.
- **Why:** My partner primarily uses her iPhone and identified notifications as the most important feature. A mobile application can schedule local notifications without requiring a dedicated backend server.

### Stack

| Piece | Choice | Why |
|---|---|---|
| Front end | React Native | Builds native mobile interfaces |
| Framework | Expo | Simplifies mobile development and testing |
| Programming language | JavaScript | Handles interface and application logic |
| Automation logic | JavaScript | Calculates deadlines and synchronizes reminders |
| Data | AsyncStorage | Saves responsibilities locally |
| Outside services / APIs | Expo Notifications | Schedules and delivers local notifications |
| Icons | Expo Vector Icons | Provides interface icons |
| Hosting / runtime | Physical iPhone / Expo Go | Allows prototype testing without backend hosting |
| Version control | Git and GitHub | Tracks development progress |

### Architecture

Implemented MVP architecture:

```mermaid
flowchart TD
    A["User adds, edits, or deletes a responsibility"]
    B["React Native interface: App.js"]
    C["Validate and save changes"]
    D[("AsyncStorage: utils/storage.js")]
    E["Calculate deadlines: utils/dates.js"]
    F["Select messages: utils/messages.js"]
    G["Synchronize schedules: utils/notifications.js"]
    H["Device notification schedule"]
    I["Scheduled date and time arrives"]
    J["Phone delivers notification"]
    K["App opens or returns to foreground"]
    L["Reminder center reads scheduled notifications"]

    A --> B --> C --> D
    C --> G
    K --> D
    D --> G
    G --> E
    G --> F
    E --> G
    F --> G
    G --> H --> I --> J
    H --> L
```

### Automation

**Scheduling trigger:**

A responsibility is added, edited, or deleted, or the application opens or returns to the foreground.

**Logic:**

JavaScript calculates reminder dates, selects notification messages, and compares the desired schedule with notifications already registered on the device.

Outdated reminders are removed and missing reminders are scheduled.

This prevents unnecessary duplicate notifications.

**Delivery trigger:**

The scheduled reminder date and time arrives.

**Action:**

The phone delivers the scheduled local notification.

### Example

If a responsibility is due on the 14th of every month, DueBuddy schedules reminders for:

- The 11th at 10 AM.
- The 13th at 10 AM.
- The 14th at 10 AM.

For ordinary dates, the application uses repeating monthly notifications.

When reminder offsets cross month boundaries or responsibilities are due on the 29th through 31st, DueBuddy uses individual date-based notifications to account for differences in month lengths.

A scheduling cap of 60 automatic reminders limits the rolling schedule. Date-based reminders are replenished when the application opens or synchronizes.

### Main Project Files

| File | Responsibility |
|---|---|
| `App.js` | Dashboard, forms, responsibility management, reminder center, and test notification |
| `utils/storage.js` | Saves and retrieves responsibilities using AsyncStorage |
| `utils/dates.js` | Calculates monthly due dates and days remaining |
| `utils/messages.js` | Generates notification messages |
| `utils/notifications.js` | Builds and synchronizes notification schedules |
| `app.json` | Expo configuration and application icon |
| `assets/duebuddy-icon.png` | Custom DueBuddy mascot icon |

### Limitations

- DueBuddy does not connect to financial accounts and cannot independently verify whether payments have been completed.
- Notifications continue according to the schedule even if a responsibility has already been completed.
- Notification delivery depends on device permissions and operating system settings.
- Responsibilities added after their scheduled reminder time do not receive retroactive notifications.
- Date-based reminder schedules have a finite horizon and require the application to be reopened periodically to replenish them.
- The application has been developed and tested through Expo Go.
- A custom iOS application icon has been configured, but a standalone native build has not been installed or tested.
- Expo Go's icon appears beside notifications during prototype testing.

Standalone application distribution is outside the initial MVP scope.

---

## 8. Solution Brief

### The problem we heard

You sometimes forget to pay bills because traditional reminders are easy to ignore, and physical bills can be forgotten after being put away.

You also do not want another application that requires constant updates or manual payment tracking.

### What we built

DueBuddy is a friendly reminder application that remembers your recurring responsibilities and sends entertaining notifications when deadlines are approaching.

Its dashboard shows upcoming responsibilities, and its reminder center displays scheduled notifications.

### How it will help

- Keep recurring responsibilities organized.
- Reduce the need to remember payment dates.
- Remind you before deadlines.
- Reduce reliance on past-due notices.
- Make reminders more engaging.
- Help reduce the stress associated with forgotten responsibilities.

### What you'll need to do

Enter your recurring responsibilities once, including their usual monthly due dates, and allow notifications.

You can update or remove responsibilities when necessary.

Open the application periodically to keep date-based reminders replenished.

You will not be required to mark every bill as paid each month.

### What it won't do yet

DueBuddy will not pay bills for you, access your bank account, automatically verify payments, or send missed reminders retroactively.

---

## 9. Demo

### Development Progress

- [x] CP1 — Development environment configured and project initialized.
- [x] CP2 — Product specification and discovery documented.
- [x] CP3 — Local notifications implemented and tested.
- [x] CP4 — Dashboard, responsibility management, and local storage implemented.
- [x] CP5 — Automatic recurring reminder scheduling implemented and tested.
- [x] CP6 — Purple interface refined and reminder center implemented.
- [x] CP7 — Partner testing completed and custom app icon configured.
- [ ] CP8 — Final screenshots and demo video added.

### Testing Evidence

Testing was conducted on a physical iPhone through Expo Go.

| Test | Observed Result |
|---|---|
| Ten-second test notification | Notification received on iPhone |
| Automatic scheduled notification | Delivered at the test time while the phone was locked |
| Add responsibility | Responsibility saved and scheduled reminder count increased from 28 to 31 |
| Edit responsibility | Reminder dates updated while count remained 31 |
| Delete responsibility | Scheduled reminder count returned to 28 |
| Close and reopen application | Saved responsibilities remained available |
| Reminder center refresh | Existing schedule remained available without increasing the count |
| Partner usability testing | Partner independently added a subscription and sent a test notification |

The reminder counts represent the specific responsibilities used during testing and are not fixed for all users.

### Screenshots

![DueBuddy Screenshot 1](demo/IMG_9613.PNG)

![DueBuddy Screenshot 2](demo/IMG_9614.PNG)

![DueBuddy Screenshot 3](demo/IMG_9615.PNG)

### Demo Video

[Watch the DueBuddy demonstration](demo/demo.mp4)

### Running the Project

Clone the repository:

```bash
git clone https://github.com/JimmyC09/DueBuddy.git
cd DueBuddy
```

Repository access is required if the repository is private.

Install dependencies:

```bash
npm install
```

Start Expo:

```bash
npx expo start
```

If connecting over the local network is unsuccessful, use:

```bash
npx expo start --tunnel
```

Scan the QR code with a compatible phone that has Expo Go installed.

Allow notifications when prompted.

Use the reminder center to send a test notification.

---

## 10. Partner Feedback

**Date:** December 16, 2026  
**Format:** In person

My partner gave permission to include her feedback anonymously.

### Direct Quotes

> "yes app was easy to understand and navigate"

> "I did like the design and color"

> "I thought it was cute and the notification made me laugh and want to press it"

> "I would use the app. maybe not regularly like you would use a tiktok to YouTube but good to remind me every month about said bills"

> "no nothing is confusing. everything is fine"

> "if I had to change something? the app logo but that's about it"

### What Worked

My partner understood the interface without needing extensive instructions.

She independently added an Apple Music subscription, demonstrating that the responsibility creation process was straightforward.

She liked the purple color scheme and enjoyed the humorous test notification.

Her feedback supported the original design decision to create engaging reminders rather than require constant application interaction.

She also expressed interest in using DueBuddy for monthly financial responsibilities.

### What Didn't / Was Confusing

My partner wondered why a responsibility due that day did not trigger an immediate notification.

She added the responsibility after 10 AM, which is the scheduled delivery time for DueBuddy's reminders.

I explained how reminder scheduling works and why the elapsed reminder was not delivered retroactively.

She understood the explanation and accepted the behavior.

An optional immediate same-day notification could improve this experience in a future version.

### What They'd Want Next

Her only requested design change was the application icon.

### Changes Made Based on Feedback

I responded to her request by adding a custom purple mascot application icon.

The new icon was added to:

`assets/duebuddy-icon.png`

The Expo configuration was updated in `app.json` to reference the new icon.

This change was committed as part of CP7.

The icon is configured for a future standalone iOS build. Its Home Screen and notification appearance cannot be fully verified while DueBuddy runs inside Expo Go.

---

## 11. Team

This is an individual project completed by Jimmy Casiano.

---

## 12. What We Learned

### Discovery and Product Design

The discovery process taught me that a user's initial problem does not always reveal the best solution.

Initially, I considered creating a traditional bill tracker that required users to manually record completed payments.

However, further discovery revealed that this would create additional responsibilities for someone who already struggles with remembering tasks.

I changed the product direction to focus on automatic recurring reminders and minimal user interaction.

This taught me the importance of listening to the intended user before deciding which features to implement.

### Technical Development

I learned how to:

- Initialize a React Native project using Expo.
- Install and manage project dependencies.
- Test a mobile application on a physical iPhone.
- Build interactive forms and interfaces using React Native.
- Manage application state.
- Save and retrieve data using AsyncStorage.
- Calculate recurring monthly deadlines.
- Schedule local notifications.
- Synchronize scheduled notifications without creating duplicates.
- Connect a local project to GitHub.
- Use Git commits to track development checkpoints.

### Challenges

One of the main technical challenges involved scheduling recurring notifications correctly.

Months have different lengths, and reminder offsets can cross into the previous month.

I learned to combine recurring monthly reminders with individual date-based reminders to handle these situations.

Another challenge involved ensuring that editing or deleting a responsibility updated its associated notifications rather than leaving outdated reminders on the device.

Testing reminder counts, notification dates, deletion, and application reopening helped verify this behavior.

I also encountered Expo connectivity issues during development and used tunnel mode to continue testing on my iPhone.

### Use of AI
I used ChatGPT to help me get started and build the foundation of the app. Since I wanted an iPhone application that could send automatic notifications, I needed guidance on choosing the right tools and setting up the development environment.

From there, I worked on the code and used Codex to review, revise, and troubleshoot it throughout development. I also tested the functionality myself on my iPhone to make sure everything worked as intended.
### Partner Feedback and Iteration

Partner feedback revealed a situation that I had not considered from the user's perspective: adding a responsibility after its scheduled notification time.

Her feedback also resulted in a custom application icon.

This demonstrated the importance of allowing users to interact with a product independently and using their observations to improve the experience.

### What I Would Do Differently

In future projects, I would:

- Begin testing date-related edge cases earlier.
- Make notification timing clearer during responsibility creation.
- Collect user feedback earlier in development.
- Conduct longer-term testing to measure whether missed payment deadlines decrease.
- Explore standalone iOS distribution after verifying the core functionality.
- Continue improving the product based on actual user needs rather than assumptions.