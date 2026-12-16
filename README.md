
# DueBuddy

> A personality driven mobile application that helps users remember recurring bills and financial responsibilities through automatic reminders.

**Partner:** A retail worker  
**Partner's role:** Manages personal and household financial responsibilities  
**Team:** Jimmy Casiano  
**Course:** CMP 343 — Product 2  
**Last updated:** December 16, 2026  
**Live demo:** See Demo section

---

## 1. About the Partner

My partner is a retail worker who manages several responsibilities outside of work, including caring for her dog, household tasks, bills, and subscriptions.

She struggles with remembering recurring financial responsibilities, particularly electricity and credit card payments.

The goal of this project is to help her remember these responsibilities without creating additional work or requiring her to constantly check an application.

---

## 2. Discovery Log

### Conversation #1

**Date:** December 1st  
**Format:** In Person
**Participant:** Retail worker

**Their goals:**
- Remember recurring financial responsibilities.
- Avoid overdue bills and unnecessary stress.
- Reduce the effort required to manage reminders.

**How the work happens today:**
- Receives electricity bills through physical mail.
- Reads the bill and puts it away.
- Relies on memory and phone reminders.
- Frequently forgets the original deadline.
- Receives a past-due notice.
- Opens the provider's application and completes payment manually.

**Pain points:**
- Forgets electricity payments approximately every other month.
- Also forgets credit card payments.
- Previously received a notice warning of possible electricity service disconnection.
- Frequently dismisses notifications without completing the associated task.
- Does not consistently track completed or outstanding payments.
- Finds the process of paying bills inconvenient.

**Tools they use now:**
- Apple Reminders
- Con Edison application
- Physical mail
- Individual payment applications

**What they've tried / wish existed:**
- Has considered automatic payments but has not configured them for electricity.
- Wants a simpler way to remember and complete payments.

**Best quote:**

> "I dont. i just wing it i guess"

This was her response when asked how she currently keeps track of completed and outstanding payments.

### Follow-up Discovery

Additional questions revealed that my partner manages multiple recurring subscriptions and is responsible for writing a monthly rent check.

She explained that traditional reminders are easy to dismiss, but humorous notifications similar to those used by Duolingo are more likely to capture her attention.

She also stated that excessively frequent notifications would become annoying.

When asked whether she would manually confirm every payment each month, she considered that inconvenient.

She does not have a preference between a website and mobile application, provided that it delivers notifications.

These findings changed the direction of the project from a traditional bill tracker to a low-maintenance recurring reminder application.

### Conversation #2 — Partner Feedback

To be completed after the partner tests the MVP.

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

---

## 4. Problem Statement

> **When** recurring financial responsibilities become due,
> **my partner struggles to** remember and complete payments on time,
> **which costs her** unnecessary stress and results in overdue electricity payments approximately every other month.
>
> **This happens because** she dismisses notifications, forgets physical bills after putting them away, and does not consistently track outstanding responsibilities.
>
> **Right now she** relies on physical mail, Apple Reminders, and individual payment applications,
> **but** these methods have not consistently helped her remember payment deadlines.

**She'll know this is solved when:** She remembers and completes her recurring financial responsibilities before their deadlines without relying on past-due notices.

---

## 5. Existing vs Desired Solutions

| Area | Today (existing) | Desired | Gap |
|---|---|---|---|
| Reminders | Apple Reminders | Engaging reminders | Existing reminders are easily dismissed |
| Bill organization | Physical mail and individual apps | Centralized responsibilities | Information is fragmented |
| Recurring deadlines | Relies on memory | Automatic recurring reminders | Responsibilities are forgotten |
| User interaction | Manually checks information | Minimal interaction | Existing methods require effort |
| Rent check | Manually remembers | Scheduled reminder | Responsibility cannot be completed automatically |
| Automatic payments | Available for some bills | Low-maintenance payment routine | Some automatic payments have not been configured |

**Solution type:** Custom mobile application with reminder automation.

Existing automatic payment services could help with eligible bills. However, not every responsibility can be completed automatically, such as writing a rent check.

DueBuddy complements existing payment services by providing recurring reminders with minimal user interaction.

---

## 6. Features & Benefits

| Feature | Benefit for the partner | MVP or Later? |
|---|---|---|
| Add recurring responsibilities | Enter information once | MVP |
| Edit and delete responsibilities | Easily manage changing deadlines | MVP |
| Automatic reminder scheduling | Reduces reliance on memory | MVP |
| Humorous notifications | Makes reminders more engaging | MVP |
| Local data persistence | Information remains saved | MVP |
| Notification customization | Gives the user greater control | Later |
| iPhone Live Activities | Makes responsibilities more visible | Later |
| Payment history | Provides an optional record | Later |
| Direct payment links | Reduces navigation effort | Later |

**MVP — Three core features:**
- Create and manage recurring responsibilities.
- Automatically schedule recurring reminders.
- Deliver personality-driven phone notifications.

**Later:**
- Additional mascot interactions.
- Custom notification preferences.
- Live Activities.
- Optional payment history.
- Direct links to payment providers.

**Not doing:**
- Bank account integrations.
- Processing actual payments.
- Storing financial credentials.
- Mandatory monthly payment confirmation.
- Work schedule integration.
- User account registration.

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
| Automation logic | JavaScript | Calculates deadlines and schedules reminders |
| Data | AsyncStorage | Saves responsibilities locally |
| Notifications | Expo Notifications | Delivers scheduled local notifications |
| Icons | Expo Vector Icons | Provides interface icons |
| Hosting | Local device / Expo Go | Allows prototype testing without a backend |
| Version control | Git and GitHub | Tracks development progress |

### Architecture

Proposed MVP architecture:

```mermaid
flowchart TD
    A["User adds recurring responsibility"]
    B["React Native interface"]
    C["JavaScript validation and date logic"]
    D[("AsyncStorage")]
    E["Select reminder message"]
    F["Expo Notifications"]
    G["Scheduled date and time arrives"]
    H["Phone delivers notification"]

    A --> B
    B --> C
    C --> D
    C --> E
    E --> F
    F --> G
    G --> H
```

### Automation

**Trigger:** A scheduled reminder date and time arrives.

**Logic:** JavaScript calculates the reminder schedule and selects an appropriate message when scheduling the notification.

**Action:** The device delivers the scheduled notification.

### Limitations

DueBuddy does not connect to financial accounts and cannot independently verify whether a payment has been completed.

Notification delivery depends on device permissions and operating system settings.

The application is currently being developed and tested through Expo Go. Standalone distribution is outside the initial MVP scope.

---

## 8. Solution Brief

### The problem we heard

You sometimes forget to pay bills because traditional reminders are easy to ignore, and physical bills can be forgotten after being put away.

You also do not want another application that requires constant updates or manual payment tracking.

### What we're building

DueBuddy is a friendly reminder application that remembers your recurring responsibilities and sends entertaining notifications when deadlines are approaching.

### How it will help

- Keep recurring responsibilities organized.
- Reduce the need to remember payment dates.
- Remind you before deadlines.
- Reduce the stress associated with overdue notices.
- Make reminders more engaging.

### What you'll need to do

Enter your recurring responsibilities once and allow notifications.

You can update or remove responsibilities when necessary. You will not be required to mark every bill as paid each month.

### What it won't do yet

DueBuddy will not pay bills for you, access your bank account, or automatically verify payments.

---

## 9. Demo

### Development progress

- [x] Development environment configured
- [x] Expo project initialized
- [x] Required dependencies installed
- [x] Starter application running on iPhone
- [x] GitHub repository created
- [ ] Notification functionality tested
- [ ] Recurring responsibilities implemented
- [ ] Automatic reminder scheduling implemented
- [ ] Purple interface implemented
- [ ] Partner testing completed
- [ ] Final demo recorded

Final screenshots and demo video will be added after implementation.

### Running the project

Install dependencies:

```bash
npm install
```

Start Expo:

```bash
npx expo start
```

Open the project using Expo Go on a compatible device.

---

## 10. Partner Feedback

**Date and format:** Pending

**Direct quotes:**
- Pending
- Pending

**What worked:** Pending

**What didn't / was confusing:** Pending

**What they'd want next:** Pending

---

## 11. Team

This is an individual project completed by Jimmy Casiano.

---

## 12. What We Learned

The discovery process taught me that a user's initial problem does not always reveal the best solution.

Initially, I considered building a traditional bill tracker that required the user to manually record completed payments. However, further discovery revealed that this would create additional responsibilities for someone who already struggles with remembering tasks.

I changed the product direction to focus on automatic recurring reminders and minimal user interaction.

I also learned how to initialize a React Native project using Expo, install dependencies, test an application on a physical iPhone, resolve Expo authentication issues, and connect a local project to GitHub.

ChatGPT was used to help organize discovery findings, plan the architecture, and guide development.

Additional development lessons will be documented as the project progresses.
