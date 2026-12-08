---
title: "Which Marketing Automation Steps an AI Agent Can Run Without Approval"
slug: "ai-agent-approval-steps-marketing-automation"
description: "Approving everything an AI agent does wipes out the time it saves. Here is how to sort each marketing automation step into run alone, run inside limits or wait for a person."
metaTitle: "AI Agent Approval in Marketing Automation | Caruso Martech"
metaDescription: "Which marketing automation steps an AI agent can run alone, which need limits and which wait for a person, with a simple test and a five-step rollout."
date: "2026-12-08"
lastUpdated: "2026-12-08"
category: "Automation & Intelligence"
tags: "ai agents, marketing automation, approval workflow, human in the loop, marketing operations"
---

An AI agent that needs sign-off on every step gives you a second inbox to clear. One that needs no sign-off at all can email the wrong list before anyone has opened their laptop. Most small teams pick one of those settings on day one, apply it to the whole workflow and never go back to it.

The setting belongs to each step. Reading a campaign report and sending an email to 4,000 contacts can sit in the same workflow, and they deserve different rules.

## Quick answer: which marketing automation steps can an AI agent run without approval?

- Run alone: reading data, summarising, tagging, drafting and raising alerts, because a mistake stays inside the team and is easy to correct.
- Run inside limits: CRM field updates, lead routing and small bid or budget moves, with a cap, a log and a way to undo them.
- Wait for a person: anything that reaches a customer, deletes or merges records, suppresses contacts or commits new spend.
- Move a step up a level only after its log shows that reviewers have stopped changing the output.

## The test: who sees the mistake, and can you undo it?

Two questions place almost every step. Who sees the mistake if the agent gets it wrong, and can you put things back the way they were? A step that stays internal and reverses in a minute can run alone. A step that reaches customers or cannot be undone waits for a person.

The security guidance points the same way. [OWASP](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) lists excessive agency among its main risks for AI applications, and recommends that a human approves high-impact actions before they happen. Its own example is a marketing one: an app that writes and posts social content should have an approval step built into the posting function.

Volume is the multiplier on both questions. One wrong lead status is a nuisance, and the same error across a whole database is a week of cleanup, so a step that is safe for ten records may need a limit at ten thousand.

## Steps an agent can run alone

An agent can run alone on any step that reads, sorts or drafts without changing what a customer sees. That covers pulling campaign numbers, summarising call notes, tagging form answers, researching a company before a call and preparing first drafts. Someone uses the output later, so a mistake gets caught in normal work.

Monitoring fits here too. An agent that compares spend with plan each morning and posts a message about the gaps has changed nothing in the ad accounts. My guide to [spend reconciliation](/insights/ai-agent-spend-reconciliation) covers that setup in detail.

Give these steps read-only access. OWASP recommends limiting an agent's permissions to the minimum it needs, and a reporting agent has no reason to hold a login that can edit campaigns.

## Steps that run inside limits

The middle group can run without a person watching, as long as the limits are written down first. CRM field updates, lead routing, list tagging and small budget moves belong here. Each one needs a cap on how much can change, a log of what changed and a tested way to reverse it.

Put the cap in the tool that performs the action. An instruction in a prompt can be misread, while a workflow that refuses to update more than 50 records in a run will hold every time. Fifty is only a starting point: choose the number you could fix by hand in an afternoon.

Budget moves need the tightest version of this. I set out caps, floors and ceilings in the piece on automated [budget changes](/insights/mmm-automated-budget-changes), and the same structure works for an agent adjusting bids.

Lead routing is the step teams tend to underestimate. You can reassign a lead in seconds once someone notices, and the delay before that is what loses the deal. Set an alert for any routed lead that nobody has touched by the end of the day.

## Steps that wait for a person

Four kinds of step should wait for a named person: sending to customers, publishing in public, deleting or suppressing records, and committing new spend. Each one either reaches people outside the business or removes something you may not get back. The approval costs a minute, and the mistake can cost the relationship.

Suppression looks harmless, which is why it belongs on the list. [CMSWire](https://www.cmswire.com/customer-experience/what-happens-when-you-give-marketing-agents-too-much-rope/) sketches the scenario: an agent asked to improve deliverability stops mailing low-engagement contacts. Open rates rise, and about six weeks later a sales director learns that enterprise accounts never heard about the new roadmap.

Consent is another reason to keep a person on sends. In the UK, [government guidance](https://www.gov.uk/marketing-advertising-law/direct-marketing) says you must get customers' permission before sending them offers or promotions, and be able to prove you checked. An agent that builds its own list needs that rule enforced before the send step.

## How to set approval levels: a five-step rollout

Start with every action on approval, then release steps one at a time as the evidence comes in. The rollout takes a few weeks for one workflow. Most of that time goes on watching the agent work, because the log of approvals and edits is what tells you which steps are ready.

1. List every action the agent can take in one workflow, including the small ones such as changing a field or adding a tag.
2. Place each action in one of the three groups by asking who sees the mistake and whether you can undo it.
3. Name one person who approves each waiting action, and a second who covers when that person is away.
4. Run the workflow for two to four weeks and record every approval, edit and rejection.
5. Release a step from approval once reviewers have stopped changing its output, and put it back after any serious error.

This is also how vendors see customers behave. In [G2's](https://learn.g2.com/ai-agents-for-marketing) survey of five AI marketing agent vendors, three said customers typically start with approvals and increase autonomy over time.

Tool support is already there. [n8n](https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools) lets you require human review on selected tools, so an agent can look up a contact freely and pause before it sends a message. The reviewer sees which tool the agent wants to use and with what details, then approves or denies it.

HubSpot makes the same choice a setting. Its [prospecting agent](https://knowledge.hubspot.com/prospecting/configure-prospecting-agent) offers "Review emails" or "Send without review", and the maximum number of emails you set holds regardless of any custom instructions. Start on the first option.

## How to stop approvals becoming a rubber stamp

Approvals fail when there are too many of them. A person who clears dozens of requests a day stops reading them, and the check exists only on paper. Keep the queue short enough to read properly, show the reviewer what will change, and sample the steps that already run alone.

[Yext](https://www.yext.com/blog/human-in-the-loop-is-not-enough-agentic-marketing), which sells an agent platform, argues that judgment does not hold at 50 approval requests a day. The figure is the company's own illustration, but the pattern is familiar to anyone who has approved invoices on a Friday afternoon.

A useful request fits on one screen: the action, the number of people or records affected, the draft itself and the reason the agent gave. For content, the checks in my [quality control](/insights/ai-content-workflow-quality-control) guide give the reviewer something specific to look for.

## FAQ

These two questions come up once the three groups are agreed and the team starts assigning names to them. Both are about ownership, which matters more as the agent takes on more steps and fewer people see each individual action it takes during the working week.

### Who should approve an AI agent's actions in a small team?

The person who would have to explain the mistake. For customer emails that is usually whoever owns the relationship, and for spend it is the budget owner. One named approver per action works better than a shared channel, where everyone assumes someone else has looked.

### Can an AI agent send marketing emails without approval?

It can in some cases, once the template, the audience rule and the consent check are fixed and a person has approved all three. A confirmation email after a form submission is a good example. A newly written message or a newly built list should still wait for a person.

Before you assign any of these levels, the workflow itself has to be stable, and the [readiness checklist](/insights/marketing-automation-readiness-checklist) is the quickest way to find out. If you want the approval map and the limits built into your own CRM and automations, see how I work on the [services page](/services), or [contact me](/contact) with the one workflow you would hand to an agent first.
