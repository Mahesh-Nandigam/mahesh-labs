---
title: "How Srijan Anand went from electrical engineering to quant"
slug: "srijan-anand-path-to-quant"
excerpt: "Srijan Anand shares how he went from electrical engineering at IIT Kanpur to Squarepoint Capital, what quant interviews test, and how quant researchers use data, code and AI."
author: "Mahesh Moholkar"
cover: "/assets/blog/srijan-anand-path-to-quant.webp?v=eb326c705ccd"
tags: ["Quant", "Careers", "Machine learning"]
---

In a recent episode of the MaheshLabs podcast, Srijan Anand traced his path from electrical engineering at IIT Kanpur to quantitative research at Squarepoint Capital. He spent much of his first two years on machine learning projects. When quant internship interviews arrived, he realised he’d given too little time to data structures and algorithms to get through the coding rounds.

He landed a software internship and got a return offer. With that offer in hand, he kept applying for quant roles off campus and eventually joined Squarepoint as a quant analyst in Bengaluru. Along the way, he found out what carried over from college, what he needed to practise, and how much of the finance he would learn on the job.

## How electrical engineering led to machine learning

Srijan entered IIT Kanpur thinking about both the college and the branch he could get. Once there, he kept up with the electrical engineering degree, took maths and computer science electives, and completed a computer science minor. Signal processing gave him a way to work with maths and statistics within his own department. He also paid attention to his grades because they could affect internship and placement eligibility.

Probability puzzles had already caught his interest in school. A campus technology club gave him a place to try machine learning through tasks involving linear regression and convolutional neural networks. Then came the projects that showed him how far he could take it.

His first substantial project asked how much electricity should be bought in advance to run trains. Buying too much wastes money. Buying too little leaves a shortfall. He used historical power consumption, weather and changes in service, such as extra trains around festivals, to estimate how much electricity would be needed. The forecast mattered because someone had to act on it.

In IIT Kanpur’s undergraduate research programme, he explored a different question. Could a network that uses complex numbers for its weights perform better on images? Complex numbers give the network a way to represent both magnitude and phase. He worked on image classification and semantic segmentation, which assigns a label to each pixel in an image, and reported that the complex-valued approach performed better than its real-valued counterpart in their experiments. [IIT Kanpur’s research programme report](https://surge.iitk.ac.in/AnnualReport/report2024.pdf#page=16).

His internships took that interest into industry. At a startup working on digital twins, he explored neural networks that incorporate the physics of the system they model. At Siemens EDA, his project sat at the intersection of machine learning and chip verification. That was his introduction to large language models, knowledge graphs and retrieval-augmented generation, where a system retrieves relevant material before a model produces an answer.

## How he prepared for coding rounds

Srijan had been using Python for machine learning when peers introduced him to Codeforces. He switched to C++ for competitive programming, struggled through early contests, and later added LeetCode and InterviewBit as internship season drew closer. At his busiest, he tried to show up for Codeforces contests and solve LeetCode’s daily problem. He estimates he solved around 300 LeetCode problems. He followed Striver’s problem list to decide what to practise and compared approaches with friends preparing for the same rounds.

He describes data structures and algorithms, or DSA, as pattern recognition built through repetition. After he got his software internship, he put practice down for a while and found it harder to recover the skill later. His experience with quant screening also gave him a practical reason to keep at it. An online assessment or first technical round can decide whether a candidate ever gets to talk about the projects on their résumé.

## What a quant analyst actually works on

At Squarepoint, Srijan works with *alternative data*, information that comes from outside the exchanges. His examples include satellite images that can reveal delivery activity and card-spending data that can give a picture of demand at a merchant. His job is to turn an observation like that into something a model can use, then test whether it helps predict a company’s performance. He went in with maths and machine learning experience and picked up finance vocabulary, including concepts like volatility, on the job. He described workdays of roughly 10 to 12 hours, with the workload varying.

He also explained two ways quant jobs differ. **Trading horizon** affects where the technical work goes. In high-frequency trading, latency can matter at the scale of microseconds. The medium-frequency strategies he describes at Squarepoint can run over days or weeks, with more of the research aimed at finding predictive signals. **The type of firm** shapes the job as well. A quant at a fund may research signals for a trading strategy. A quant at an investment bank may spend more time pricing a derivative, such as working out what an option should cost given the underlying price and time to expiry.

## What to study for quant interviews

Srijan’s preparation advice has two parts. **Practise algorithms on unfamiliar problems.** He recommends competitive programming alongside interview-style practice, especially when a problem gives no obvious clue about which technique to use. **Practise probability, statistics and puzzles.** Try to break a difficult problem into smaller cases before opening the solution. He mentions Olympiad problems as another way to practise making progress when the answer is out of reach.

In his experience, the balance changes with the role. A fund or trading-firm interview may lean more heavily on probability, statistics and unfamiliar puzzles. Bank quant interviews can mix those with coding. He entered the field without much prior finance knowledge and sees strong maths and problem-solving skills as particularly important for the early-career roles he discusses.

The resources he names give readers somewhere to start.

- [CSES Problem Set](https://cses.fi/problemset/) for algorithms and competitive programming.
- [*Fifty Challenging Problems in Probability with Solutions*](https://store.doverpublications.com/products/9780486134963) by Frederick Mosteller.
- [*Heard on the Street*](https://www.barnesandnoble.com/w/heard-on-the-street-timothy-falcon-crack/1101605058) by Timothy Falcon Crack.
- [*A Practical Guide to Quantitative Finance Interviews*](https://books.google.com/books/about/A_Practical_Guide_To_Quantitative_Financ.html?id=QYSMzQEACAAJ) by Xinfeng Zhou, often called the Green Book.
- [Brainstellar](https://brainstellar.com/) and [QuantGuide](https://www.quantguide.io/questions) for extra probability and interview puzzles.

## Getting an interview away from a recruiting campus

Srijan makes a distinction between preparing for an interview and getting shortlisted. The coding and maths preparation looks much the same across campuses. In his experience, there are relatively few quant openings for fresh graduates in India, and a student at a college firms rarely visit has to be more deliberate about getting their work seen.

He suggests giving people something concrete to assess. That might be a research project a candidate can explain in depth or a strong result in a contest such as ICPC or an IICPC event. Alumni, recruiters and people in the industry can help a candidate find openings or get a referral. He recalls a graduate outside the usual recruiting campuses who reached Master on Codeforces, was strong at puzzles and went on to join a market-making firm in India. [IICPC’s competition listings](https://iicpc.com/events).

The degree branch can be a separate hiring filter. Srijan saw peers from branches such as mechanical engineering and materials science take a first role at a startup, where they could show that they were equipped to contribute quickly. That experience then gave them something tangible to use when applying for their next role.

## Why institutions trade differently from individuals

A fund has more than money to trade with. Srijan points to the data it can buy, the computing resources it can devote to research and the people available to build and review strategies. With enough capital, even a small advantage can matter. Access to automated trading tools gives individual traders a way to run rules consistently, while those differences in data and resources still shape what they can test.

He also explains why a fund might *hedge*. A portfolio can pair positions so that its result depends less on whether the whole market rises or falls. In a conventional short sale, a trader borrows shares, sells them and later buys shares back to return them. A falling share price can make that trade profitable before costs. A rising price makes the shares more expensive to buy back. A put option is a separate way to get exposure to a price decline. It gives its buyer the right to sell at an agreed price within a set period. [SEC primer on short sales](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-51) · [SEC primer on options](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-63).

## What AI can help with in quant

Srijan uses AI in his day-to-day work. He sees it helping to frame a problem, generate ideas, plan how to test a hypothesis and draft code. The output still needs a researcher who can check the assumptions and review what goes into production. If a bug makes it into a live trade, the person who approved the code has to answer for the consequences.

That also shapes how he thinks about starting an AI-powered trading firm. AI can speed up some research and coding work. A firm still needs capital, good data, experienced people and a way to manage losses while competing for the same opportunities as established firms.

## What he’d tell students starting out

Srijan’s advice is to pick a field that keeps them curious and follow it far enough to get good at the fundamentals. His example from machine learning is gradient descent. A language-model app can show what a student has built. An ML interview can also ask them to explain how gradient descent reduces a model’s loss. He credits regular practice, the people he could ask for help, and continuing to apply after setbacks. He offered to hear from students who are finding the jump from school to college overwhelming. [Srijan Anand on LinkedIn](https://www.linkedin.com/in/srijananand/).

He’s still deciding where he wants to take his own work. His early research projects left him wanting more time to investigate a question deeply, and he’s open to a master’s or a PhD after getting more industry experience. A financial cushion, he says, would give him more room to make that choice. Looking back, the path from maths puzzles to machine learning to quant seems orderly. At the time, he says, he was following the problems that interested him and figuring out the next step as he went.

[Watch Episode 6 with Srijan Anand on MaheshLabs](/episodes/6/).
