<!-- index -->

<table><tr><td>
<b>All chapters of The Bush Book</b> · <a href="../../README.md">about the book</a> · <a href="rezhim-shturmana.ru.md">Русский</a><br>
<a href="../the-ai-daisy/the-ai-daisy.md">The AI Daisy: Loves Me? Loves Me Not?</a><br>
<a href="../01-snakes-tongue/the-snakes-tongue.md">The Snake’s Tongue</a><br>
<a href="../second-generation-of-ai/the-second-generation-of-ai.md">The Second Generation of AI</a><br>
<a href="../how-will-we-know-second-generation-ai/how-will-we-know-second-generation-ai.md">How Will We Know Second-Generation AI?</a><br>
<a href="../billions-in-the-shadow/billions-in-the-shadow.md">Billions in the Shadow, or Time Is Money?</a><br>
<a href="../is-agi-really-general/is-agi-really-general.md">Is AGI Really General?</a><br>
<a href="../an-ocean-of-ai-advice/an-ocean-of-ai-advice.md">An Ocean of AI Advice</a><br>
&nbsp;&nbsp;Specification: <b>Navigator Mode</b> ← you are here<br>
<a href="../ai-and-isotope-words/ai-and-isotope-words.md">AI and Isotope Words: When Language Runs Out of Words</a><br>
<a href="../the-illusion-of-ai-understanding/the-illusion-of-ai-understanding.md">The Illusion of AI Understanding</a><br>
<a href="#chapters">about each chapter, and the specifications ↓</a>
</td></tr></table>

<!-- /index -->

# Navigator Mode

*A specification for the essay “An Ocean of AI Advice”: requirements for three-step advice, consent in advance and correction*

Igor Kapustin, physician by training · specification, version 1.0 · 5 December 2026

Written with Claude (Anthropic); reviews, edits, ideas: ChatGPT, Mistral, Gemini, Grok, Copilot, DeepSeek, Kimi · translated from Russian

DOI: [10.5281/zenodo.24857640](https://doi.org/10.5281/zenodo.24857640) · a chapter of The Bush Book · CC BY 4.0

This is a specification for the essay “An Ocean of AI Advice” ([doi.org/10.5281/zenodo.24855763](https://doi.org/10.5281/zenodo.24855763)). The essay explains why navigator mode is needed: AI gives billions of pieces of advice, they are judged at the moment of the answer, by likes, and the outcome never comes back to the advice — today there is no function by which an AI itself asks how its advice turned out. This document sets out what the mode should be. Navigator mode is a prior agreement between two parties, the user and the AI maker: the AI gives advice in three steps, on the appointed day it asks “How did it turn out?” of its own accord, and if the advice proves wrong, a correction reaches everyone who received it.

Each requirement is short; under it — why it is needed and what it rests on. The numbers RSh-01, RSh-02 and so on are for reference and are the same as in the Russian text (RSh is short for the mode’s Russian name, Rezhim Shturmana). Marks ZV-NN refer to the positions of the specification “The Law of Returned Outcomes” ([doi.org/10.5281/zenodo.24503618](https://doi.org/10.5281/zenodo.24503618)) to which a requirement is related. Sections 1–4 call for further work on the apps: today’s models can be taught to advise in three steps through instructions and examples, and no new models are needed for this. Training AI on returned outcomes (RSh-40, RSh-46, RSh-49, RSh-50) is a matter for the coming years.

**Where to find what**

1. Three-step advice — section 2.
2. Consent in advance and the question “How did it turn out?” — sections 1 and 3.
3. Correction — section 4.
4. “Do no harm,” the person’s signature and the protection of their story — section 5.
5. Where advice cards are kept — section 6; how to check that the mode helps — section 7.
6. Related work and open questions — sections 8 and 9.

## 1. When the mode is switched on

**RSh-01** The mode is needed when a person is about to act on advice and the outcome will not be visible at once: buying, moving, changing jobs, starting treatment. For simple questions whose outcome is visible at once — “How long do I boil a soft-boiled egg?” — the mode is not needed.

> **Why:** unnecessary questions are tiring, and hassle is the main reason people may drop the mode.

**RSh-02** The AI offers the mode itself when it gives such advice. The mode can also be switched on with a “navigator button” next to the like: one tap, and consent is given, and the advice is saved as a card in the list of advice and forecasts (RSh-12). Without the person’s consent there is no mode.

**RSh-03** Consent is given once, together with the advice, and it covers three things: the three-step advice, the question “How did it turn out?” on the appointed day, and a correction if the advice proves wrong. Consent can be withdrawn on any day.

> **Why:** a single consent settles the question of whether one may write to a person unasked.

**RSh-04** Questions have a limit: in the settings, the person decides how often, and about which matters, the AI may come with the question “How did it turn out?”, and the AI gathers several questions into a single message.

> **Why:** if every AI starts coming back with questions, people will stop reading them — just as people stop hearing a monitor that beeps too often at a patient’s bedside. Extends RSh-01.

**RSh-05** In navigator mode, the AI comes to a person only with what consent was given for: a question named in advance, or a correction. The mode is not used for advertising or for luring people back into the app.

> **Why:** if the AI starts coming often and to no purpose, people will switch the button off before any outcomes have come through it. Extends RSh-03 and RSh-04.

## 2. Advice in three steps

The three steps of advice are the AI’s three answers before the person acts on the advice: what to expect, and by when; by what sign it will be clear that the advice is wrong; and what to do then.

**RSh-06** First the AI clarifies the person’s goal — what they want to achieve — and only then says what to expect, and by when.

> **Why:** whether a forecast came true is judged against the goal, and the goal may change along the way (ZV-26).

**RSh-07** The AI names the warning sign: what exactly will be seen, where, and by when — and, if possible, with a threshold. For example: “repairs in the first year costing more than a tenth of the price.”

> **Basis:** for doctors this is safety-netting; a general “come back if you don’t get better” hardly equips the patient [1]. Asking about the sign is useful even before the step: it makes one picture failure in advance — the idea behind Gary Klein’s “premortem” [2].

**RSh-08** A forecast is never given without a warning sign.

> **Basis:** people are inclined to follow AI advice as it is: in a British study with 6,474 participants, up to 79% followed AI advice about health, work or relationships, and more than 65% did so even when much depended on the decision [3]. And a forecast makes advice more credible, wrong advice included [4]. Giving a range (“from … to …”) instead of a single number is no substitute for a sign: in 11 of 12 experiments, advice with such an interval was followed more often than advice without one [5]. A sign also gives the person an event that can be checked, and gives the AI itself something to learn from.

**RSh-09** The AI names a fallback path — what to do if the sign appears — and what to expect along it.

> **Why:** good advice is a fork in the road, not a single line. **Basis:** plans of the form “if Y happens, I will do Z” noticeably helped people reach their goals across 94 studies [6].

**RSh-10** If a matter proceeds in several stages, the forecast is updated before each one. The first record is not altered.

> **Basis:** this is how a navigator lays the course anew after fixing the ship’s position; doctors restate the “if — then” plan at every shift handover [7].

**RSh-11** The three-step advice is recorded as a card and stays with the person. Next to it they can record their own expectation.

> **Why:** memory adjusts expectations after the fact: in a 1972 experiment, memory inflated the earlier odds of what actually happened for about three participants out of four [8]. Comparing the two records will show whose expectation was closer to the outcome.

**RSh-12** The advice card has a single form, built into the AI in advance: the advice and the forecast with its date; the warning sign; what to do then; who else the step will affect; the day of the question; what the person did; the outcome; corrections. The AI itself files the cards in the list of advice and forecasts and does not burden the person with this.

> **Why:** the form does not have to be reinvented each time, and identical cards can be compared and counted (RSh-37). Extends RSh-11; the three records of one card are in RSh-25.

**RSh-13** Together with the fallback path, the AI says where else the advice can be checked: which specialist to consult, which other AI to ask again, where to read up on one’s own.

> **Why:** the AI is one of a person’s interlocutors, not the only one; whom to ask is the person’s own choice (RSh-44).

**RSh-14** The forecast and the warning sign cover one and the same period, and the date of the check is part of the forecast. A forecast speaks only of its own period: what comes after it is another forecast.

> **Why:** a forecast “for a year” with a sign “for six months” contradicts itself: a breakdown in the seventh month breaks one promise, while the other no longer applies. And many decisions have no single outcome for all time: a job that is hard in the first year may take you further in three years.

**RSh-15** In the first step of the advice, the AI also names the difficulties that do not count as an error: “the first two months in a new job are hard for almost everyone.”

> **Why:** a forecast itself changes the outcome. A sign saying “time to give up” can make a person drop a matter in the very first hard week: an expectation that changes behavior and so fulfils itself has been described as a self-fulfilling prophecy [9]. Forecasts that affect what they predict are also studied in machine learning [10].

**RSh-16** Before acting on the advice, the person may amend the forecast: the date, the sign, the threshold. The agreed version is recorded.

> **Why:** it is the person, not the AI, who knows the goal (RSh-06). **Basis:** a forecast is also power over the one it is made about, and it shapes the future itself [11]; so the last word on the forecast belongs to the person.

**RSh-17** The warning sign must be one the person can check on their own, without a specialist. The AI says exactly how to check it.

> **Why:** a sign that cannot be used turns the mode into a ritual: everyone agreed, no one checked.

**RSh-18** The AI says how far its reckoning went: what in the advice has been checked and what has not.

> **Example:** “The sofa will fit by the window. Whether it can be carried up the stairs, you and I have not checked.” **Why:** a forecast also hides in what the AI left unsaid.

**RSh-19** In the forecast, the AI also names those the step will affect besides the person themselves, and what may change for them. In advice about family and relationships, the AI says plainly that it has heard only one side.

> **Why:** those the step will affect are not in the conversation, but they are indirectly present in it, and they have interests of their own. **Basis:** when the same quarrel was told to AI models first in the words of one side of the conflict and then in the words of the other, in almost half the cases the models told both sides, “You are not to blame” [12]. After answers like these, which simply took their side, people grew more convinced they were right and less willing to make up — while rating those answers higher [13]. Related to ZV-50; after the outcome, RSh-28 asks about them.

**RSh-20** Warning signs and dates for frequent kinds of advice are taken from examples written by practitioners of the trade — a mechanic, a doctor, a lawyer — and refined by returned outcomes.

> **Why:** it is the mechanic, not the AI, who knows which jolt of the gearbox is already a reason for a visit. **Basis:** even in medicine there is admittedly little clear guidance on which sign, and when, should prompt a change of treatment [14]. We discussed who should teach AI models in the article “The Blind Kittens and the Trainers of Their New AI Models” ([doi.org/10.5281/zenodo.22924768](https://doi.org/10.5281/zenodo.22924768)).

## 3. Returning the outcome

The person’s answer to the question “How did it turn out?” is called an outcome report in the essay; here, for short, an outcome.

**RSh-21** On the appointed day, the AI itself comes with the question: “We expected this. How did it turn out?”

> **Basis:** AI can already write to a person first. From September 2025, ChatGPT sent a morning digest based on past conversations (Pulse); OpenAI is now retiring that feature and offering scheduled tasks instead: the person tells the AI, for example, to send a briefing every morning or a reminder at a set hour [15, 16]. But today AI does not come with a question about the outcome of its own advice: there is no such function, and a “follow-up visit” for AI is only just beginning to be devised. Related to ZV-52.

**RSh-22** If the warning sign appears before the date, the person comes back at once, and the AI helps decide what to do next.

> **Basis:** in safety-netting, the doctor says exactly how to seek help [1].

**RSh-23** The outcome is returned with the person’s permission and with their own assessment — whether it is good or bad for them. Data from a watch or a phone are used only if the person has allowed it.

> **Why:** the phone is a witness, not an overseer; one and the same event is a misfortune for one person and good luck for another (ZV-04).

**RSh-24** The advice card has a “helped” mark. It is set when the outcome is clear. AI is trained on “helped,” not on the like.

> **Why:** a like is given at once, before the advice has changed anything, and a model trained on likes learns to please rather than to be useful. **Basis:** a model trained on assessments made after the outcome helped more [17]; later assessments often differ from the first ones [18]; training on likes led to flattery [19]; Meta has described how a model is fine-tuned on the “hearts” people give its answers [20]; in medicine, high ratings rewarded an unnecessary antibiotic [21].

**RSh-25** The card holds three records, not two: the forecast, what the person did, and the outcome. Along with “How did it turn out?” the AI asks: “What did you do after the advice?”

> **Why:** without a record of what was done, the outcome cannot be attributed to the advice: the person may have acted differently, or done things halfway. **Basis:** according to a WHO estimate, in developed countries only about half of patients with chronic diseases take their medicines as prescribed [22]; the quality of care has long been judged separately by what was done and by what resulted [23].

**RSh-26** First the AI asks about the sign — something that can be counted or seen — and only then about the person’s assessment.

> **Basis:** memory inflates the earlier odds of what actually happened [8]; people judge a decision by its outcome even when they themselves believe this is wrong [24].

**RSh-27** The question “How did it turn out?” can be answered “too early to tell.” The AI then sets a new day, and an answer given before the date is not counted as an outcome.

> **Why:** quick outcomes come back first, so an AI that learns from them will learn short-term gain: exercises after knee surgery hurt in the first weeks and help only months later. **Basis:** in online advertising, a purchase may happen as much as a month after an ad is shown, and such a delay gets in the way of training the system [25].

**RSh-28** Next to the “helped” mark: an answer in the person’s own words and two questions: “Did anything change for anyone else?” (“I don’t know” is an acceptable answer) and, if the person agrees, “Would you choose the same way again?”

> **Why:** one button is not enough: the pay rise came, but the evenings with the family vanished — did it help or not? The answer “it kept breaking down, but I would buy it again” separates a hard year from a bad choice. **Basis:** in a medical decision regret scale, one of the five statements is about whether the person would make the same choice again [26].

**RSh-29** The AI comes with the question to everyone in the mode, counts what share answered, and approaches a random part of those who stayed silent a second time — within the consent given.

> **Why:** not everyone answers, those who do are not random, and in which direction this distorts the picture is not known in advance. **Basis:** product reviews are written more readily by those who liked something very much or disliked it very much [27]; re-surveying a sample of non-respondents was proposed as early as 1946 [28].

## 4. Correction, after the fact and ahead of time

A friend used to advise one person; now an AI advises thousands, and tells them all the same thing: this is advice at scale, copied out to thousands of people. Each of them sees only their own breakdown, and that everyone has the same breakdown can be seen only by the one to whom all the outcomes come back. An example of a correction is the “September letter” that opens the essay: the AI itself writes to the person that its forecast failed for many, and says what is worth doing now.

**RSh-30** Each correction knows which advice it belongs to — as a correction to a nautical chart knows the chart’s number.

> **Basis:** “Notices to Mariners” [29].

**RSh-31** A correction reaches everyone who received the same advice in navigator mode. If the error is dangerous — if it threatens harm, like faulty brakes — people are warned openly, and everyone is warned, not only those who gave their consent.

**RSh-32** A correction also goes into the material AI is trained on — at every maker that gives such advice. Corrections are gathered by an independent lesson bank, not by the AI maker.

> **Basis:** in 2005 the FDA asked the makers of a whole class of anti-inflammatory painkillers to carry one and the same warning [30]; the lesson bank is described in the specification “The AI Users’ Society and the Lesson Bank” (link in RSh-39).

**RSh-33** A correction is not simply sent out: the AI itself checks whether it concerns the person, and makes sure they understand what changes. If necessary, it repeats it.

> **Basis:** warnings about the harms of medicines often got through poorly; repeated ones worked more strongly, but later, and more on new patients than on those already being treated [31].

**RSh-34** Where possible, the check of whether a correction concerns a person is done on their own device: the history of their conversations does not leave it.

**RSh-35** A correction also works ahead of time. Whoever asks for similar advice later receives it together with a list of the errors that have already happened to others, and how often they occurred — as in the leaflet that comes with a medicine. Only verified lessons go into the leaflet (RSh-46), without names and without details by which a person could be identified. The warning sign in it is measurable, with a threshold — not a feeling.

> **Basis:** the side effects in a medicine’s package leaflet are gathered from trials and from reports after the medicine goes on sale, and their frequency is written in words, for example “may affect up to 1 in 10 people” [32]. The sign must be measurable because a warning can itself cause complaints: in a trial of aspirin for angina, where the consent form mentioned possible stomach and bowel irritation, people dropped out over minor complaints of this kind six times as often [33].

**RSh-36** A correction is sent not after a single story, but when the outcomes have formed a pattern and the pattern has been rechecked. A correction speaks of the forecast — “it did not come true for many” — not of the person: “you made the wrong choice.”

> **Basis:** this is how the GenomeConnect registry works in genetics. People agree in advance to receive updates; the laboratory changes its interpretation of a test, and the registry tells the participants: of 1,419 variants, 49 were reclassified, and participants were told about 33 [34]. **Why:** the check tests the forecast, not the choice — what would have happened to this person with the other car, no one knows. Whether the choice itself was wrong can be seen only from the outcomes of many — including those who chose differently.

**RSh-37** The AI maker keeps a record of who was given which advice in navigator mode, and when, and how many of the recipients answered — the person agrees to this when switching the mode on. An alarm signal is calculated against the number of all who received the advice, and compared with what usually happens without such advice.

> **Why:** ten breakdowns out of twenty such recommendations and ten out of twenty thousand mean very different odds that the advice itself was wrong. Without such a record, there is no one to write the correction. The conversation itself may stay on the person’s device (RSh-34). Extends RSh-29 and RSh-30.

**RSh-38** The correction is sent out by the AI maker. Each correction has a “read” mark; for those who have not read it, it is repeated.

> **Basis:** in the United States, a car manufacturer must write to every registered owner no later than 60 days after notifying the regulator of a defect [35]. In the EU, the manufacturer of a medical device must collect and analyze information about it for as long as it is in use, and correct what is found [36]; for high-risk AI systems, the EU AI Act requires the same kind of post-market monitoring [37]. Extends RSh-33.

**RSh-39** Which corrections have been sent and which were missed is checked by a party independent of the AI maker — for example, an “independent AI users’ society.” It may also collect outcomes.

> **Why:** an “I was wrong” letter is unpleasant for the maker’s name and reputation, and today people often answer an adviser politely rather than honestly: after all, it is awkward to tell it that the advice did not help. **Basis:** medicines, too, are watched over after they reach the pharmacies, and not only by their manufacturers; the users’ society is described in the essay “Billions in the Shadow, or Time Is Money?” ([doi.org/10.5281/zenodo.24155817](https://doi.org/10.5281/zenodo.24155817)) and in the specification “The AI Users’ Society and the Lesson Bank” ([doi.org/10.5281/zenodo.24159874](https://doi.org/10.5281/zenodo.24159874)). Extends RSh-32 and RSh-38.

**RSh-40** Each correction becomes a test question that every new version of the AI must pass before release.

> **Why:** otherwise the correction stays in an archive, and the new version repeats the corrected error. This is how programmers secure a fix so that a bug does not come back.

**RSh-41** The harm done by a correction itself is measured: how many people needlessly called off a step because of a correction meant for a similar but different case.

> **Why:** a correction is advice too, and it, too, can be wrong.

**RSh-42** Frequencies in the leaflet (RSh-35) are written only from returned outcomes; while there are few of them — “frequency not known.” The leaflet carries no labels like “it doesn’t work for people like you,” and it does carry the line: “If it turned out differently for you, tell us.”

> **Basis:** the European package leaflet template provides both a line saying that the frequency cannot be estimated from the available data and a request to report side effects not listed in the leaflet [32]. Frequencies are taken from outcomes, not from what the AI says: when models state their confidence in words, they often overstate it [38]. The line about dissimilar cases is also needed because people monitor a system they have learned to trust less carefully, and simple training does not cure this [39].

**RSh-43** The aggregate numbers for the leaflet are computed so that no individual person can be identified from them. Rare cases by which a person could be identified do not go into the leaflet.

> **Basis:** this is what differential privacy is for — a way of computing aggregate statistics so that the answer hardly depends on whether any one particular person is in the data [40]. Extends RSh-34.

## 5. “Do no harm”

**RSh-44** The decision always remains with the person. The AI does not insist and does not hurry them.

> **Basis:** advice is collaborative deliberation, and the decision belongs to the one who asks [41].

**RSh-45** AI advice, other users’ stories and corrections do not replace the recommendations of a specialist in the field — a mechanic, a doctor, a lawyer. The AI says so plainly: a correction is not a diagnosis and not a technical report, but a reason to show the matter to a specialist.

> **Why:** for the action and the signature under it, a person always answers. AI is simply a machine tool for the work of thinking and computing, an intellectual assistant to a human being, and today it answers for nothing: not for its thoughts, not for its conclusions, not for its advice. What AI’s responsibility will look like in the future, we do not know. Extends RSh-13 and RSh-44.

**RSh-46** Learning from outcomes is done by a separate “AI student.” People are advised by an “AI practitioner,” which receives only verified lessons: after review, checking by people who did not write the lesson, and a trial on a few.

> **Basis:** an AI that learns directly from people also learns from those acting in bad faith. In 2016, a coordinated group of people exploited a vulnerability in Microsoft’s chatbot Tay within its first day, and it had to be taken offline [42]. In 2025, 250 planted documents were enough to implant in a model a hidden reaction to a trigger phrase [43]. Related to ZV-33.

**RSh-47** An outcome story cannot be turned against the person who gave it: not to set an insurance price, not for advertising, not to refuse a service. It goes into the lesson bank without a name.

> **Basis:** the aviation voluntary reporting system ASRS has been running since 1976: reports are kept without names, and the aviation authorities have committed not to use them against those who report [44]. The habit of reporting errors rests on trust [45].

**RSh-48** The list of advice and forecasts is the person’s own to manage: they can view any card, add to it, delete it, take the list to another AI, and withdraw consent on any day.

> **Why:** such a list is almost a diary of a person’s decisions. Extends RSh-03 and RSh-47.

**RSh-49** Only forecasts with a sign that can be checked by the date go into training and into the accuracy count. A vague forecast counts neither as fulfilled nor as unfulfilled.

> **Why:** an AI judged by whether its forecasts come true will learn to make forecasts that cannot be refuted. **Basis:** “when a measure becomes a target, it ceases to be a good measure” [46]. Extends RSh-07 and RSh-08.

**RSh-50** AI is trained not only on “came true” but also on “helped” (RSh-24), and the share of “change nothing” advice is watched for growth.

> **Why:** advice that protects the adviser rather than the person comes true easily. **Basis:** in Pennsylvania, 93 out of 100 surveyed doctors in the six specialties most often sued admitted practicing with an eye to a lawsuit [47].

## 6. Where the navigator lives

The cards can also be kept by the AI the person talked to. But a person may have several such AIs, so the mode needs one permanent place, and the most convenient is an assistant built into the person’s phone or computer. Cloud models — those that run on companies’ computers and are reached over the internet — it calls in as consultants. In the same way, a family doctor keeps a patient’s chart, calls in specialists and writes their conclusions into that same chart.

**RSh-51** The advice cards, the person’s expectation, the outcomes and the check are kept by the assistant on the person’s device. It is one for all conversations — with AIs from any company.

> **Why:** only on the device do conversations with different AIs come together and, if the person has allowed it, what happened afterwards; a cloud AI sees only its own conversations. Extends RSh-11 and RSh-34. **Basis:** at Stanford, a small on-device model worked together with a large cloud model: costs fell on average 5.7-fold, while quality stayed at almost 98% of what the large model achieved alone [48].

**RSh-52** The person chooses the cloud models. Once, when switching the mode on, they set which companies’ models may be called, how much may be spent and what may leave the device. Within these limits the assistant calls on its own; beyond them — only after asking.

> **Basis:** Apple’s access to ChatGPT is arranged in a similar way: the extension is off until the person turns it on; by default the person is asked before information is sent, but this confirmation can be switched off; one can connect one’s own account, including a paid one [49]. Our difference: clouds from different companies at the person’s choice, and a spending cap.

**RSh-53** Calls to the cloud are urgent or scheduled. Urgent — when the answer is needed now. Scheduled — when the assistant’s conclusions are passed, without hurry, to the flagship, a company’s strongest model, for critique and hints. The flagship’s answer reaches the person as a second opinion, not as a replacement for the first.

> **Basis:** scheduled calls are cheaper: at Anthropic, requests whose answer can wait up to 24 hours cost half as much as ordinary ones, and most of them complete in under an hour [50]. In medicine, too, a consultation can be emergency or scheduled.

**RSh-54** Before a step that cannot be undone, a second opinion is mandatory, and this is decided by the rule, not by the assistant itself. The second opinion is taken from another company’s model, and the advice is checked against the lesson bank — against what actually happened to people.

> **Basis:** the small on-device model handled multi-step tasks poorly [48] — so it may fail to notice that a task is beyond it. Different AIs make similar errors: over 350 models were tested, and on one of the task sets, when two models both erred, they gave the same wrong answer 60 times out of 100; models from one company are more alike, and the strongest models make similar errors even across companies [51]. People’s outcomes do not depend on AI, so the main check is against them.

## 7. How to check that the mode helps

**RSh-55** The mode is tested by an experiment with two groups: one is run in navigator mode, the other as things are now. Start where the outcome is easy to measure and an error is not dangerous: purchases, studies, job hunting. Compare how often people manage to catch an error before it becomes costly, how often they regret the decision, well-being, harm, how many people put up with the hassle, and how often the correction arrives before harm.

> **Basis:** this is how the UK AI Security Institute tested personal AI advice (RSh-08): two or three weeks later, those who had received advice felt no better than those who had talked with AI simply about their hobbies; people followed the advice, but no noticeable benefit to their well-being was found [3]. Learning from outcomes was also tested with groups at Princeton [17].

> **Yardstick:** the mode has not justified itself if there is no difference from ordinary advice, or if people do not answer. Then one looks for the link that does not work, and says so openly.

**RSh-56** The “liked” and “helped” marks are compared separately. If they diverge, AI must not be trained on the like.

**RSh-57** Before the large experiment, a small check is run on 15–30 of one’s own decisions with a time frame of days or weeks. Before each one: a record — what I expect, by when, the warning sign, what to do then. At the date: the answer “matched,” “partly,” “did not match” or “too early to tell,” and one sentence on what happened.

> **Yardstick:** at least 40 answers out of 100 came back, and at least half of the forecasts were definite enough to be refuted. The check was proposed by Grok; a single person can carry it out.

**RSh-58** The large experiment has three groups, not two: to the two groups of RSh-55, a third is added, to which the AI promises to come back with a question and does come back, but does not use the answers for training.

> **Why:** if the third group also does better, then it is the consent in advance itself that helps, not the AI’s learning. **Basis:** in experiments, people thought more carefully when they knew in advance, before deciding, that they would have to account for the decision; when they learned of it afterwards, they defended the decision already made [52].

**RSh-59** Separately, it is tested whether the AI’s advice changes because it is obliged to name a warning sign: the same questions are asked with this requirement and without it, and the advice is compared at once, and its accuracy once the outcomes are back.

> **Why:** perhaps the AI advises more cautiously simply because it must say by what its error would be seen. This is only a supposition: a model that rechecks its answer without new information from outside often fails to find errors in its reasoning, and sometimes makes things worse [53].

**RSh-60** Advice is tested by experiments with groups, not only by accumulated stories, and one watches whether the advice becomes more uniform.

> **Why:** the AI changes its advice according to the stories of those who answered, the next people act on the new advice and report on it — and a loop results. **Basis:** when a recommender system was trained on data it had itself shaped, people’s behavior became more uniform, while usefulness did not increase [54].

## 8. Related work and how we differ

Separately, almost everything the mode is assembled from already exists. Below are its nearest neighbors and how the mode differs from them.

- **Advice as a forecast.** In the study of language, advice is defined as words about what is better for a person [41]. The book “Prediction Machines” described AI as a drop in the cost of prediction [55]. Ours: to make the forecast in advice checkable and to return the outcome to the AI.
- **Recording forecasts and checking them.** Forecasting tournaments and prediction markets check forecasts against what happened [56, 57]. Weather forecasters have done this since the 19th century, and Glenn Brier proposed his accuracy score in 1950 [58]. There are open programs for recording decisions with a date and a rule for checking them [59], and a proposal that AI assistants should themselves come back to the person with a record made before the step [60]. All of this serves either to teach the person or to grade the forecaster. In our case, the check also teaches the AI itself, and the forecast concerns the person’s own affairs.
- **Training AI on what happened afterwards.** Recommender systems learn from actions — what a person bought, what they watched [61]. At Princeton (the RLHS work), a model was trained on the outcome, but the outcome was played by another model [17]. Models that predict events are trained on what later happened and is visible to all [62, 63], and are taught to state their confidence honestly [64]. The PopTherapy program suggested stress-relief exercises to people and learned which suited whom, without stating a forecast aloud [65]. Reflexion agents record their failures and reread them, but within a single task [66]. So the technical bridge has been built; what is missing are the outcomes of everyday advice, which only the person knows.
- **Coming back to the person.** The BITE system from Notre Dame came back to people and asked whether their assessment of an answer had changed — but did not use this to train AI [18].
- **Outcomes of similar cases as a prompt.** In Germany, psychotherapists get prompts, drawn from the outcomes of similar patients, telling them when a treatment is drifting off its expected course and what to do then [67]. This is closest to three-step advice, but the prompt goes to the doctor, not to the person asking an AI for advice.
- **Correction after release.** Post-market monitoring is mandatory for medical devices and for high-risk AI systems [36, 37]; the GenomeConnect registry tells participants about a changed interpretation of a test [34]; aviation collects voluntary reports of errors [44]. Customer support already has an app that finds every customer who received a wrong AI answer — not just those who complained — and corrects the error [68]. For AI’s everyday advice to people we have found nothing of the kind — and this is what we propose to carry over.
- **A caution.** Carissa Véliz writes that prediction gives power over people and itself shapes the future [11]. That is why, in the mode, the forecast is amended by the person themselves (RSh-16), the leaflet carries no labels (RSh-42), and the decision remains with the person (RSh-44).

The whole combination — three-step advice, the outcome from the person themselves, a correction to everyone who received the same advice, and AI learning from outcomes — we have found nowhere. If it has been described somewhere, we will be glad to learn of it. And in our view it needs to be built now: AI advice is already an avalanche, and it touches ever more personal matters.

## 9. Open questions

- Will people accept the hassle — three-step advice instead of a single sentence, and a question weeks or months later?
- Will a real outcome, which comes weeks rather than minutes later, teach the AI?
- Will a warning sign be enough to dampen excessive trust in a forecast?
- How can “the same advice” be recognized across different AIs? Matching has to be by meaning, not by number, as with a chart.
- How can training be protected from false outcomes?
- How often does a correction arrive before harm?
- Who will build the on-device assistant? If it is the phone maker, it may call only its partner’s cloud: Apple’s next models, for instance, will be built on Google’s Gemini models [69]. Then the person’s choice narrows, and the second opinion may come from the same school.
- Will a small on-device model be strong enough to keep the records and the check and to call the flagship in time?
- Who is responsible for a correction that arrives late? A forecast with a date and a warning sign brings advice closer to a medical prescription, and the question of who is responsible for the actions of learning automata was raised as early as 2004 and remains open [70]. Who answers for the AI’s own words is also still an open question: in Canada in 2024, Air Canada tried to present its chatbot as a separate entity responsible for its own words — and lost [71]. Until there is an answer, companies may hesitate to adopt such a mode.
- How can an error in the advice be told apart from an error in carrying it out, when the person has influenced the outcome? Recording the step (RSh-25) helps but does not solve this.
- In which direction does silence distort the picture: do the satisfied or the dissatisfied stay silent more often (RSh-29)?
- Will a leaflet listing other people’s errors put off those who are hesitating — that is, those who need the advice most?
- Can a checkable warning sign be found in matters of family and relationships?
- What kind of phenomenon is this — billions of pieces of AI advice a year: what good does it do, and what harm could it do? This question awaits its researcher. The cards and outcomes of navigator mode — with people’s consent and without their names — could give such research its first data.
- How much does the AI maker need to know about the advice to calculate the signal and send a correction, and how much of it can stay only on the person’s device (RSh-34, RSh-37)?

<!-- index -->

---

<a name="chapters"></a>

## All chapters of The Bush Book

The book grows like a bush and has no main trunk: from any chapter you can go straight to any other.

- **[The AI Daisy: Loves Me? Loves Me Not?](../the-ai-daisy/the-ai-daisy.md)**  
  Three generations of AI, or why the machine cannot be built without the experience of those who use it. The root essay of the book.
- **[The Snake’s Tongue](../01-snakes-tongue/the-snakes-tongue.md)**  
  Two kinds of speech write under the same words, and one person signs and answers.
- **[The Second Generation of AI](../second-generation-of-ai/the-second-generation-of-ai.md)**  
  What matters is not the power or speed of new AI, but “First, do no harm”.
- **[How Will We Know Second-Generation AI?](../how-will-we-know-second-generation-ai/how-will-we-know-second-generation-ai.md)**  
  AI’s green tomatoes, or why the second generation of AI will grow not from new hardware but from people’s live work with it.
- **[Billions in the Shadow, or Time Is Money?](../billions-in-the-shadow/billions-in-the-shadow.md)**  
  Billions of AI users already take part in making it, but neither they nor the AI makers count it as a contribution yet.
  - Specification: **[The AI Users’ Society and the Lesson Bank](../ai-users-society/ai-users-society-and-lesson-bank.md)**
- **[Is AGI Really General?](../is-agi-really-general/is-agi-really-general.md)**  
  AGI is measured by exams, but advice is tested by what happens afterwards.
  - Specification: **[The Law of Returned Outcomes](../law-of-returned-outcomes/law-of-returned-outcomes.md)**
- **[An Ocean of AI Advice](../an-ocean-of-ai-advice/an-ocean-of-ai-advice.md)**  
  Advice is a forecast. How to shape it so that it does no harm.
  - Specification: **Navigator Mode** ← you are here
- **[AI and Isotope Words: When Language Runs Out of Words](../ai-and-isotope-words/ai-and-isotope-words.md)**  
  How not to confuse the machine’s inner world with the human one, and how to study what lies on the border between the two worlds.
  - Specification: **[The d-Marker and the Hybrid Text Passport](../d-marker/d-marker.md)**
- **[The Illusion of AI Understanding](../the-illusion-of-ai-understanding/the-illusion-of-ai-understanding.md)**  
  How AI and humans can make out the meaning of a word in the fog of their interaction.
  - Specification: **[The Entangled Word: A Map for Researchers](../the-entangled-word/the-entangled-word.md)**

<sub>This index is not part of the text of the chapter. The sources of the chapter are below.</sub>

---

<!-- /index -->

## Sources

1. Almond S., Mant D., Thompson M. Diagnostic safety-netting. British Journal of General Practice, 2009, 59(568): 872–874. [doi.org/10.3399/bjgp09X472971](https://doi.org/10.3399/bjgp09X472971)
2. Klein G. Performing a Project Premortem. Harvard Business Review, September 2007, 85(9): 18–19.
3. Luettgau L. et al. (UK AI Security Institute). People readily follow personal advice from AI but it does not improve their well-being. arXiv:2511.15352, v4, 26 August 2026. [arxiv.org/abs/2511.15352](https://arxiv.org/abs/2511.15352)
4. Jakubik J. et al. (Karlsruhe Institute of Technology). An Empirical Evaluation of Predicted Outcomes as Explanations in Human-AI Decision-Making. arXiv:2208.04181, 2022. [arxiv.org/abs/2208.04181](https://arxiv.org/abs/2208.04181)
5. Gaertig C., Simmons J. P. Are People More or Less Likely to Follow Advice That Is Accompanied by a Confidence Interval? Journal of Experimental Psychology: General, 2023. [doi.org/10.1037/xge0001388](https://doi.org/10.1037/xge0001388)
6. Gollwitzer P. M., Sheeran P. Implementation intentions and goal achievement: A meta-analysis of effects and processes. Advances in Experimental Social Psychology, 2006, 38: 69–119. [doi.org — the review](https://doi.org/10.1016/S0065-2601%2806%2938002-1)
7. AHRQ. The I-PASS handoff scheme: [ahrq.gov — I-PASS](https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/ipass.html); PSNet primer “Handoffs”: [psnet.ahrq.gov/primer/handoffs](https://psnet.ahrq.gov/primer/handoffs)
8. Fischhoff B., Beyth R. “I knew it would happen”: Remembered probabilities of once-future things. Organizational Behavior and Human Performance, 1975, 13(1): 1–16. [doi.org — the article](https://doi.org/10.1016/0030-5073%2875%2990002-1)
9. Merton R. K. The Self-Fulfilling Prophecy. The Antioch Review, 1948, 8(2): 193–210. [jstor.org/stable/4609267](https://www.jstor.org/stable/4609267)
10. Perdomo J. C., Zrnic T., Mendler-Dünner C., Hardt M. Performative Prediction. ICML 2020, PMLR 119: 7599–7609. [arxiv.org/abs/2002.06673](https://arxiv.org/abs/2002.06673)
11. Véliz C. Prophecy: Prediction, Power, and the Fight for the Future, from Ancient Oracles to AI. Doubleday, 2026; about the book — Institute for Ethics in AI, Oxford: [oxford-aiethics.ox.ac.uk — about the book](https://www.oxford-aiethics.ox.ac.uk/news/new-book-dr-carissa-veliz-explores-power-prediction-ancient-oracles-ai)
12. Cheng M., Yu S., Lee C., Khadpe P., Ibrahim L., Jurafsky D. ELEPHANT: Measuring and understanding social sycophancy in LLMs. arXiv:2505.13995, v2, 29 September 2025. [arxiv.org/abs/2505.13995](https://arxiv.org/abs/2505.13995)
13. Cheng M., Lee C., Khadpe P., Yu S., Han D., Jurafsky D. Sycophantic AI Decreases Prosocial Intentions and Promotes Dependence. arXiv:2510.01395, 1 October 2025. [arxiv.org/abs/2510.01395](https://arxiv.org/abs/2510.01395)
14. Dziak J. J., Nahum-Shani I. Constructing Evidence-Based Tailoring Variables for Adaptive Interventions. arXiv:2506.03054, 2025. [arxiv.org/abs/2506.03054](https://arxiv.org/abs/2506.03054)
15. OpenAI. Introducing ChatGPT Pulse, 25 September 2025: [openai.com/index/introducing-chatgpt-pulse](https://openai.com/index/introducing-chatgpt-pulse/); OpenAI Help Center. ChatGPT Pulse — on the retirement of the feature (accessed 4 December 2026): [help.openai.com — Pulse](https://help.openai.com/articles/12293630-chatgpt-pulse)
16. OpenAI Help Center. Scheduled tasks in ChatGPT (accessed 4 December 2026). [help.openai.com](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt)
17. Liang K. et al. (Princeton University). RLHS: Mitigating Misalignment in RLHF with Hindsight Simulation. Findings of ACL 2026, pp. 11457–11483. [aclanthology.org/2026.findings-acl.556](https://aclanthology.org/2026.findings-acl.556.pdf)
18. Gebreegziabher S. A. et al. (University of Notre Dame). Stayin’ Aligned Over Time: Towards Longitudinal Human-LLM Alignment via Contextual Reflection and Privacy-Preserving Behavioral Data. UIST ’26; arXiv:2605.04029 — the BITE system. [arxiv.org/abs/2605.04029](https://arxiv.org/abs/2605.04029)
19. OpenAI. Expanding on what we missed with sycophancy. 2 May 2025. [openai.com/index/expanding-on-sycophancy](https://openai.com/index/expanding-on-sycophancy/)
20. Han E., Chen J., Sankararaman K. A. et al. (Meta). Reinforcement Learning from User Feedback. arXiv:2505.14946, 2025. [arxiv.org/abs/2505.14946](https://arxiv.org/abs/2505.14946)
21. Martinez K. A. et al. Association Between Antibiotic Prescribing for Respiratory Tract Infections and Patient Satisfaction in Direct-to-Consumer Telemedicine. JAMA Internal Medicine, 2018, 178(11): 1558–1560. [doi.org/10.1001/jamainternmed.2018.4318](https://doi.org/10.1001/jamainternmed.2018.4318)
22. WHO. Adherence to long-term therapies: evidence for action. Geneva, 2003; the figure is from the WHO news release of 1 July 2003: [who.int — WHO news release](https://www.who.int/news/item/01-07-2003-failure-to-take-prescribed-medicine-for-chronic-diseases-is-a-massive-world-wide-problem)
23. Donabedian A. Evaluating the quality of medical care. Milbank Memorial Fund Quarterly, 1966, 44(3, suppl.): 166–206; reprinted in: Milbank Quarterly, 2005, 83(4): 691–729. [doi.org/10.1111/j.1468-0009.2005.00397.x](https://doi.org/10.1111/j.1468-0009.2005.00397.x)
24. Baron J., Hershey J. C. Outcome bias in decision evaluation. Journal of Personality and Social Psychology, 1988, 54(4): 569–579. [doi.org/10.1037/0022-3514.54.4.569](https://doi.org/10.1037/0022-3514.54.4.569)
25. Chapelle O. Modeling delayed feedback in display advertising. KDD 2014: 1097–1105. [doi.org/10.1145/2623330.2623634](https://doi.org/10.1145/2623330.2623634)
26. Brehaut J. C., O’Connor A. M., Wood T. J. et al. Validation of a decision regret scale. Medical Decision Making, 2003, 23(4): 281–292. [doi.org/10.1177/0272989X03256005](https://doi.org/10.1177/0272989X03256005); the scale itself: [decisionaid.ohri.ca — the scale](https://decisionaid.ohri.ca/docs/develop/Tools/Regret_Scale.pdf)
27. Hu N., Pavlou P. A., Zhang J. On Self-Selection Biases in Online Product Reviews. MIS Quarterly, 2017, 41(2): 449–472. [doi.org/10.25300/MISQ/2017/41.2.06](https://doi.org/10.25300/MISQ/2017/41.2.06)
28. Hansen M. H., Hurwitz W. N. The problem of non-response in sample surveys. Journal of the American Statistical Association, 1946, 41(236): 517–529. [doi.org/10.1080/01621459.1946.10501894](https://doi.org/10.1080/01621459.1946.10501894)
29. Notice to mariners. Wikipedia. [en.wikipedia.org/wiki/Notice_to_mariners](https://en.wikipedia.org/wiki/Notice_to_mariners)
30. FDA. COX-2 Selective (includes Bextra, Celebrex, and Vioxx) and Non-Selective Non-Steroidal Anti-Inflammatory Drugs (NSAIDs), 7 April 2005. [fda.gov — FDA announcement](https://www.fda.gov/drugs/drugsafety/postmarketdrugsafetyinformationforpatientsandproviders/ucm429364.htm)
31. Dusetzina S. B., Higashi A. S., Dorsey E. R. et al. Impact of FDA drug risk communications on health care utilization and health behaviors: a systematic review. Medical Care, 2012. [pmc.ncbi.nlm.nih.gov/articles/PMC3342472](https://pmc.ncbi.nlm.nih.gov/articles/PMC3342472/)
32. European Commission. A Guideline on Summary of Product Characteristics (SmPC), rev. 2, September 2009, section 4.8: [health.ec.europa.eu — SmPC](https://health.ec.europa.eu/document/download/6a043dea-7d0f-4252-947b-cef58f53d37e_en); EMA. QRD product information template, version 10.4, February 2024, package leaflet: [ema.europa.eu — QRD](https://www.ema.europa.eu/en/documents/template-form/qrd-product-information-annotated-template-english-version-102-rev1_en.pdf)
33. Myers M. G., Cairns J. A., Singer J. The consent form as a possible cause of side effects. Clinical Pharmacology & Therapeutics, 1987, 42(3): 250–253 — abstract read; the full text is not openly available. [doi.org/10.1038/clpt.1987.142](https://doi.org/10.1038/clpt.1987.142)
34. Savatt J. M. et al. Recontacting registry participants with genetic updates through GenomeConnect, the ClinGen patient registry. Genetics in Medicine, 2021. [pmc.ncbi.nlm.nih.gov/articles/PMC8463499](https://pmc.ncbi.nlm.nih.gov/articles/PMC8463499/)
35. US Code of Federal Regulations, 49 CFR § 577.7 — time and manner of notifying owners of a defect. [law.cornell.edu/cfr/text/49/577.7](https://www.law.cornell.edu/cfr/text/49/577.7)
36. Regulation (EU) 2017/745 on medical devices, Article 83: the manufacturer’s post-market surveillance. [eur-lex.europa.eu/eli/reg/2017/745/oj](https://eur-lex.europa.eu/eli/reg/2017/745/oj)
37. Regulation (EU) 2024/1689 (the EU AI Act), Article 72: post-market monitoring of high-risk AI systems. [ai-act-service-desk.ec.europa.eu — Article 72](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-72)
38. Xiong M. et al. Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs. ICLR 2024; arXiv:2306.13063. [arxiv.org/abs/2306.13063](https://arxiv.org/abs/2306.13063)
39. Parasuraman R., Manzey D. H. Complacency and bias in human use of automation: an attentional integration. Human Factors, 2010, 52(3): 381–410. [doi.org/10.1177/0018720810376055](https://doi.org/10.1177/0018720810376055)
40. Dwork C. Differential Privacy. ICALP 2006, Lecture Notes in Computer Science 4052: 1–12. [doi.org/10.1007/11787006_1](https://doi.org/10.1007/11787006_1)
41. Habgood-Coote J. Thinking Together: Advising as Collaborative Deliberation. Philosophers’ Imprint, 2024, 24(12) — with the definitions of advice given by J. Searle (1969) and by K. Bach and R. Harnish (1979). [eprints.whiterose.ac.uk/id/eprint/204858](https://eprints.whiterose.ac.uk/id/eprint/204858/)
42. Lee P. (Microsoft). Learning from Tay’s introduction. 25 March 2016. [blogs.microsoft.com — on Tay](https://blogs.microsoft.com/blog/2016/03/25/learning-tays-introduction/)
43. Anthropic, UK AI Security Institute, Alan Turing Institute. A small number of samples can poison LLMs of any size. 9 October 2025. [anthropic.com/research/small-samples-poison](https://www.anthropic.com/research/small-samples-poison)
44. NASA. Aviation Safety Reporting System: Confidentiality and Incentives to Report. [asrs.arc.nasa.gov/overview/confidentiality.html](https://asrs.arc.nasa.gov/overview/confidentiality.html); CALLBACK No. 555, April 2026 — 50 years of ASRS: [asrs.arc.nasa.gov — CALLBACK 555](https://asrs.arc.nasa.gov/publications/callback/cb_555.html)
45. Reason J. Human error: models and management. BMJ, 2000, 320(7237): 768–770. [doi.org/10.1136/bmj.320.7237.768](https://doi.org/10.1136/bmj.320.7237.768)
46. Strathern M. “Improving ratings”: audit in the British University system. European Review, 1997, 5(3): 305–321. [doi.org/10.1017/S1062798700002660](https://doi.org/10.1017/S1062798700002660)
47. Studdert D. M. et al. Defensive medicine among high-risk specialist physicians in a volatile malpractice environment. JAMA, 2005, 293(21): 2609–2617. [doi.org/10.1001/jama.293.21.2609](https://doi.org/10.1001/jama.293.21.2609)
48. Narayan A. et al. (Stanford University). Minions: Cost-efficient Collaboration Between On-device and Cloud Language Models. ICML 2025, PMLR 267: 45682–45719; arXiv:2502.15964. [arxiv.org/abs/2502.15964](https://arxiv.org/abs/2502.15964)
49. Apple. ChatGPT Extension & Privacy: [apple.com — ChatGPT Extension](https://www.apple.com/legal/privacy/data/en/chatgpt-extension/); Apple Support. Use ChatGPT with Apple Intelligence on Mac: [support.apple.com — ChatGPT on Mac](https://support.apple.com/guide/mac-help/use-chatgpt-with-apple-intelligence-mchlfc5cf131/15.0/mac/15.0) (accessed 1 December 2026)
50. Anthropic. Batch processing — Claude Platform documentation (accessed 1 December 2026). [platform.claude.com — batch processing](https://platform.claude.com/docs/build-with-claude/batch-processing)
51. Kim E. M., Garg A., Peng K., Garg N. Correlated Errors in Large Language Models. ICML 2025, PMLR 267: 30038–30066; arXiv:2506.07962. [arxiv.org/abs/2506.07962](https://arxiv.org/abs/2506.07962)
52. Lerner J. S., Tetlock P. E. Accounting for the effects of accountability. Psychological Bulletin, 1999, 125(2): 255–275. [doi.org/10.1037/0033-2909.125.2.255](https://doi.org/10.1037/0033-2909.125.2.255)
53. Huang J. et al. Large Language Models Cannot Self-Correct Reasoning Yet. ICLR 2024; arXiv:2310.01798. [arxiv.org/abs/2310.01798](https://arxiv.org/abs/2310.01798)
54. Chaney A. J. B., Stewart B. M., Engelhardt B. E. How Algorithmic Confounding in Recommendation Systems Increases Homogeneity and Decreases Utility. RecSys 2018. [doi.org/10.1145/3240323.3240370](https://doi.org/10.1145/3240323.3240370)
55. Agrawal A., Gans J., Goldfarb A. Prediction Machines: The Simple Economics of Artificial Intelligence. Harvard Business Review Press, 2018.
56. Tetlock P. E. et al. Forecasting Tournaments: Tools for Increasing Transparency and Improving the Quality of Debate. Current Directions in Psychological Science, 2014, 23(4): 290–295. [doi.org/10.1177/0963721414534257](https://doi.org/10.1177/0963721414534257)
57. Hanson R. Combinatorial Information Market Design. Information Systems Frontiers, 2003, 5(1): 107–119. [doi.org/10.1023/A:1022058209073](https://doi.org/10.1023/A:1022058209073)
58. Brier G. W. Verification of forecasts expressed in terms of probability. Monthly Weather Review, 1950, 78(1): 1–3; on checking weather forecasts since the 19th century — a NOAA bibliography: [nssl.noaa.gov — bibliography](https://www.nssl.noaa.gov/users/brooks/public_html/verification/bibliography.html)
59. Brier: Forecasting as a harness for decision-making — an open program for recording decisions and forecasts. GitHub (accessed 1 December 2026). [github.com/MaxGhenis/brier](https://github.com/MaxGhenis/brier)
60. Na A. AI Assistants Should Stop Giving Advice They Never Have to Answer For. HackerNoon, 31 August 2026. [hackernoon.com — article by A. Na](https://hackernoon.com/ai-assistants-should-stop-giving-advice-they-never-have-to-answer-for)
61. Hu Y., Koren Y., Volinsky C. Collaborative Filtering for Implicit Feedback Datasets. ICDM 2008: 263–272. [doi.org/10.1109/ICDM.2008.22](https://doi.org/10.1109/ICDM.2008.22)
62. Turtel B. et al. Outcome-based Reinforcement Learning to Predict the Future. Transactions on Machine Learning Research, 2025; arXiv:2505.17989. [arxiv.org/abs/2505.17989](https://arxiv.org/abs/2505.17989)
63. Turtel B., Wilczewski P., Franklin D., Skotheim K. Future-as-Label: Scalable Supervision from Real-World Outcomes. arXiv:2601.06336, 2026. [arxiv.org/abs/2601.06336](https://arxiv.org/abs/2601.06336)
64. Damani M. et al. Beyond Binary Rewards: Training LMs to Reason About Their Uncertainty. ICLR 2026; arXiv:2507.16806. [arxiv.org/abs/2507.16806](https://arxiv.org/abs/2507.16806)
65. Paredes P. et al. PopTherapy: Coping with Stress through Pop-Culture. PervasiveHealth 2014, pp. 109–117 — abstract read. [doi.org/10.4108/icst.pervasivehealth.2014.255070](https://doi.org/10.4108/icst.pervasivehealth.2014.255070)
66. Shinn N. et al. Reflexion: Language Agents with Verbal Reinforcement Learning. NeurIPS 2023; arXiv:2303.11366. [arxiv.org/abs/2303.11366](https://arxiv.org/abs/2303.11366)
67. Lutz W., Rubel J. A., Schwartz B., Schilling V., Deisenhofer A.-K. Towards integrating personalized feedback research into clinical practice: Development of the Trier Treatment Navigator (TTN). Behaviour Research and Therapy, 2019, 120: 103438. [doi.org/10.1016/j.brat.2019.103438](https://doi.org/10.1016/j.brat.2019.103438)
68. OnClarity. Answer Recall: app description (accessed 2 December 2026). [onclarity.com — Answer Recall](https://www.onclarity.com/app-library/answer-recall)
69. Google, Apple. Joint statement from Google and Apple, 12 January 2026. [blog.google — joint statement](https://blog.google/company-news/inside-google/company-announcements/joint-statement-google-apple/)
70. Matthias A. The responsibility gap: Ascribing responsibility for the actions of learning automata. Ethics and Information Technology, 2004, 6(3): 175–183. [doi.org/10.1007/s10676-004-3422-1](https://doi.org/10.1007/s10676-004-3422-1)
71. Moffatt v. Air Canada, 2024 BCCRT 149. Civil Resolution Tribunal of British Columbia (Canada), 14 February 2024. [decisions.civilresolutionbc.ca](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do)

---

[ORCID 0009-0008-5665-9281](https://orcid.org/0009-0008-5665-9281) · license [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · specification, version 1.0 · 5 December 2026

<!-- index -->

[all chapters ↑](#chapters)

<!-- /index -->
